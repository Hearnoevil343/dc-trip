// Every place on the December 2026 DC map. One list, edited by hand.
// Row: [name, wiki title or '', address or '', blurb, status]  (status: 'checked' = read on an official or news page 2026-12-09; 'confirm' = not checked)
// Coordinates come from Wikipedia when a title is given, else Nominatim on the address, else an explicit [lat, lon] in the address slot.

export const HOTEL = ['Hotel Hive (your hotel)', '', [38.89678, -77.04869], '2224 F St NW, Foggy Bottom. Foggy Bottom-GWU Metro is about 5 min on foot.', 'checked'];

// The plan from dc-2026-12-itinerary.md. legs: mode into each stop from the one before ('walk', 'car', 'metro', 'tram'); first leg starts at the hotel unless 'from' is set.
export const DAYS = [
  { key: 'thu', label: 'Thu Dec 17', theme: 'Arrival, art, holiday market', color: '#2563eb', from: 'DCA', stops: [
    ['Hotel Hive: drop bags, check in', '', [38.89678, -77.04869], '3:00-4:00 PM. Metro Blue Line DCA to Foggy Bottom, no change.', 'checked', 'metro'],
    ['National Portrait Gallery + American Art Museum', 'Old Patent Office Building', '', '4:15-5:45 PM. One historic building, two collections, open to 7 PM [confirm]. Sit in the covered Kogod Courtyard.', 'confirm', 'metro'],
    ['DowntownDC Holiday Market', '', [38.89755, -77.02290], '5:45-6:45 PM. F St NW between 7th and 9th, right outside the museum. Runs Nov 13-Dec 23 [checked Nov 10]; 2026 hours were not posted then.', 'checked', 'walk'],
    ['Rasika (dinner idea)', '', '633 D Street NW, Washington, DC', '7:00 PM. Modern Indian, one idea for somewhere new [confirm].', 'confirm', 'walk'],
  ]},
  { key: 'fri', label: 'Fri Dec 18', theme: 'Arlington, north to south', color: '#dc2626', stops: [
    ['Marine Corps War Memorial (Iwo Jima)', 'Marine Corps War Memorial', '', '8:45-9:15 AM. Metro to Rosslyn, 10-15 min walk. Morning light on the sculpture.', 'confirm', 'metro'],
    ['Netherlands Carillon (optional)', 'Netherlands Carillon', '', 'Beside Iwo Jima. A look, 5 min.', 'confirm', 'walk'],
    ['Arlington Cemetery Metro stop and Welcome Center', 'Arlington Cemetery station', '', '9:45 AM. The Welcome Center is a 2 min walk from the Metro stop. Take the tram loop from there.', 'confirm', 'walk'],
    ['Kennedy gravesite', 'John F. Kennedy Eternal Flame', '', 'Tram stop. Eternal flame.', 'confirm', 'tram'],
    ['Tomb of the Unknown Soldier', 'Tomb of the Unknown Soldier (Arlington)', '', 'Guard change on the hour in winter [confirm]: aim for 11:00.', 'confirm', 'tram'],
    ['Arlington House', 'Arlington House, The Robert E. Lee Memorial', '', 'On the hill above Kennedy; view back over the river to the city.', 'confirm', 'tram'],
    ['Pentagon 9/11 Memorial', 'National 9/11 Pentagon Memorial', '', '12:45-1:15 PM. One Metro stop, then 10 min on foot.', 'confirm', 'metro'],
    ['Fashion Centre at Pentagon City', 'Fashion Centre at Pentagon City', '', '1:30-5:00 PM. Late lunch, then shopping. Metro home from Pentagon City.', 'confirm', 'walk'],
  ]},
  { key: 'sat', label: 'Sat Dec 19', theme: 'Udvar-Hazy and chocolate', color: '#16a34a', stops: [
    ['Steven F. Udvar-Hazy Center', 'Steven F. Udvar-Hazy Center', '', '10:00 AM-12:45 PM. Space Shuttle Discovery, SR-71, Concorde, Enola Gay. Rideshare about 45 min from the hotel.', 'confirm', 'car'],
    ['River-Sea Chocolates (protect this one)', '', '4520 Daly Drive, Chantilly, VA', '1:45-2:45 PM. Book the tasting or the kids\' bean-to-bar session. Open 11 AM-6 PM Saturdays [checked Nov 10].', 'checked', 'car'],
    ['Sully Historic Site (optional)', 'Sully Historic Site', '3650 Historic Sully Way, Chantilly, VA', '3:00 PM house tour [confirm].', 'confirm', 'car'],
    ['Frying Pan Farm Park (optional, instead of Sully)', '', '2709 West Ox Road, Herndon, VA', 'Holiday on the Farm 4:30-7:00 PM, lights and wagon ride, $12 presale [checked Nov 10]. Puts the ride home after dark.', 'checked', 'car'],
  ]},
  { key: 'sun', label: 'Sun Dec 20', theme: 'Two cathedrals, Byzantine art, Georgetown', color: '#9333ea', stops: [
    ['Saint Sophia Greek Orthodox Cathedral (protect)', 'Saint Sophia Cathedral (Washington, D.C.)', '', '9:45-11:30 AM. Divine Liturgy 10:00 AM [confirm]. Arrive early for the mosaics.', 'confirm', 'car'],
    ['St. Nicholas Cathedral (optional, 15 min)', 'St. Nicholas Cathedral (Washington, D.C.)', '', 'One block away. Russian tradition, fully frescoed. Pairs with Hillwood [confirm open after its liturgy].', 'confirm', 'walk'],
    ['Washington National Cathedral', 'Washington National Cathedral', '', '12:45-2:15 PM (lunch on Wisconsin Ave first). Stained glass, the crypt level. Sunday sightseeing opens after the morning service [confirm Dec 20].', 'confirm', 'walk'],
    ['Dumbarton Oaks', 'Dumbarton Oaks', '', '2:30-4:45 PM. Gardens first while there is light, then the Byzantine collection [confirm hours].', 'confirm', 'walk'],
    ['Georgetown at dusk: M St, C&O Canal', '', [38.90468, -77.06263], '4:45 PM on. Old streets, the canal, shops.', '', 'walk'],
    ['Clyde\'s of Georgetown (dinner)', '', '3236 M Street NW, Washington, DC', 'Full meal. Georgetown Seafood for casual.', 'confirm', 'walk'],
  ]},
  { key: 'mon', label: 'Mon Dec 21', theme: 'Grand architecture, African American history', color: '#ea580c', stops: [
    ['National Building Museum', 'National Building Museum', '', '10:00-11:30 AM. The Great Hall is free; exhibitions $10 / $7 youth. Open Thu-Mon from 10 [checked Nov 10].', 'checked', 'metro'],
    ['National Museum of African American History and Culture', 'National Museum of African American History and Culture', '', '12:00-4:30 PM. Timed passes released 30 days ahead (Nov 21) [confirm you got them]. Eat first at Sweet Home Cafe, start at the bottom.', 'confirm', 'walk'],
    ['China Chilcano (dinner idea)', '', '418 7th Street NW, Washington, DC', 'Lively Peruvian-Chinese.', 'confirm', 'walk'],
  ]},
  { key: 'tue', label: 'Tue Dec 22', theme: 'Diplomacy, Russian imperial treasures, Michelin', color: '#0f766e', stops: [
    ['National Museum of American Diplomacy', 'National Museum of American Diplomacy', '', '10:00-11:30 AM. Tue/Thu only, free timed pass, name must match ID [checked Nov 10]. Backup: DAR Museum.', 'checked', 'walk'],
    ['Hillwood Estate (protect)', 'Hillwood Estate, Museum & Gardens', '4155 Linnean Avenue NW, Washington, DC', '12:45-3:30 PM. Catherine the Great Easter Egg (Faberge, 1914), Empress Alexandra\'s nuptial crown, the mansion dressed for Christmas.', 'confirm', 'car'],
    ['The Dabney (protect)', '', 'Blagden Alley, Washington, DC', '5:30 or 6:00 PM. One Michelin star [confirm]. Wood-hearth Mid-Atlantic cooking. You wake at 5:15 AM Wednesday.', 'checked', 'car'],
  ]},
];

