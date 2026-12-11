# DC trip issues

Numbered; symptom, evidence, cause, tried, status. An issue closes only when the thing itself is seen working.

1. **The Android app has not been opened on a phone.** Evidence: the APK builds (5,590,393 bytes) and its `assets/public/index.html` is byte-identical to `app/www/index.html`, which was checked in the browser at 375 px and 1280 px. Cause: the phone was not on adb on Dec 11, and the emulator cannot start on DATA (hypervisor driver missing, see the GA trip's #47). Status: open. Check on the phone: the app opens on the Week tab, a day tab moves the map, "Go here" opens Google Maps, "Where am I" asks for location.
2. **Map tiles showed a blown-up older zoom level after a tab change.** Evidence: two `.leaflet-tile-container` elements, one at `scale(6.7)`. Cause: two animated `fitBounds` calls in a row (the tab's fit and the load-time fit) left the old level unpruned. Fix: programmatic fits use `animate:false`. Status: closed (one container at the right zoom after a tab change, crisp tiles in the screenshot).
3. **Unchecked facts** (listed in the app's Week tab and the itinerary): Arlington House hours, St. Nicholas visitor access, Poe's grave gate hours, the Reflecting Pool after Nov 20, WWII fountains, USS Constellation Nov-Dec opening time, Dumbarton Oaks museum closing time, the Dabney's 2026 Michelin listing, holiday-week Amtrak changes. Status: open; each is marked [confirm].
4. **Nothing is booked.** The book list (14 items) is in the app's Book tab and the itinerary. Status: the owner's to do.
