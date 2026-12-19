// Every place in the DC trip app (Dec 17-23, 2026). One file, edited by hand; build.mjs turns it into ../index.html.
// Place row: [name, wiki title or '', address or [lat, lon] or '', blurb, status] or an object with those keys.
// status: 'checked' = read on the place's own page (see TRIP.marks); 'confirm' = not read, check before relying on it.
// Coordinates: Wikipedia when a title is given, else an explicit [lat, lon], else Nominatim on the address (DC area only).
// Plan stop: S(time, name, wiki, addr, blurb, status, mode, extra). time is 24 h 'HH:MM' or 'HH:MM-HH:MM'.
// mode = how you get there from the stop before ('walk', 'car' = rideshare, 'metro', 'tram', 'train').
// extra: { opt: true } optional stop; { key: 'x' } names a stop; { same: 'x' | 'hotel' | 'dca' } returns to it (same pin);
// { again: '...' } marks a place you have been before.
// Hours sources: research/checks-2026-12-11.md (Dec 11) and dc-2026-12-itinerary.md (Nov 10, Dec 9).
const S = (t, name, wiki, addr, blurb, status, mode, extra = {}) => ({ t, name, wiki, addr, blurb, status, mode, ...extra });

export const TRIP = {
  title: 'DC, Thursday Dec 17 to Wednesday Dec 23, 2026',
  who: 'You and your son (10). Hotel Hive, 2224 F St NW, Foggy Bottom (Foggy Bottom-GWU Metro, 5 min walk). Land Thu 12:30 PM from Tampa, out Wed 8:20 AM.',
  protect: [
    'Sat: the African American History museum (if the pass comes through), the Tibetan shrine room, the Wharf.',
    'Sun: the Divine Liturgy at Saint Sophia (9:30 AM), then Hillwood, the Tsars\' jewelry.',
    'Mon: the Udvar-Hazy annex, then River-Sea Chocolates at Union Market.',
    'Tue: dinner at the Dabney.',
  ],
  know: [
    'Walking, Metro and buses only: no rideshare is in the plan from Saturday on, except the 5:45 AM ride to the airport. Metro legs show the station, the line and direction, the stop to get off at and the minutes, from WMATA\'s schedule plus about 5 min of waiting. Bus legs are from Google Maps transit, read Sat Dec 19: check the times on the day.',
    'Metro track work, Sun Dec 20 to Wed Dec 30: Orange, Silver and Blue trains come about every 20 min, and the Blue Line runs only between Franconia-Springfield and Foggy Bottom. Sunday, Monday and Tuesday allow for it. Saturday is before it.',
    'Sunset is about 4:48 PM all week, dark by 5:20. Thursday\'s monuments walk starts in daylight and ends at the lit Christmas tree.',
    'The National Cathedral is 5 min on foot from Saint Sophia but has no sightseeing on Sunday. Inside visits: Mon 10-5, Tue 11-5 (its own calendar, read Dec 19). It is not on a day yet.',
    'Lafayette Square and Pennsylvania Ave in front of the White House are fenced off all of December. See the White House from the Ellipse, by the National Christmas Tree.',
    'Smithsonian museums are free. Air and Space and the African American History museum need a free timed pass for everyone; Udvar-Hazy does not.',
  ],
  marks: 'checked = read on the place\'s own page on Dec 9 or Dec 11, 2026 (Nov 10 for the first bookings). confirm = could not be read; check before relying on it. Hours are for the day of the plan. Hillwood, the National Cathedral, Saint Sophia, Tudor Place, Dumbarton Oaks, Rasika, St. John the Baptist, St. Nicholas, the Asian Art museum, Rajdhani Mandir, Udvar-Hazy and River-Sea Chocolates were read again on Dec 19. Metro times: WMATA schedule (GTFS, Oct 2024, the newest public copy).',
  unchecked: [
    'The Wharf Ice Rink: today\'s hours. Municipal Fish Market hours.',
    'Sri Siva Vishnu Temple (Lanham): visiting hours.',
    'Bus times: the D80 on Sunday and Fairfax Connector 983 on Monday.',
    'Hillwood cafe hours.',
    'National Cathedral: whether tickets are sold at the door.',
    'River-Sea Chocolates: Monday tasting and class times.',
    'Sully Historic Site: Monday hours.',
    'Lincoln Memorial Reflecting Pool: closed until Nov 20; status after that not found. Check nps.gov/nama before Thursday.',
    'WWII Memorial fountains: whether they run in December.',
    '&pizza at Hotel Hive: it is on the hotel\'s own page; its hours were not read.',
    'Dumbarton Oaks museum closing time (the gardens close at 5, last entry 4:30).',
    'The Dabney: its own page says one Michelin star in the 2025 guide; no 2026 listing was read.',
  ],
  beenNote: 'From last year\'s trip (the November plan left these out as repeats) and the Sept 30 stop on the guys trip. Back on purpose: the Washington Monument, the WWII Memorial and the Lincoln Memorial on Thursday\'s walk. The Pentagon Memorial is off: you said it was kinda lame. The record does not say which others you want again: tap one and press Must.',
};

