name: Timetables
on:
  schedule:
    - cron: "15 3 * * *"
  workflow_dispatch: {}

permissions:
  contents: write

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20 }

      - name: Download feeds
        env:
          RENFE_GTFS_URL: ${{ secrets.RENFE_GTFS_URL }}
          FGC_GTFS_URL:   ${{ secrets.FGC_GTFS_URL }}
          TMB_GTFS_URL:   ${{ secrets.TMB_GTFS_URL }}
        run: |
          get () {
            if [ -z "$2" ]; then echo "no URL for $1"; return 0; fi
            mkdir -p gtfs/$1
            curl -fsSL --retry 3 -o $1.zip "$2" && unzip -qoj $1.zip '*.txt' -d gtfs/$1 || echo "failed $1"
          }
          get rod "$RENFE_GTFS_URL"
          get fgc "$FGC_GTFS_URL"
          get tmb "$TMB_GTFS_URL"

      - name: Build
        run: node scripts/build-timetables.mjs

      - name: Commit
        run: |
          git config user.name "timetables-bot"
          git config user.email "actions@users.noreply.github.com"
          git add tt
          git diff --cached --quiet || git commit -m "Horaris"
          git push