export const DCA = ['Reagan National Airport (DCA)', 'Ronald Reagan Washington National Airport', '', 'Thu: land 1:54 PM. Wed: flight 8:20 AM, rideshare at 5:45 AM.', 'checked'];

// Where you have been. Source: the Nov 10 plan ("last year's repeats") and the Sept 30, 2026 DC leg plan (dc-plan.md). The record does not say whether Sept 30 happened as planned.
export const BEEN = [
  ['Lincoln Memorial', 'Lincoln Memorial', '', 'Been: last year\'s Mall walk; on the Sept 30 plan. Again? At night it is a different place: lit, quiet, the long view down the Reflecting Pool.'],
  ['Vietnam Veterans Memorial', 'Vietnam Veterans Memorial', '', 'Been: last year; on the Sept 30 plan.'],
  ['World War II Memorial', 'World War II Memorial', '', 'Been: last year; on the Sept 30 plan. Lit at night, fountains off in winter [confirm].'],
  ['Washington Monument (outside)', 'Washington Monument', '', 'Been: outside only. The top (elevator) is in the Missed layer.'],
  ['White House from the Ellipse', 'The Ellipse', '', 'Been: Sept 30 plan. The National Christmas Tree stands right here until Jan 1.'],
  ['National Archives', 'National Archives Building', '', 'Been: last year; Sept 30 plan (the Declaration for Hilton).'],
  ['Air and Space Museum (Mall)', 'National Air and Space Museum', '', 'Been: last year; Sept 30 plan. Udvar-Hazy (Saturday) is the big hangar version.'],
  ['Natural History Museum', 'National Museum of Natural History', '', 'Been: last year; Sept 30 plan.'],
  ['American History Museum', 'National Museum of American History', '', 'Been: last year.'],
  ['International Spy Museum', 'International Spy Museum', '', 'Been: last year. If you liked it: the National Cryptologic Museum (Unusual museums) is the NSA\'s own, free.'],
  ['Mount Vernon', 'Mount Vernon', '', 'Been: last year. December has its own Christmas program [confirm].'],
  ['Old Ebbitt Grill', 'Old Ebbitt Grill', '675 15th Street NW, Washington, DC', 'Been (DERIVED: the Nov plan said "somewhere new rather than Old Ebbitt").'],
  ['Jaleo', '', '480 7th Street NW, Washington, DC', 'Been (DERIVED: same line of the Nov plan).'],
];