export const HOTEL = ['Hotel Hive (your hotel)', '', [38.89678, -77.04869], '2224 F St NW, Foggy Bottom. Foggy Bottom-GWU Metro is about 5 min on foot.', 'checked'];
export const DCA = ['Reagan National Airport (DCA)', 'Ronald Reagan Washington National Airport', [38.85351, -77.04405], 'Thu Dec 17: land 12:30 PM from Tampa. Wed Dec 23: flight 8:20 AM to Tampa.', 'checked'];

// The plan. from: where the day starts ('DCA' or the hotel); fromT: when you set off; home: how you get back to the hotel.
export const DAYS = [
  { key: 'thu', label: 'Thursday, December 17', short: 'Thu 17', date: '2026-12-17', color: '#2563eb', from: 'DCA', fromT: '13:00', home: 'walk',
    theme: 'Land, drop the bags, walk the monuments to dinner',
    move: 'Metro from the airport (Blue Line, no change), then on foot all day: a loop from the hotel down to Lincoln, along the Mall, and back up to dinner near the hotel.',
    intro: 'Land 12:30 PM. Check-in starts at 3:00 PM, so the bags go to the front desk first and you collect the key after dinner. For the top of the Washington Monument, get tickets Wednesday Dec 16 at 3:00 PM sharp (Book tab); without them the walk is the same, from the ground.',
    stops: [
      S('13:30-13:50', 'Hotel Hive: leave the bags', '', '', 'Check in if the room is ready, or leave the bags at the desk. Check-in is 3:00 PM.', 'checked', 'metro', { same: 'hotel' }),
      S('13:50-14:25', 'Lunch: &pizza, inside the hotel', '', '', 'Quick and no walking. Skip it if you ate on the way.', 'confirm', 'walk', { same: 'hotel', opt: true }),
      S('14:40-14:55', 'Lincoln Memorial', 'Lincoln Memorial', '', 'Up the steps, and the view down the Mall to the Monument. The Vietnam wall is 3 min away if you want it.', 'checked', 'walk', { again: 'Been last year' }),
      S('15:00-15:08', 'Korean War Veterans Memorial', 'Korean War Veterans Memorial', '', 'The 19 soldiers in ponchos. Missed last time.', 'checked', 'walk'),
      S('15:14-15:22', 'Martin Luther King Jr. Memorial', 'Martin Luther King Jr. Memorial', '', 'The Stone of Hope on the Tidal Basin. Missed last time. Running late: skip this one and go straight to WWII.', 'checked', 'walk', { opt: true }),
      S('15:35-15:42', 'World War II Memorial', 'World War II Memorial', '', 'The pillars and the wall of gold stars. Reopened in May after a fountain and lighting rebuild.', 'checked', 'walk', { again: 'Been last year' }),
      S('15:50-16:50', 'Washington Monument, to the top', 'Washington Monument', '', 'The 4:00 PM ticket: the whole city from 500 ft just before sunset (4:48 PM). Missed last time. No ticket: stand at the base and go on to the tree.', 'checked', 'walk'),
      S('17:00-17:25', 'National Christmas Tree, the Ellipse', '', [38.89380, -77.03680], 'Lit at sunset, with a small tree for every state and territory and the White House behind it. Free, open to 10 PM tonight.', 'checked', 'walk'),
      S('17:45', 'Dinner: Founding Farmers', '', '1924 Pennsylvania Avenue NW, Washington, DC', 'American farmhouse food made from scratch, easy with your son, and a short walk from the hotel. Open to 10 PM; reserve.', 'checked', 'walk'),
    ],
    notes: [
      'Flight late by an hour: skip lunch and the King memorial. Late by more: start at the Washington Monument and walk to the tree and dinner.',
      'Too cold or too tired: the Metro runs from Smithsonian, by the Monument, to Foggy Bottom, by the hotel, with no change.',
      'To see Lincoln lit up, go back any evening: he is about 14 min on foot from the hotel.',
    ]},
  { key: 'fri', label: 'Friday, December 18', short: 'Fri 18', date: '2026-12-18', color: '#dc2626', fromT: '10:00', home: '',
    theme: 'Done: American History and Spark!Lab, a rest at the hotel, the winter market',
    move: 'Kept as a record of the day. Arlington is off the trip.',
    zoom: [{ name: 'Downtown', box: [[38.886, -77.052], [38.901, -77.015]] }],
    stops: [],
  },
  { key: 'sat', label: 'Saturday, December 19', short: 'Sat 19', date: '2026-12-19', color: '#16a34a', fromT: '11:20', home: 'metro',
    theme: 'One part of town: the African American History museum, the Tibetan Buddhist Shrine Room, then the Wharf',
    move: 'One Metro ride, then all on foot: Blue, Orange or Silver from Foggy Bottom-GWU, a 10 min walk across the Mall between the museums, an 18 min walk down 7th St SW to the Wharf, and the Metro home from L\'Enfant Plaza.',
    intro: 'Changed Sat Dec 19, 11:15 AM. The African American History museum needs a free timed pass: at 11:10 today the Smithsonian ticket page still had 11:00 and 11:30 AM. Get two passes on the phone first (Book tab). No pass: do the Asian Art museum first and eat at Mitsitam Cafe instead (see below).',
    stops: [
      S('11:45-15:00', 'National Museum of African American History and Culture', 'National Museum of African American History and Culture', '', 'Lunch first at Sweet Home Cafe inside. Then start at the bottom: the history galleries climb from the 1400s to today. Free timed pass (today\'s 11:30 AM); open 10-5:30.', 'checked', 'metro'),
      S('15:15-16:15', 'Tibetan Buddhist Shrine Room, National Museum of Asian Art', 'Arthur M. Sackler Gallery', '', 'East Building, Gallery 26: more than 200 gilded bronzes, paintings, silk hangings and carpets from Tibet, China and Mongolia, set up as a real shrine. The gilded Peacock Room is on the Freer side. Free, no pass; open 10-5:30.', 'checked', 'walk'),
      S('16:40-19:00', 'The Wharf', 'The Wharf (Washington, D.C.)', '', 'The piers, the shops, the fire pits and the old Municipal Fish Market at the west end. The Wharf Ice Rink on Transit Pier opens for the season today (rink hours not read on its own page; one outside listing says noon-10 PM; no cash). Dusk on the water is about 4:50. Dinner here on the water; nothing is booked.', 'checked', 'walk'),
    ],
    notes: [
      'No pass for the African American museum: go to the Asian Art museum first (Metro to Smithsonian), then lunch at Mitsitam Cafe in the Museum of the American Indian (14 min walk east, native foods, serves to 3), the Hirshhorn if you like (free), then the Wharf. None of those needs a pass.',
      'Home: 12 min on foot from the Wharf to L\'Enfant Plaza, then Blue, Orange or Silver 6 stops to Foggy Bottom-GWU.',
      'If you see the African American museum today, Tuesday drops it and gets lighter.',
    ]},
  { key: 'sun', label: 'Sunday, December 20', short: 'Sun 20', date: '2026-12-20', color: '#9333ea', fromT: '08:35', home: 'metro',
    theme: 'The Divine Liturgy at Saint Sophia, then the Tsars\' jewelry at Hillwood',
    move: 'By bus and Metro, no rideshare: the D80 bus up Wisconsin Ave to Saint Sophia, the D80 and a walk on to Hillwood, then the Red Line home from Van Ness-UDC.',
    intro: 'Hillwood sits right after the liturgy and has the whole afternoon. It is open Sunday 10-5 with no reservation needed. Bus routes are from Google Maps transit, read Sat Dec 19; Sunday buses run less often, so check the times that morning. Metro track work starts today: Blue, Orange and Silver about every 20 min.',
    stops: [
      S('09:15-11:00', 'Saint Sophia Greek Orthodox Cathedral', 'Saint Sophia Cathedral (Washington, D.C.)', '', 'Orthros 8:30 AM, Divine Liturgy 9:30 AM (the cathedral\'s own site, read Dec 19: the Sunday before the Nativity). Come a little early to look at the gold mosaics. The National Cathedral is 5 min on foot from here: outside only today.', 'checked', 'bus', { via: 'D80 bus from Pennsylvania Ave and 24th St NW (5 min from the hotel) up Wisconsin Ave to Garfield St, then a short walk', ride: 28 }),
      S('11:05-11:20', 'St. Nicholas Cathedral', 'St. Nicholas Cathedral (Washington, D.C.)', '', 'One block away: a small Russian-tradition cathedral, painted from floor to dome. Its Slavonic liturgy starts at 10:45 AM, so the doors are open: step in quietly.', 'checked', 'walk', { opt: true }),
      S('12:05-14:45', 'Hillwood Estate, Museum and Gardens', 'Hillwood Estate, Museum & Gardens', '4155 Linnean Avenue NW, Washington, DC', 'The Tsars\' jewelry and treasures: two imperial Faberge eggs (the Catherine the Great Egg, 1914, and the Twelve Monogram Egg), Empress Alexandra\'s diamond wedding crown, the Icon Room, and the mansion dressed for Christmas. Lunch first at the cafe on the grounds (cafe hours not read). Open 10-5; walk in. Suggested $20 adult, $5 ages 6-18. Stay as long as you like: nothing after it is fixed.', 'checked', 'bus', { via: 'D80 bus north from Wisconsin Ave and Garfield St, then a walk (41 min in all); other ways: the D80 and the Red Line, or the C61 bus', ride: 41 }),
      S('15:35-16:30', 'Hotel Hive: rest', '', '', 'Off your feet before the evening.', 'checked', 'metro', { same: 'hotel', opt: true }),
      S('16:55-18:00', 'National Portrait Gallery + American Art Museum', 'Old Patent Office Building', '', 'One 1836 building, two free museums, open to 7 PM. America\'s Presidents gallery upstairs; the glass-roofed Kogod Courtyard to sit.', 'checked', 'metro', { opt: true }),
      S('18:15', 'Dinner: Rasika', '', '633 D Street NW, Washington, DC', 'Modern Indian. Sunday dinner 4:30-9:30 PM; reserve. An early table keeps the night short.', 'checked', 'walk'),
    ],
    notes: [
      'An easier night: skip the gallery. Rasika has a second restaurant, Rasika West End (1190 New Hampshire Ave NW), a short walk from the hotel; its hours were not read.',
      'Georgetown instead of the evening downtown: Dumbarton Oaks (museum free, 11:30-5:30; gardens 2-5, reserve first) and dinner at Clyde\'s. The D80 bus runs down Wisconsin Ave to it.',
    ]},
  { key: 'mon', label: 'Monday, December 21', short: 'Mon 21', date: '2026-12-21', color: '#ea580c', fromT: '08:15', home: 'metro',
    theme: 'The Udvar-Hazy annex by Silver Line and bus, then chocolate at Union Market',
    move: 'No rideshare: the Silver Line from Foggy Bottom-GWU to Innovation Center (no change), then Fairfax Connector bus 983 to the museum door. Back the same way, then the Red Line to Union Market.',
    intro: 'The annex is open every day but Dec 25, 10-5:30. The chocolate stop is now River-Sea\'s own shop at Union Market in the city (open 11-8), because their Chantilly cafe has no bus. Track work: Silver trains come about every 20 min, so the ride out takes about an hour and a half door to door. Bus 983 times were not read: check them that morning.',
    stops: [
      S('10:00-13:15', 'Steven F. Udvar-Hazy Center', 'Steven F. Udvar-Hazy Center', '', 'The giant hangar: Space Shuttle Discovery, the SR-71 Blackbird, Concorde, the Enola Gay, the restoration hangar, the simulators, the tower that watches Dulles. Free, no pass, open 10-5:30. Lunch at the Shake Shack inside.', 'checked', 'bus', { via: 'Silver Line toward Ashburn to Innovation Center, then Fairfax Connector bus 983 (17 min) to the museum', ride: 95 }),
      S('15:15-16:45', 'Union Market: River-Sea Chocolates and the food hall', 'Union Market', '1309 5th Street NE, Washington, DC', 'River-Sea Chocolates\' shop is inside (open 11 AM-8 PM), with dozens of food stalls around it for an early dinner. Market open Mon-Sat 8 AM-9 PM.', 'checked', 'bus', { via: 'bus 983 back to Innovation Center, Silver Line to Metro Center, Red Line toward Glenmont to NoMa-Gallaudet U, 10 min walk', ride: 110, opt: true }),
    ],
    after: 'Lincoln lit up at night is 14 min on foot from the hotel.',
    notes: [
      'Skipping Union Market: stay on the Silver Line to Foggy Bottom-GWU.',
      'The Chantilly chocolate cafe (hot chocolate, tastings, Mon 11-7) and the Rajdhani Mandir Hindu temple are each about 12-15 min from the annex, but by rideshare only. Both are under Ideas.',
      'If Saturday\'s cathedral did not happen: the National Cathedral sells sightseeing 10-5 this Monday.',
    ]},
  { key: 'tue', label: 'Tuesday, December 22', short: 'Tue 22', date: '2026-12-22', color: '#0f766e', fromT: '09:45', home: 'metro',
    theme: 'On the Mall: diplomacy, African American history, the Capitol, holiday lights',
    move: 'All close by: walk to the State Department and along the Mall, on foot to the Capitol, the Metro to dinner and home.',
    intro: 'Pack the bags this morning before you leave: tomorrow\'s wake-up is 5:15 AM.',
    stops: [
      S('10:00-11:30', 'National Museum of American Diplomacy', 'National Museum of American Diplomacy', '', 'Inside the State Department. Tuesdays and Thursdays only, entry at 10:00, 90 min. Free timed pass; adults need a REAL ID or passport matching the pass.', 'checked', 'walk'),
      S('11:55-14:20', 'National Museum of African American History and Culture', 'National Museum of African American History and Culture', '', 'Lunch first at Sweet Home Cafe inside. Start at the bottom: the history galleries climb from the 1400s to today. Free timed pass; open 10-5:30, last entry 4.', 'checked', 'walk'),
      S('14:55-16:10', 'U.S. Capitol tour', 'United States Capitol Visitor Center', '', 'Missed last time. Free guided tour: the Rotunda, the crypt, Statuary Hall. Reserve a time near 3:00 (last tour 3:20) and come 20 min early for security. Walk it along the Mall; the Metro runs only about every 20 min during the track work.', 'checked', 'walk'),
      S('16:20-17:02', 'Season\'s Greenings, U.S. Botanic Garden', 'United States Botanic Garden', '', 'Free, no ticket: national landmarks built from plants, and model trains. Open to 8 PM tonight.', 'checked', 'walk'),
      S('17:06-17:18', 'U.S. Capitol Christmas Tree', '', [38.88975, -77.01130], 'West Front lawn: a 76 ft spruce from Idaho, lit from dusk.', 'checked', 'walk'),
      S('18:00', 'Dinner: The Dabney', '', 'Blagden Alley, Washington, DC', 'One Michelin star (2025 guide). Mid-Atlantic cooking over a wood hearth; a la carte works well with your son. Open Tue-Thu 5:30-9:30.', 'checked', 'metro'),
    ],
    notes: [
      'No luck with the Washington Monument on Thursday: swap the Capitol tour for it (9-5): tickets on recreation.gov 30 days ahead at 10 AM, or free same-day tickets at the Monument Lodge from about 8:45 AM.',
      'The National Archives (the Declaration, seen last year) is on the way from the African American History museum to the Capitol if he wants it again.',
      'If the Diplomacy pass will not book: the DAR Museum (31 period rooms, free, weekdays to 4 PM), 10 min walk from the hotel.',
    ]},
  { key: 'wed', label: 'Wednesday, December 23', short: 'Wed 23', date: '2026-12-23', color: '#475569', fromT: '05:45',
    theme: 'Home',
    move: 'Rideshare to DCA at 5:45 AM, about 15 min (Metro opens at 5 but needs a change at this hour).',
    stops: [
      S('06:00-08:20', 'Reagan National Airport (DCA)', '', '', 'Wake 5:15, bags packed. Dec 23 is a peak travel day; the early margin is on purpose. Flight 8:20 AM, Tampa 10:57 AM.', 'checked', 'car', { same: 'dca' }),
    ]},
];

