# DC trip, December 17-23, 2026

A week in Washington, DC with a train day to Baltimore and Philadelphia on Monday Dec 21.

**Website: https://hearnoevil343.github.io/dc-trip/** (on a phone, open it in Chrome and choose "Add to Home screen" for an icon). Each day has its own link, for example https://hearnoevil343.github.io/dc-trip/#mon.

- **`index.html`**: the whole trip in one page. Map with every stop numbered by day, real walking and driving routes, photos, a tab for each day with times, the book list with tick boxes, where we have been, what we missed, and about 60 ideas by theme. Works on a phone; needs the internet only for the map tiles.
- **`dc-2026-12-itinerary.md`**: the same plan as text.
- **The Android app**: the same page as an app. Download `dc-trip.apk` from the latest release on the phone, open it, and allow "install from this source" when Android asks. Location permission is only for the "Where am I" button.

## Rebuild

```
node dc-map/build.mjs            # index.html + dc-2026-12-itinerary.md from dc-map/places.mjs
cd app && node build-www.mjs && npx cap sync android
cd android && gradlew assembleDebug   # needs JDK 21 (JAVA_HOME) and the Android SDK in local.properties
```

Metro and subway legs are planned by `dc-map/transit.mjs` on `dc-map/transit.json`, made from the WMATA and SEPTA GTFS schedules by `python -I dc-map/gtfs-prep.py <wmata.zip> <septa.zip>` (feed links in that file): walk to the best station, the line and direction, scheduled minutes between stations, about 5 min of waiting and 5 min per change. `node dc-map/build.mjs --compare` prints every rideshare leg next to its best Metro option.

`dc-map/places.mjs` is the only file to edit by hand. The build checks that the gap between every two stops covers the travel time and prints any that do not.

## Sources

Hours were read on each place's own page on Dec 9 and Dec 11, 2026 (`research/checks-2026-12-11.md`). Train times and fares are from Amtrak (Dec 7 timetables, fares read Dec 9). Coordinates and photos from Wikipedia and OpenStreetMap; routes from OSRM; map tiles by Esri.
