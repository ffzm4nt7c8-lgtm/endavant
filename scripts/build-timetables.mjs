// Builds /tt from GTFS folders in ./gtfs/<op>/
// Output:
//   tt/index.json  { op: [[file, lat, lon, name], ...] }
//   tt/cal.json    { op: [[YYYYMMDD, ...] per service index] }
//   tt/<op>/<file>.json  [[sec, line, dest, svcIdx], ...]
import fs from "node:fs";
import path from "node:path";
import readline from "node:readline";

const OPS = ["rod", "fgc", "tmb"];
const DAYS = 14;
const BBOX = { s: 40.5, n: 42.9, w: 0.15, e: 3.35 }; // Catalunya
const OUT = "tt";

function parseLine(line) {
  const out = []; let cur = "", q = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (q) {
      if (c === '"') { if (line[i + 1] === '"') { cur += '"'; i++; } else q = false; }
      else cur += c;
    } else if (c === '"') q = true;
    else if (c === ",") { out.push(cur); cur = ""; }
    else cur += c;
  }
  out.push(cur);
  return out.map(s => s.trim());
}

async function eachRow(file, fn) {
  if (!fs.existsSync(file)) return false;
  const rl = readline.createInterface({ input: fs.createReadStream(file), crlfDelay: Infinity });
  let head = null;
  for await (let line of rl) {
    if (!line) continue;
    if (!head) { head = parseLine(line.replace(/^\uFEFF/, "")); continue; }
    const v = parseLine(line), r = {};
    head.forEach((h, i) => (r[h] = v[i] ?? ""));
    fn(r);
  }
  return true;
}

const ymd = d => d.getUTCFullYear() + String(d.getUTCMonth() + 1).padStart(2, "0") + String(d.getUTCDate()).padStart(2, "0");
const toSec = t => { const [h, m, s] = t.split(":").map(Number); return h * 3600 + m * 60 + (s || 0); };
const safe = s => s.replace(/[^A-Za-z0-9_-]/g, "_");

function windowDates() {
  const out = [], d = new Date(); d.setUTCHours(0, 0, 0, 0); d.setUTCDate(d.getUTCDate() - 1);
  for (let i = 0; i <= DAYS; i++) { out.push(new Date(d)); d.setUTCDate(d.getUTCDate() + 1); }
  return out;
}

async function buildOp(op) {
  const dir = path.join("gtfs", op);
  if (!fs.existsSync(path.join(dir, "stop_times.txt"))) { console.log("skip", op); return null; }
  console.log("building", op);

  // stops → station (parent if any), inside Catalunya only
  const stopTo = new Map(), stations = new Map(), raw = new Map();
  await eachRow(path.join(dir, "stops.txt"), r => raw.set(r.stop_id, r));
  for (const [id, r] of raw) {
    const st = r.parent_station && raw.has(r.parent_station) ? raw.get(r.parent_station) : r;
    const la = +st.stop_lat, lo = +st.stop_lon;
    if (!(la >= BBOX.s && la <= BBOX.n && lo >= BBOX.w && lo <= BBOX.e)) continue;
    stopTo.set(id, st.stop_id);
    if (!stations.has(st.stop_id)) stations.set(st.stop_id, { lat: la, lon: lo, name: st.stop_name, rows: [] });
  }

  // calendar for the window
  const dates = windowDates(), svcDates = new Map();
  await eachRow(path.join(dir, "calendar.txt"), r => {
    const wd = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];
    const set = new Set();
    for (const d of dates) {
      const k = ymd(d);
      if (k >= r.start_date && k <= r.end_date && r[wd[d.getUTCDay()]] === "1") set.add(k);
    }
    svcDates.set(r.service_id, set);
  });
  const inWin = new Set(dates.map(ymd));
  await eachRow(path.join(dir, "calendar_dates.txt"), r => {
    if (!inWin.has(r.date)) return;
    if (!svcDates.has(r.service_id)) svcDates.set(r.service_id, new Set());
    if (r.exception_type === "1") svcDates.get(r.service_id).add(r.date);
    else svcDates.get(r.service_id).delete(r.date);
  });
  const svcIdx = new Map(), cal = [];
  for (const [id, set] of svcDates) if (set.size) { svcIdx.set(id, cal.length); cal.push([...set].sort()); }

  // routes + trips
  const routes = new Map();
  await eachRow(path.join(dir, "routes.txt"), r => routes.set(r.route_id, r.route_short_name || r.route_long_name || r.route_id));
  const trips = new Map();
  await eachRow(path.join(dir, "trips.txt"), r => {
    if (!svcIdx.has(r.service_id)) return;
    trips.set(r.trip_id, { line: routes.get(r.route_id) || "", head: r.trip_headsign || "", svc: svcIdx.get(r.service_id), last: -1, lastStop: "" });
  });

  // stop_times (streamed)
  const pending = [];
  await eachRow(path.join(dir, "stop_times.txt"), r => {
    const t = trips.get(r.trip_id); if (!t) return;
    const seq = +r.stop_sequence;
    if (seq > t.last) { t.last = seq; t.lastStop = r.stop_id; }
    const st = stopTo.get(r.stop_id); if (!st) return;
    if (r.pickup_type === "1") return;
    const tm = r.departure_time || r.arrival_time; if (!tm) return;
    pending.push([st, toSec(tm), r.trip_id, seq]);
  });

  for (const [st, sec, tid, seq] of pending) {
    const t = trips.get(tid);
    if (seq === t.last) continue; // no departures at the terminus
    const dest = t.head || raw.get(t.lastStop)?.stop_name || "";
    stations.get(st).rows.push([sec, t.line, dest, t.svc]);
  }

  // write
  const opDir = path.join(OUT, op);
  fs.rmSync(opDir, { recursive: true, force: true });
  fs.mkdirSync(opDir, { recursive: true });
  const index = [];
  for (const [id, s] of stations) {
    if (!s.rows.length) continue;
    s.rows.sort((a, b) => a[0] - b[0]);
    const f = safe(id);
    fs.writeFileSync(path.join(opDir, f + ".json"), JSON.stringify(s.rows));
    index.push([f, +s.lat.toFixed(5), +s.lon.toFixed(5), s.name]);
  }
  console.log(op, index.length, "stations");
  return { index, cal };
}

fs.mkdirSync(OUT, { recursive: true });
const readJson = f => { try { return JSON.parse(fs.readFileSync(f, "utf8")); } catch { return {}; } };
const index = readJson(path.join(OUT, "index.json"));
const cal = readJson(path.join(OUT, "cal.json"));
for (const op of OPS) {
  const r = await buildOp(op);
  if (r) { index[op] = r.index; cal[op] = r.cal; } // keep old data if a feed failed
}
fs.writeFileSync(path.join(OUT, "index.json"), JSON.stringify(index));
fs.writeFileSync(path.join(OUT, "cal.json"), JSON.stringify(cal));
console.log("done");