// The book list, in the order to do it. Nothing here is booked yet unless you ticked it.
export const BOOK = [
  { id: 'dabney', when: 'Now', what: 'The Dabney, Tue Dec 22, 6:00 PM', how: 'Resy, from their site. Skip if you already booked it in November.', link: 'https://thedabney.com', linkText: 'thedabney.com' },
  { id: 'nmad', when: 'Now', what: 'National Museum of American Diplomacy, Tue Dec 22, 10:00 AM entry', how: 'Free timed pass. The name on each pass must match the adult\'s ID; under-16s need no ID.', link: 'https://diplomacy.state.gov/visiting', linkText: 'diplomacy.state.gov/visiting' },
  { id: 'nmaahc', when: 'Right now', what: 'African American History museum, today Sat Dec 19, the 11:30 AM pass', how: 'Free timed-entry passes, one for each of you: tap Today, then 11:30 AM. Same-day passes are released each morning on this page. If today is gone, Tuesday about 11:55 AM is the other slot in the plan.', link: 'https://nmaahc.si.edu/passes', linkText: 'nmaahc.si.edu/passes' },
  { id: 'capitol', when: 'Now', what: 'U.S. Capitol tour, Tue Dec 22, about 3:00 PM', how: 'Free; reserve on the Capitol Visitor Center site (last tour 3:20).', link: 'https://www.visitthecapitol.gov/visit/book-a-tour', linkText: 'visitthecapitol.gov' },
  { id: 'hillwood', when: 'Sunday', what: 'Hillwood, Sun Dec 20, about 11:40 AM', how: 'No reservation needed: walk in any time 10-5 (suggested $20 adult, $5 ages 6-18). Booking online only speeds up check-in.', link: 'https://secure.hillwoodmuseum.org/', linkText: 'hillwoodmuseum.org' },
  { id: 'cathedral', when: 'Optional', what: 'National Cathedral sightseeing: Mon Dec 21 (10-5) or Tue Dec 22 (11-5)', how: 'Not on a day yet. No sightseeing on Sunday. Tickets from the cathedral calendar.', link: 'https://cathedral.org/calendar/?date=2026-12-21', linkText: 'cathedral.org calendar' },
  { id: 'riversea', when: 'Optional', what: 'River-Sea Chocolates tasting at the Chantilly cafe', how: 'By rideshare only, 12 min from the annex. Monday\'s plan uses their Union Market shop instead, which needs no booking.', link: 'https://www.riverseachocolates.com', linkText: 'riverseachocolates.com' },
  { id: 'doaks', when: 'Optional', what: 'Dumbarton Oaks gardens, Sun Dec 20, after Hillwood', how: 'Only if you add Georgetown on Sunday. Free, but winter garden entry needs a reservation and nothing is sold at the gate (gardens 2-5, last entry 4:30).', link: 'https://2026-do-garden-winter-reservations.eventbrite.com', linkText: 'Garden reservations' },
  { id: 'dinners', when: 'This week', what: 'Dinner: Rasika, Sun about 6:15 PM', how: 'OpenTable or each restaurant\'s site.', link: '', linkText: '' },
];