// What you missed: cut from the Sept 30 plan for time.
export const MISSED = [
  ['U.S. Capitol (inside tour)', 'United States Capitol Visitor Center', '', 'Cut Sept 30. Free tours from the Visitor Center, Mon-Sat [confirm hours]; book on visitthecapitol.gov. The Capitol Christmas Tree is on the West Front.'],
  ['Jefferson Memorial', 'Jefferson Memorial', '', 'Cut Sept 30 (Tidal Basin, 25+ min each way). Best at night, lit, across the water.'],
  ['Martin Luther King Jr. Memorial', 'Martin Luther King Jr. Memorial', '', 'Cut Sept 30 (Tidal Basin).'],
  ['FDR Memorial', 'Franklin Delano Roosevelt Memorial', '', 'Cut Sept 30 (Tidal Basin). Rooms and waterfalls, one per term.'],
  ['Korean War Veterans Memorial', 'Korean War Veterans Memorial', '', 'Glance only Sept 30. 3 min from Lincoln; the soldiers are best at dusk.'],
  ['Washington Monument, the top', '', [38.88935, -77.03470], 'Cut Sept 30 (needs a ticket, 45+ min). Timed tickets at recreation.gov [confirm].'],
  ['Lafayette Square, White House north side', 'Lafayette Square, Washington, D.C.', '', 'Cut Sept 30. The classic front view of the White House; St. John\'s Church is across the square.'],
];