// Where you have been. Source: the Nov 10 plan ("last year's repeats") and the Sept 30, 2026 DC leg plan (nyc-trip/dc-plan.md).
// The record does not say whether Sept 30 happened as planned.
export const BEEN = [
  { name: 'Lincoln Memorial', wiki: 'Lincoln Memorial', addr: '', blurb: 'Last year, and on the Sept 30 plan. Back on Thursday.', status: 'checked', again: 'On the plan: Thu' },
  { name: 'Vietnam Veterans Memorial', wiki: 'Vietnam Veterans Memorial', addr: '', blurb: 'Last year, and on the Sept 30 plan. 3 min off Thursday\'s walk between the WWII and Lincoln memorials.', status: 'checked' },
  { name: 'World War II Memorial', wiki: 'World War II Memorial', addr: '', blurb: 'Last year, and on the Sept 30 plan. Rebuilt fountains and lights since (closed Jan-May 2026). Back on Thursday.', status: 'checked', again: 'On the plan: Thu' },
  { name: 'Washington Monument (outside)', wiki: 'Washington Monument', addr: '', blurb: 'Outside only before. Going to the top on Thursday, if the tickets come through.', status: 'checked', again: 'On the plan: Thu' },
  { name: 'White House from the Ellipse', wiki: 'The Ellipse', addr: '', blurb: 'Sept 30 plan. The National Christmas Tree stands here this month: the last stop before dinner on Thursday.', status: 'checked', again: 'On the plan: Thu' },
  { name: 'National Archives', wiki: 'National Archives Building', addr: '', blurb: 'Last year, and the Sept 30 plan (the Declaration). On the walk from Tuesday\'s museum to the Capitol, and 5 min from Saturday\'s holiday market, if he wants it again.', status: '' },
  { name: 'Air and Space Museum (Mall)', wiki: 'National Air and Space Museum', addr: '', blurb: 'Last year, and the Sept 30 plan. The last galleries reopened in Oct-Nov 2026, so the whole museum is new since last year. Not on the plan: Monday is the Udvar-Hazy annex.', status: 'checked' },
  { name: 'Pentagon 9/11 Memorial', wiki: 'National 9/11 Pentagon Memorial', addr: '', blurb: 'Been. Your verdict: kinda lame.', status: '' },
  { name: 'Natural History Museum', wiki: 'National Museum of Natural History', addr: '', blurb: 'Last year, and the Sept 30 plan. Free, daily.', status: 'checked' },
  { name: 'American History Museum', wiki: 'National Museum of American History', addr: '', blurb: 'Last year, and again on Fri Dec 18: Spark!Lab, the hands-on invention room, was the hit.', status: 'checked' },
  { name: 'International Spy Museum', wiki: 'International Spy Museum', addr: '', blurb: 'Last year. If he liked it: the National Cryptologic Museum (under Ideas) is the NSA\'s own, free.', status: '' },
  { name: 'Mount Vernon', wiki: 'Mount Vernon', addr: '', blurb: 'Last year. Christmas at Mount Vernon runs daily 9-4 to Dec 31; evening illuminations on a few nights about Dec 19-22 (dates differ between pages).', status: 'confirm' },
  { name: 'Old Ebbitt Grill', wiki: 'Old Ebbitt Grill', addr: '675 15th Street NW, Washington, DC', blurb: 'Been (DERIVED: the November plan said "somewhere new rather than Old Ebbitt").', status: '' },
  { name: 'Jaleo', wiki: '', addr: '480 7th Street NW, Washington, DC', blurb: 'Been (DERIVED: the same line of the November plan).', status: '' },
];