// Ideas by theme. Not in the plan: options.
export const IDEAS = [
  { name: 'Holiday lights and December', color: '#c026d3', spots: [
    ['National Christmas Tree and Pathway of Peace', '', [38.89380, -77.03680], 'Free. Open Dec 5-Jan 1, 10 AM-10 PM Sun-Thu, to 11 PM Fri-Sat (Fox 5 DC; NPS 2025 hours match). 56 state trees around it. Best after dark.', 'checked'],
    ['U.S. Capitol Christmas Tree', '', [38.88975, -77.01130], 'West Front lawn, lit every evening [confirm hours].', 'confirm'],
    ['ZooLights (National Zoo)', 'National Zoo', '3001 Connecticut Avenue NW, Washington, DC', 'Evenings Nov 20-Jan 3 on select nights, 5-9 PM Mon-Sat, 5-8 PM Sun, $10, buy ahead (Smithsonian page). The Nov plan left the Zoo out; this is the night lights, a different visit.', 'checked'],
    ['Season\'s Greenings (Botanic Garden)', 'United States Botanic Garden', '', 'Free, no ticket. Nov 26-Jan 3, 10 AM-5 PM daily: national parks and historic places built from plants, plus model trains. Evening hours 5-8 PM on Thu Dec 17 and Tue Dec 22 (news report, confirm on usbg.gov).', 'checked'],
    ['ICE! at Gaylord National', 'Gaylord National Resort & Convention Center', '201 Waterfront Street, National Harbor, MD', 'Carved-ice walk-through, 2026 theme: How the Grinch Stole Christmas. Nov 14-Jan 3, timed tickets (Marriott page). Coats are handed out inside.', 'checked'],
    ['Capital Wheel, National Harbor', '', 'Capital Wheel, National Harbor, MD', 'Ferris wheel over the Potomac, next to ICE! [confirm winter hours].', 'confirm'],
    ['Union Station holiday tree and trains', 'Union Station (Washington, D.C.)', '', 'Big tree and a model train in the Main Hall most years [confirm]. Also where the Philadelphia train leaves.', 'confirm'],
    ['Sculpture Garden ice rink', 'National Gallery of Art Sculpture Garden', '', 'Skating on the Mall [confirm 2026 season].', 'confirm'],
    ['Festival of Lights, Washington DC Temple', 'Washington D.C. Temple', '', 'Free lights display in Kensington, MD, usually all December [confirm 2026].', 'confirm'],
  ]},
  { name: 'Unusual museums', color: '#0891b2', spots: [
    ['National Museum of Health and Medicine', 'National Museum of Health and Medicine', '', 'Silver Spring, MD. The bullet that killed Lincoln, medical oddities. Free [confirm hours].', 'confirm'],
    ['Mansion on O Street', 'The Mansion on O Street', '', 'Dupont. 100 rooms, 70 secret doors, everything for sale. Ticketed; a treasure hunt kids like [confirm].', 'confirm'],
    ['Planet Word', 'Planet Word', '925 13th Street NW, Washington, DC', 'Language museum in a historic school, free. Talking word wall, kid magnet [confirm days].', 'confirm'],
    ['National Postal Museum', 'National Postal Museum', '', 'Free, by Union Station. Planes, rail cars, the Hope Diamond\'s mailing box [confirm].', 'confirm'],
    ['National Cryptologic Museum', 'National Cryptologic Museum', '', 'The NSA\'s museum, free, near Fort Meade (35 min). Enigma machines. For a Spy Museum fan [confirm hours].', 'confirm'],
    ['Library of Congress, Jefferson Building', 'Thomas Jefferson Building', '', 'The most ornate interior in DC; Gutenberg Bible. Free timed passes [confirm].', 'confirm'],
    ['Folger Shakespeare Library', 'Folger Shakespeare Library', '', 'First Folios on display. Free [confirm].', 'confirm'],
    ['Ford\'s Theatre and Petersen House', 'Ford\'s Theatre', '', 'Where Lincoln was shot, and the house he died in. Timed tickets; December has Christmas Carol shows [confirm day tours].', 'confirm'],
    ['Renwick Gallery', 'Renwick Gallery', '', 'Free craft and art, by the White House, 10 min from the hotel [confirm].', 'confirm'],
    ['The Phillips Collection', 'The Phillips Collection', '', 'Rothko Room; Renoir\'s Luncheon of the Boating Party [confirm].', 'confirm'],
    ['Freer Gallery: the Peacock Room', 'Freer Gallery of Art', '', 'Free. Whistler\'s gilded Peacock Room [confirm].', 'confirm'],
    ['Museum of the Bible', 'Museum of the Bible', '', 'Paid. Fits the cathedrals thread [confirm].', 'confirm'],
    ['The Textile Museum', 'The Textile Museum', '701 21st Street NW, Washington, DC', 'GWU campus, 5 min from the hotel [confirm].', 'confirm'],
    ['National Museum of the Marine Corps', 'National Museum of the Marine Corps', '', 'Triangle, VA, 40 min south. Free, huge, aircraft hung in the atrium [confirm].', 'confirm'],
    ['National Museum of the American Indian', 'National Museum of the American Indian', '', 'Free; Mitsitam Cafe is the best museum food on the Mall [confirm].', 'confirm'],
  ]},
  { name: 'Churches and cathedrals', color: '#7c3aed', spots: [
    ['Basilica of the National Shrine', 'Basilica of the National Shrine of the Immaculate Conception', '', 'Largest Catholic church in North America; acres of Byzantine-style mosaics. Free [confirm hours].', 'confirm'],
    ['Franciscan Monastery of the Holy Land', 'Franciscan Monastery of the Holy Land in America', '', 'Replica Roman catacombs and Holy Land shrines, 10 min from the Basilica. Guided tours [confirm times].', 'confirm'],
    ['St. Matthew\'s Cathedral', 'Cathedral of St. Matthew the Apostle', '', 'JFK\'s funeral Mass. Mosaics. 15 min walk from the hotel [confirm].', 'confirm'],
    ['St. John\'s Church, Lafayette Square', 'St. John\'s Episcopal Church, Lafayette Square', '', '"Church of the Presidents" [confirm].', 'confirm'],
    ['St. John the Baptist Russian Orthodox Cathedral', '', '4001 17th Street NW, Washington, DC', 'Onion domes, Russian church abroad. Fits the Hillwood thread [confirm visiting].', 'confirm'],
    ['Islamic Center of Washington', 'Islamic Center of Washington', '2551 Massachusetts Avenue NW, Washington, DC', 'Embassy Row, tiled interior; visitors outside prayer times [confirm].', 'confirm'],
  ]},
  { name: 'Historic houses and places', color: '#a16207', spots: [
    ['The Octagon House', 'The Octagon House', '1799 New York Avenue NW, Washington, DC', '1800. Madison lived here after the British burned the White House. 10 min from the hotel [confirm tours].', 'confirm'],
    ['Decatur House', 'Decatur House', '', 'Lafayette Square, 1818 [confirm].', 'confirm'],
    ['Old Stone House', 'Old Stone House (Washington, D.C.)', '', 'Georgetown, 1765, oldest unchanged building in DC. Free NPS [confirm].', 'confirm'],
    ['Tudor Place', 'Tudor Place', '', 'Georgetown, Martha Washington\'s granddaughter\'s house [confirm].', 'confirm'],
    ['Exorcist Steps', 'Exorcist steps', '', 'Georgetown. Two minutes, 75 steep steps.', ''],
    ['President Lincoln\'s Cottage', 'President Lincoln\'s Cottage', '', 'Where Lincoln wrote the Emancipation Proclamation. Guided tours [confirm].', 'confirm'],
    ['Frederick Douglass House (Cedar Hill)', 'Frederick Douglass National Historic Site', '', 'Anacostia, NPS tours, view over the city [confirm].', 'confirm'],
    ['Theodore Roosevelt Island', 'Theodore Roosevelt Island', '', 'Woods on an island, 15 min from Rosslyn. Morning walk option for Friday.', 'confirm'],
    ['Albert Einstein Memorial', 'Albert Einstein Memorial', '', 'Bronze Einstein you can sit on. 8 min from the hotel. Kid photo.', ''],
    ['Watergate', 'Watergate complex', '', 'Next door to the hotel. Two minutes for the history.', ''],
    ['Heurich House (Brewmaster\'s Castle)', 'Heurich House Museum', '', 'Gilded Age mansion, Dupont [confirm].', 'confirm'],
    ['Anderson House', 'Anderson House (Washington, D.C.)', '', 'Embassy Row mansion, free [confirm].', 'confirm'],
    ['Eisenhower Memorial', 'Dwight D. Eisenhower Memorial', '', 'Opened 2020, steel tapestry. Free, outdoor.', ''],
    ['Supreme Court', 'United States Supreme Court Building', '', 'Weekdays, free; courtroom talks [confirm].', 'confirm'],
    ['George Washington Masonic Memorial', 'George Washington Masonic National Memorial', '', 'Alexandria. Tower tour, view to DC [confirm].', 'confirm'],
    ['Stabler-Leadbeater Apothecary', 'Stabler–Leadbeater Apothecary Museum', '105 South Fairfax Street, Alexandria, VA', 'Old Town Alexandria, a 1792 pharmacy left as it was. The Saturday rain plan [confirm].', 'confirm'],
    ['Gadsby\'s Tavern Museum', 'Gadsby\'s Tavern', '', 'Old Town Alexandria, 1785 tavern [confirm].', 'confirm'],
  ]},
  { name: 'Food and sweets', color: '#db2777', spots: [
    ['Ben\'s Chili Bowl', 'Ben\'s Chili Bowl', '', 'U Street since 1958. Chili half-smoke [confirm hours].', 'confirm'],
    ['Union Market', 'Union Market', '1309 5th Street NE, Washington, DC', 'Food hall, dozens of stalls [confirm].', 'confirm'],
    ['Chocolate Chocolate', '', '1130 Connecticut Avenue NW, Washington, DC', 'Family chocolate shop since 1984 [confirm].', 'confirm'],
    ['Baked & Wired', '', '1052 Thomas Jefferson Street NW, Washington, DC', 'Georgetown bakery, the cupcake locals pick over Georgetown Cupcake [confirm].', 'confirm'],
    ['Rose\'s Luxury', '', '717 8th Street SE, Washington, DC', 'Michelin-starred, Barracks Row [confirm 2026 guide].', 'confirm'],
    ['Founding Farmers', '', '1924 Pennsylvania Avenue NW, Washington, DC', 'Near the hotel; easy dinner.', 'confirm'],
  ]},
  { name: 'Shopping', color: '#0d9488', spots: [
    ['CityCenterDC', 'CityCenterDC', '', 'Shops under a lit canopy in December [confirm].', 'confirm'],
    ['Eastern Market', 'Eastern Market (Washington, D.C.)', '', 'Indoor market; weekend flea and crafts [confirm].', 'confirm'],
    ['Tysons Corner Center', 'Tysons Corner Center', '', 'Biggest mall around, Silver Line [confirm].', 'confirm'],
    ['The Wharf', 'The Wharf (Washington, D.C.)', '', 'Waterfront shops, fire pits at night [confirm].', 'confirm'],
    ['Torpedo Factory Art Center', 'Torpedo Factory Art Center', '', 'Old Town Alexandria, 80+ artist studios [confirm].', 'confirm'],
  ]},
  { name: 'Evenings and views', color: '#4f46e5', spots: [
    ['Top of the Gate (Watergate rooftop)', '', [38.89947, -77.05555], 'Next to the hotel. Winter setup [confirm].', 'confirm'],
    ['POV rooftop, W Hotel', '', '515 15th Street NW, Washington, DC', 'Looks over the White House and the Monument [confirm].', 'confirm'],
    ['Georgetown Waterfront Park', 'Georgetown Waterfront Park', '', 'River at night after Sunday dinner.', ''],
  ]},
];