// What you missed: cut from the Sept 30 plan for time.
export const MISSED = [
  { name: 'Korean War Veterans Memorial', wiki: 'Korean War Veterans Memorial', addr: '', blurb: 'A glance only on Sept 30. On Thursday\'s walk.', status: 'checked', again: 'On the plan: Thu' },
  { name: 'Martin Luther King Jr. Memorial', wiki: 'Martin Luther King Jr. Memorial', addr: '', blurb: 'Cut Sept 30 (Tidal Basin). An optional stop on Thursday\'s walk.', status: 'checked', again: 'On the plan: Thu' },
  { name: 'Jefferson Memorial', wiki: 'Jefferson Memorial', addr: '', blurb: 'Cut Sept 30. Seen across the Tidal Basin from the MLK Memorial on Thursday; walking to it adds 15 min each way.', status: 'checked' },
  { name: 'FDR Memorial', wiki: 'Franklin Delano Roosevelt Memorial', addr: '', blurb: 'Cut Sept 30 (Tidal Basin). Rooms and waterfalls, one for each term. Open 24 hours.', status: 'checked' },
  { name: 'U.S. Capitol (inside tour)', wiki: 'United States Capitol Visitor Center', addr: '', blurb: 'Cut Sept 30. On the plan Tuesday about 3:00 PM: free tours Mon-Sat, last tour 3:20, reserve on visitthecapitol.gov.', status: 'checked', again: 'On the plan: Tue' },
  { name: 'Washington Monument, the top', wiki: '', addr: [38.88935, -77.03470], blurb: 'Cut Sept 30. On the plan Thursday at 4:00 PM: tickets come out Wednesday at 3:00 PM on recreation.gov, or free same-day tickets at the Monument Lodge from 8:45 AM.', status: 'checked', again: 'On the plan: Thu' },
  { name: 'Lafayette Square, White House north side', wiki: 'Lafayette Square, Washington, D.C.', addr: '', blurb: 'Cut Sept 30. Closed again this December: the Secret Service has fenced the square and Pennsylvania Ave until Dec 31 (only the north edge on H St is open).', status: 'checked' },
];

// Ideas by theme. Not in the plan: options if a day opens up.
export const IDEAS = [
  { name: 'Holiday lights', color: '#c026d3', spots: [
    ['ZooLights (National Zoo)', 'National Zoo', '3001 Connecticut Avenue NW, Washington, DC', 'Select nights to Jan 3, 5-9 PM (Sun 5-8), $10, buy ahead; parking $30 ahead. Check the calendar for the night.', 'checked'],
    ['ICE! at Gaylord National', 'Gaylord National Resort & Convention Center', '201 Waterfront Street, National Harbor, MD', 'Carved-ice walk-through, this year How the Grinch Stole Christmas, kept at 9 F (coats handed out). From $41, timed tickets.', 'checked'],
    ['Capital Wheel, National Harbor', '', 'Capital Wheel, National Harbor, MD', 'Ferris wheel over the Potomac next to ICE!. Winter hours on its own site.', 'confirm'],
    ['Festival of Lights, Washington DC Temple', 'Washington D.C. Temple', '', 'Kensington, MD. Lights 4:30-8:45 PM to Jan 1, free; a free timed parking pass is needed after 4:30.', 'checked'],
  ]},
  { name: 'Unusual museums', color: '#0891b2', spots: [
    ['National Building Museum', 'National Building Museum', '', 'Was Monday\'s plan before the train day. The Great Hall is free; exhibitions $10 adult, $7 youth. Open Thu-Mon 10-5.', 'checked'],
    ['National Museum of Health and Medicine', 'National Museum of Health and Medicine', '', 'Silver Spring, MD. Medical oddities from the Civil War on. Free, Wed-Sun 10-5:30.', 'checked'],
    ['National Cryptologic Museum', 'National Cryptologic Museum', '', 'The NSA\'s museum near Fort Meade, 35 min by car: Enigma machines. Free, Tue-Sat 10-4 (reopened May 2026). For a Spy Museum fan.', 'checked'],
    ['Library of Congress, Jefferson Building', 'Thomas Jefferson Building', '', 'The most ornate interior in DC; a Gutenberg Bible. Tue-Sat 10-5, free timed passes.', 'checked'],
    ['National Postal Museum', 'National Postal Museum', '', 'By Union Station, free, daily 10-5:30: mail planes, a rail car, the Hope Diamond\'s mailing box.', 'checked'],
    ['Planet Word', 'Planet Word', '925 13th Street NW, Washington, DC', 'Language museum in an old school, talking word wall. Free ($15 suggested); closed Tuesdays.', 'confirm'],
    ['Mansion on O Street', 'The Mansion on O Street', '', 'Dupont. 100 rooms and 70 secret doors, everything for sale. Ticketed; hours differ between pages.', 'confirm'],
    ['Folger Shakespeare Library', 'Folger Shakespeare Library', '', 'Shakespeare First Folios. Tue-Sun 11-6 (Fri to 9), free.', 'checked'],
    ['Ford\'s Theatre and Petersen House', 'Ford\'s Theatre', '', 'Where Lincoln was shot, and the house he died in. Timed tickets; A Christmas Carol plays through Dec 31, so check fords.org for day tours.', 'confirm'],
    ['Renwick Gallery', 'Renwick Gallery', '', 'Free craft and art by the White House, 10 min from the hotel; reopened Nov 13 with "Handwork". Daily 10-5:30.', 'checked'],
    ['Freer Gallery: the Peacock Room', 'Freer Gallery of Art', '', 'Free, daily 10-5:30. Whistler\'s gilded Peacock Room.', 'checked'],
    ['The Phillips Collection', 'The Phillips Collection', '', 'The Rothko Room; Renoir\'s Luncheon of the Boating Party. $20 adult; closed Mondays.', 'checked'],
    ['The Textile Museum', 'The Textile Museum', '701 21st Street NW, Washington, DC', 'GWU campus, 5 min from the hotel. Tue-Sat 10-5, free.', 'checked'],
    ['Museum of the Bible', 'Museum of the Bible', '', 'Paid, timed tickets. Fits the cathedrals thread. 2026 hours not read.', 'confirm'],
    ['National Museum of the Marine Corps', 'National Museum of the Marine Corps', '', 'Triangle, VA, 40 min south. Free, daily 9-5, aircraft hung in the atrium.', 'checked'],
  ]},
  { name: 'Churches', color: '#7c3aed', spots: [
    ['St. John the Baptist Russian Orthodox Cathedral', '', '4001 17th Street NW, Washington, DC', 'A small onion-domed Russian church up 16th St (D6X or D60 bus, about 35-40 min from Foggy Bottom). Sat Dec 19: St. Nicholas Day market, Vigil 5 PM. Sunday liturgy 7:40 AM in English, 10:10 AM in Slavonic.', 'checked'],
    ['Washington National Cathedral', 'Washington National Cathedral', '', 'The moon rock window, the crypt chapels, the Darth Vader grotesque. 5 min on foot from Saint Sophia. No sightseeing on Sunday; Mon Dec 21 10-5, Tue Dec 22 11-5.', 'checked'],
    ['Rajdhani Mandir', '', '4525 Pleasant Valley Road, Chantilly, VA', 'Hindu temple about 15 min by car from the Udvar-Hazy annex, no bus. Weekdays 8-12:30 and 5-9, weekends 8-9. Shoes off at the door.', 'checked'],
    ['Sri Siva Vishnu Temple', 'Sri Siva Vishnu Temple', '6905 Cipriano Road, Lanham, MD', 'The grand carved South Indian temple, about 30 min by car in Maryland. Visiting hours not read: phone 301-552-3335.', 'confirm'],
    ['Basilica of the National Shrine', 'Basilica of the National Shrine of the Immaculate Conception', '', 'Largest Catholic church in North America, acres of mosaics. Free, daily 6-6.', 'checked'],
    ['Franciscan Monastery of the Holy Land', 'Franciscan Monastery of the Holy Land in America', '', 'Replica Roman catacombs and Holy Land shrines, 10 min from the Basilica. Church and gardens Mon-Sat 9-4; ask about catacomb tours (202-526-6800).', 'confirm'],
    ['St. Matthew\'s Cathedral', 'Cathedral of St. Matthew the Apostle', '', 'JFK\'s funeral Mass; mosaics. 15 min walk from the hotel. Free audio tour.', 'confirm'],
    ['Islamic Center of Washington', 'Islamic Center of Washington', '2551 Massachusetts Avenue NW, Washington, DC', 'Embassy Row, tiled interior. Phone ahead; visits outside prayer times.', 'confirm'],
  ]},
  { name: 'Historic houses and places', color: '#a16207', spots: [
    ['The Octagon House', 'The Octagon House', '1799 New York Avenue NW, Washington, DC', '1800. Madison lived here after the British burned the White House. Fri and Sat only, tours 11 and 2, $10.', 'checked'],
    ['Tudor Place', 'Tudor Place', '', 'Georgetown, by Dumbarton Oaks: the 1816 house Martha Washington\'s granddaughter built. Guided tours only, last at 3:00 PM; Sunday from noon. Suggested $10 adult, $5 ages 6-18.', 'checked'],
    ['President Lincoln\'s Cottage', 'President Lincoln\'s Cottage', '', 'Where Lincoln wrote the Emancipation Proclamation. Winter tours on the hour 10-3 Mon-Sat, 12-3 Sun; tickets.', 'checked'],
    ['Frederick Douglass House (Cedar Hill)', 'Frederick Douglass National Historic Site', '', 'Anacostia, view over the city. NPS tours Tue-Sat, reserve on recreation.gov.', 'checked'],
    ['Anderson House', 'Anderson House (Washington, D.C.)', '', 'Embassy Row mansion of the Society of the Cincinnati. Tue-Sat 10-4, Sun 12-4; $6 for 13 and up, children free.', 'checked'],
    ['Heurich House (Brewmaster\'s Castle)', 'Heurich House Museum', '', 'Gilded Age mansion in Dupont. Tours $15 on set days: check the tour list.', 'confirm'],
    ['Supreme Court', 'United States Supreme Court Building', '', 'Weekdays 9-3, free; courtroom talks by the calendar.', 'checked'],
    ['Eisenhower Memorial', 'Dwight D. Eisenhower Memorial', '', 'Opened 2020, steel tapestry of the Normandy cliffs. Free, outdoor, always open.', ''],
    ['Albert Einstein Memorial', 'Albert Einstein Memorial', '', 'Bronze Einstein you can sit on, 8 min from the hotel. Kid photo.', ''],
    ['Watergate', 'Watergate complex', '', 'Next door to the hotel. Two minutes for the history.', ''],
    ['Theodore Roosevelt Island', 'Theodore Roosevelt Island', '', 'Woods on an island, 15 min walk from Rosslyn.', ''],
    ['Old Stone House', 'Old Stone House (Washington, D.C.)', '', 'Georgetown, 1765, the oldest unchanged building in DC. NPS; grounds sunrise to sunset.', 'confirm'],
    ['George Washington Masonic Memorial', 'George Washington Masonic National Memorial', '', 'Alexandria. Tower tours (about $18, 12 and under free) with a view to DC; days differ between pages.', 'confirm'],
    ['Stabler-Leadbeater Apothecary', 'Stabler–Leadbeater Apothecary Museum', '105 South Fairfax Street, Alexandria, VA', 'Old Town Alexandria, a 1792 pharmacy left as it was. Winter days unclear: phone 703-746-3852.', 'confirm'],
    ['Gadsby\'s Tavern Museum', 'Gadsby\'s Tavern', '', 'Old Town Alexandria, 1785 tavern where Washington dined. Winter hours not found.', 'confirm'],
  ]},
  { name: 'Food and sweets', color: '#db2777', spots: [
    ['Ben\'s Chili Bowl', 'Ben\'s Chili Bowl', '', 'U Street since 1958, reopened May 2026. Chili half-smoke. Sun-Thu 11-11, Fri-Sat to 4 AM.', 'checked'],
    ['River-Sea Chocolates, the Chantilly cafe', '', '4520 Daly Drive, Chantilly, VA', 'The factory cafe: hot chocolate and tastings. 12 min by car from the Udvar-Hazy annex, no bus. Mon-Fri 11-7, Sat 11-6, Sun 11-5.', 'checked'],
    ['Baked & Wired', '', '1052 Thomas Jefferson Street NW, Washington, DC', 'Georgetown bakery, the cupcake locals pick over Georgetown Cupcake. On Sunday\'s walk; go before 4 PM.', 'checked'],
    ['Rose\'s Luxury', '', '717 8th Street SE, Washington, DC', 'One Michelin star (2025 guide), Barracks Row.', 'checked'],
  ]},
  { name: 'Shopping', color: '#0d9488', spots: [
    ['CityCenterDC', 'CityCenterDC', '', 'Shops under lit canopies, between the holiday market and the hotel.', 'confirm'],
    ['Eastern Market', 'Eastern Market (Washington, D.C.)', '', 'Indoor market; craft and flea stalls on weekends (Sat 9-4:30, Sun 9-5).', 'checked'],
    ['Fashion Centre at Pentagon City', 'Fashion Centre at Pentagon City', '', 'A big mall on the Blue Line at Pentagon City; 10 AM-9 PM.', 'checked'],
    ['Tysons Corner Center', 'Tysons Corner Center', '', 'The biggest mall around, on the Silver Line.', 'confirm'],
    ['Torpedo Factory Art Center', 'Torpedo Factory Art Center', '', 'Old Town Alexandria, 80+ artist studios, daily 10-6.', 'checked'],
  ]},
  { name: 'Evenings and views', color: '#4f46e5', spots: [
    ['POV rooftop, W Hotel', '', '515 15th Street NW, Washington, DC', 'Looks over the Treasury and the Monument. Winter hours unknown: phone 202-661-2400.', 'confirm'],
    ['Georgetown Waterfront Park', 'Georgetown Waterfront Park', '', 'The river at night after Sunday dinner, 5 min from Clyde\'s.', ''],
  ]},
];

// Monday choices: none now (Monday is the Udvar-Hazy day since Dec 19).
export const MON_OPTIONS = [];