// Train day: Philadelphia. Times from Amtrak's own timetables dated Mon Dec 7, 2026 (Acela and Northeast Regional PDFs).
export const PHILLY = [
  ['Washington Union Station (board here)', 'Union Station (Washington, D.C.)', '', 'Mon Dec 21: Regional 172 7:10 AM -> Baltimore 7:52 AM ($7.50 for both). Red Line Metro to Union Station.'],
  ['30th Street Station (arrive 1:55, leave 9:23)', '30th Street Station', '', 'In from Baltimore on Regional 134 at 1:55 PM. Home on Regional 175 9:23 PM -> DC 11:19 PM, or Regional 197 7:36 PM -> 9:32 PM ($84 both either way). Be here by 9:05.'],
  ['Reading Terminal Market (late lunch, 2:05)', 'Reading Terminal Market', '', 'Market since 1893. Open daily 8 AM-6 PM (market site); stalls set their own hours. Roast pork at DiNic\'s, Bassetts ice cream. 10 min by car from 30th St.'],
  ['Liberty Bell Center (3:00)', 'Liberty Bell Center', '', 'Open daily 9 AM-5 PM, no ticket (NPS). 15 min walk or 5 min ride from the market.'],
  ['Independence Hall (3:20)', 'Independence Hall', '', 'Where the Declaration and the Constitution were signed. Timed tour ticket needed ($1 fee, recreation.gov; one source says tickets open the day before at 5 PM). Tours every 20 min, last about 4:20 [confirm].'],
  ['Museum of the American Revolution (4:00-5:45)', 'Museum of the American Revolution', '', 'Washington\'s own war tent, shown in its own theater, plus the whole war. Open daily 9:30 AM-6 PM (museum pricing page). Paid. 5 min walk from Independence Hall.'],
  ['Benjamin Franklin Museum, Franklin Court', 'Franklin Court', [39.95007, -75.14666], 'Swap for the Revolution museum: Franklin\'s house site and a working 1700s print shop. NPS, daily 9-5 (NPS pages differ: confirm).'],
  ['Ben Franklin\'s grave, Christ Church Burial Ground', 'Christ Church Burial Ground', '', 'December 11 AM-4 PM, weather permitting (church site; Visit Philly says closed in winter). The grave is visible through the fence at 5th and Arch at any hour; people toss pennies.'],
  ['Betsy Ross House', 'Betsy Ross House', '', 'December Wed-Mon 10 AM-5 PM (Historic Philadelphia). After 5, the outside only, 2 min from Franklin\'s grave.'],
  ['Elfreth\'s Alley (dusk, 6:00)', 'Elfreth\'s Alley', '', 'Oldest lived-in street in America (1702). Lit and quiet after dark. 5 min walk from Betsy Ross.'],
  ['Christmas Village, LOVE Park (6:30-8:00)', 'Love Park', '', 'German Christmas market beside City Hall, free; dinner from the stalls. Mon noon-8 PM (official site). 10 min ride from Old City.'],
  ['Dilworth Park lights and rink', 'Dilworth Park', '', 'Other side of City Hall: artisan market (to Jan 1) and skating.'],
  ['Rocky Steps at night (8:15, optional)', 'Philadelphia Museum of Art', '', 'Run the steps; the statue is at the bottom. 5 min by car from City Hall and 5 min from 30th St.'],
  ['Eastern State Penitentiary (swap: the prison)', 'Eastern State Penitentiary', '', 'Ruined 1829 prison, Al Capone\'s cell. Dec 1-21 open Wed-Mon 10-5, last entry 4 (their site). Instead of Old City: 2:30-4:30, then the Christmas Village.'],
  ['Mutter Museum (swap: medical oddities)', 'Mütter Museum', '', 'Skeletons, the soap lady, slides of Einstein\'s brain. Wed-Mon 10-5, last entry 4 (their site). Strong stuff for some kids.'],
];

// Baltimore half day, Mon Dec 21: arrive Penn Station 7:52 AM, leave on Regional 134 at 12:47 PM. Hours read 2026-12-09.
export const BALT = [
  ['Baltimore Penn Station (arrive 7:52, leave 12:47)', 'Baltimore Penn Station', '', 'In on Regional 172 at 7:52 AM. Out to Philadelphia on Regional 134 at 12:47 PM: be back by 12:30.'],
  ['Washington Monument, Mount Vernon Place', 'Washington Monument (Baltimore)', '', 'The first monument to Washington (1815-1829), older than the one in DC. 12 min walk from Penn Station. Park open dawn to dusk; tower climb hours [confirm].'],
  ['Basilica of the Assumption', 'Basilica of the National Shrine of the Assumption of the Blessed Virgin Mary', '', 'America\'s first Catholic cathedral (1806-1821), by Latrobe, architect of the U.S. Capitol. Open Mon-Fri 7 AM-1 PM (Archdiocese page). 5 min from the monument.'],
  ['Edgar Allan Poe\'s grave', 'Westminster Hall and Burying Ground', '', 'Poe is buried here; the raven monument. 10 min stop on the way to the fort [confirm grounds hours].'],
  ['Fort McHenry', 'Fort McHenry', '', 'The fort that held in 1814 while Francis Scott Key wrote the Star-Spangled Banner. Opens 9 AM, open every day but Thanksgiving, Dec 25, Jan 1 (NPS). Film, then walk the star fort. 15 min by car from downtown.'],
  ['USS Constellation and Historic Ships', 'USS Constellation (1854)', '', 'Civil War sail warship, plus a Pearl Harbor survivor and a WWII submarine. December: Thu-Mon 10-5, closed Tuesdays, last boarding 4:30 (historicships.org; days confirm).'],
  ['B&O Railroad Museum (train option)', 'B&O Railroad Museum', '', 'Where American railroading began; 1884 roundhouse full of engines. Dec 21 open 10 AM-4 PM, holiday adult price $28 (their site). Swap for the ships if your son likes trains.'],
  ['Walters Art Museum (closed Mondays)', 'Walters Art Museum', '', 'Holds Faberge imperial eggs, but closed Mondays and Tuesdays. Only on a Wed-Sun visit.'],
];
