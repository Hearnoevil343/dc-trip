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
    'Sat: River-Sea Chocolates, the tasting or kids class.',
    'Sun: the Divine Liturgy at Saint Sophia (9:30 AM) and Hillwood.',
    'Tue: dinner at the Dabney.',
  ],
  know: [
    'Metro first. Every Metro and subway leg shows the station to walk to, the line and direction, the stop to get off at and the minutes, from WMATA\'s own schedule plus about 5 min of waiting. Rideshare only where no train is close: Chantilly, the cathedrals and Hillwood, and late at night.',
    'Metro track work, Sun Dec 20 to Wed Dec 30: Orange, Silver and Blue trains come about every 20 min, and the Blue Line runs only between Franconia-Springfield and Foggy Bottom. Tuesday\'s ride to the Capitol is a rideshare for that reason. Thursday, Friday and Saturday are before it.',
    'Sunset is about 4:48 PM all week, dark by 5:20. Thursday\'s monuments walk starts in daylight and ends at the lit Christmas tree.',
    'Arlington: the cemetery tram stops at 11 AM on Fri Dec 18 and does not run Sat Dec 19 (Wreaths Across America). Friday rides it early and walks out.',
    'The National Cathedral has no sightseeing on Sundays. It is off the plan now: it is under Ideas, Churches.',
    'Lafayette Square and Pennsylvania Ave in front of the White House are fenced off all of December. See the White House from the Ellipse, by the National Christmas Tree.',
    'Smithsonian museums are free. Air and Space and the African American History museum need a free timed pass for everyone; Udvar-Hazy does not.',
  ],
  marks: 'checked = read on the place\'s own page on Dec 9 or Dec 11, 2026 (Nov 10 for the first bookings). confirm = could not be read; check before relying on it. Hours are for the day of the plan. Metro times: WMATA schedule (GTFS, Oct 2024, the newest public copy).',
  unchecked: [
    'Arlington House hours (the NPS hours page was empty).',
    'St. Nicholas Cathedral: whether visitors can come in after its own liturgy.',
    'Lincoln Memorial Reflecting Pool: closed until Nov 20; status after that not found. Check nps.gov/nama before Thursday.',
    'WWII Memorial fountains: whether they run in December.',
    '&pizza at Hotel Hive: it is on the hotel\'s own page; its hours were not read.',
    'Dumbarton Oaks museum closing time (the gardens close at 5, last entry 4:30).',
    'The Dabney: its own page says one Michelin star in the 2025 guide; no 2026 listing was read.',
  ],
  beenNote: 'From last year\'s trip (the November plan left these out as repeats) and the Sept 30 stop on the guys trip. Back on purpose: Air and Space (all new inside since last year) on Friday, and the Washington Monument, the WWII Memorial and the Lincoln Memorial on Thursday\'s walk. The Pentagon Memorial is off: you said it was kinda lame. The record does not say which others you want again: tap one and press Must.',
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
  { key: 'fri', label: 'Friday, December 18', short: 'Fri 18', date: '2026-12-18', color: '#dc2626', fromT: '07:50', home: 'metro',
    theme: 'Iwo Jima and Arlington Cemetery, then back to the Mall: Air and Space, skating',
    move: 'Metro all day: Blue Line out to Rosslyn and the cemetery, back in to the Mall for lunch, home from the Mall.',
    intro: 'The cemetery tram stops at 11 AM today (setup for Wreaths Across America on Saturday), so the day starts early, rides the tram before 11 and walks out.',
    stops: [
      S('08:15-08:40', 'Marine Corps War Memorial (Iwo Jima)', 'Marine Corps War Memorial', '', 'Freshly cleaned this year. Morning light on the flag raising, view back to the city.', 'checked', 'metro'),
      S('08:45-08:50', 'Netherlands Carillon', 'Netherlands Carillon', '', 'Beside Iwo Jima: the bell tower from outside (the tower is closed to visitors) and the view.', 'checked', 'walk', { opt: true }),
      S('09:15-09:25', 'Arlington Cemetery Welcome Center', 'Arlington Cemetery station', '', 'Cemetery open 8-5. Buy the tram ticket (adult from $21.50; ask the child price). Trams every 20 min, and none after 11 today.', 'checked', 'walk'),
      S('09:35-09:50', 'Kennedy gravesite', 'John F. Kennedy Eternal Flame', '', 'The eternal flame; Jackie Kennedy and his brothers are beside him.', 'checked', 'tram'),
      S('09:55-10:20', 'Arlington House', 'Arlington House, The Robert E. Lee Memorial', '', 'Just above Kennedy. The best view in the cemetery, across the river to the Lincoln Memorial.', 'confirm', 'walk'),
      S('10:30-11:15', 'Tomb of the Unknown Soldier', 'Tomb of the Unknown Soldier (Arlington)', '', 'Ride the tram here before 11. Changing of the Guard every hour on the hour in winter: watch the 11:00. Then walk back down to the Metro.', 'checked', 'tram'),
      S('12:10-13:00', 'Lunch: Mitsitam Cafe, Museum of the American Indian', 'National Museum of the American Indian', '', 'Native foods from five regions, the best museum food on the Mall (11-3). The museum is free if you want a look after.', 'checked', 'metro'),
      S('13:10-15:30', 'National Air and Space Museum', 'National Air and Space Museum', '', 'Next door. Every gallery has reopened since last year (the last ones in Oct-Nov 2026): the Wright Flyer, Apollo 11, the new space halls. Free timed pass for everyone; open 10-5:30.', 'checked', 'walk', { again: 'Been last year' }),
      S('15:45-17:00', 'Sculpture Garden ice rink', 'National Gallery of Art Sculpture Garden', '', 'Skating on the Mall as it gets dark. Sessions start on the hour, 45 min: $15 adult, $12 for 12 and under, skates $7.', 'checked', 'walk', { opt: true }),
    ],
    after: 'Dinner near the hotel: Founding Farmers or something easy.',
    notes: [
      'Rain or bitter cold: skip Iwo Jima, start at the Welcome Center at 9:00, and give Air and Space the extra time.',
      'Still want the shopping: Fashion Centre at Pentagon City is two Blue Line stops past Arlington Cemetery; go there instead of the rink.',
      'The Pentagon Memorial is off: you have been, and it was not worth a second visit.',
    ]},
  { key: 'sat', label: 'Saturday, December 19', short: 'Sat 19', date: '2026-12-19', color: '#16a34a', fromT: '09:15', home: 'car',
    theme: 'Udvar-Hazy and chocolate, then the portrait gallery, the holiday market and Rasika',
    move: 'Rideshare out to Chantilly (about 45 min) and back. The evening is all within a few blocks downtown, rideshare home.',
    stops: [
      S('10:00-12:45', 'Steven F. Udvar-Hazy Center', 'Steven F. Udvar-Hazy Center', '', 'The giant hangar: Space Shuttle Discovery, the SR-71 Blackbird, Concorde, the Enola Gay, the restoration hangar. Free, no pass, open 10-5:30.', 'checked', 'car'),
      S('13:00-14:45', 'River-Sea Chocolates', '', '4520 Daly Drive, Chantilly, VA', 'Lunch nearby first, then the booked tasting or kids bean-to-bar class at about 1:45 (book on their site), and the hot chocolate cafe. Open 11-6 Saturdays.', 'checked', 'car'),
      S('15:00-16:00', 'Sully Historic Site', 'Sully Historic Site', '3650 Historic Sully Way, Chantilly, VA', 'The 1794 house of Richard Bland Lee, Virginia\'s first congressman, 5 min from the museum. The 3:00 PM house tour, $10 adult, $8 ages 5-15.', 'checked', 'car', { opt: true }),
      S('17:00-18:15', 'National Portrait Gallery + American Art Museum', 'Old Patent Office Building', '', 'One 1836 building, two free museums, open to 7 PM. America\'s Presidents gallery upstairs; the glass-roofed Kogod Courtyard to sit.', 'checked', 'car'),
      S('18:15-19:15', 'DowntownDC Holiday Market', '', [38.89755, -77.02290], 'F St NW between 7th and 9th, right outside the museum door. Crafts, food, hot drinks. Saturday 11 AM-9 PM.', 'checked', 'walk'),
      S('19:30', 'Dinner: Rasika', '', '633 D Street NW, Washington, DC', 'Modern Indian, somewhere new rather than Jaleo or Old Ebbitt. Saturday dinner 4:30-10:30 PM; reserve.', 'checked', 'walk'),
    ],
    notes: [
      'Cheaper than a rideshare to Chantilly: the Silver Line to Washington Dulles Airport station (about 55 min from Foggy Bottom, no change), then a 10 min rideshare to the museum.',
      'Instead of the evening downtown: Frying Pan Farm Park\'s Holiday on the Farm, 4:30-7:00 PM tonight, 15 min from the chocolate shop. Lights, a wagon ride and a trackless train; $12 online (closes the night before), $15 at the door. The ride home is then after dark.',
      'Bad weather for Chantilly: Old Town Alexandria by Metro (Blue Line from Foggy Bottom, no change): the Torpedo Factory studios (open 10-6) and King Street shops.',
    ]},
  { key: 'sun', label: 'Sunday, December 20', short: 'Sun 20', date: '2026-12-20', color: '#9333ea', fromT: '08:55', home: 'car',
    theme: 'The Divine Liturgy, the Tsars\' treasures at Hillwood, Dumbarton Oaks, Georgetown',
    move: 'No Metro up in these hills: short rideshares from Saint Sophia to Hillwood (10 min) and on to Dumbarton Oaks (15 min), then on foot in Georgetown. Rideshare or a 25 min walk home.',
    intro: 'The National Cathedral has no sightseeing on Sundays: it is an optional stop on Thursday.',
    stops: [
      S('09:15-11:00', 'Saint Sophia Greek Orthodox Cathedral', 'Saint Sophia Cathedral (Washington, D.C.)', '', 'Divine Liturgy 9:30 AM (Orthros from 8:30). Come a little early to look at the gold mosaics.', 'checked', 'car'),
      S('11:05-11:20', 'St. Nicholas Cathedral', 'St. Nicholas Cathedral (Washington, D.C.)', '', 'One block away: Russian Orthodox tradition, painted from floor to dome. A look if the doors are open after its own liturgy. The Russian thread before Hillwood.', 'confirm', 'walk', { opt: true }),
      S('11:40-14:15', 'Hillwood Estate, Museum and Gardens', 'Hillwood Estate, Museum & Gardens', '4155 Linnean Avenue NW, Washington, DC', 'Lunch first at Merriweather Cafe there. The Catherine the Great Easter Egg (Faberge, 1914), Empress Alexandra\'s wedding crown, the mansion dressed for Christmas. Open Tue-Sun 10-5; suggested $20 adult, $5 ages 6-18.', 'checked', 'car'),
      S('14:35-16:15', 'Dumbarton Oaks', 'Dumbarton Oaks', '', 'The winter gardens first (2-5 PM, last entry 4:30, free but reserve ahead), then the Byzantine gold and the Pre-Columbian galleries.', 'checked', 'car'),
      S('16:30-17:45', 'Georgetown at dusk', '', [38.90468, -77.06263], 'M Street shops, the C&O Canal locks, and the Exorcist Steps at 36th and Prospect.', '', 'walk'),
      S('18:00', 'Dinner: Clyde\'s of Georgetown', '', '3236 M Street NW, Washington, DC', 'A Georgetown standby since 1963. Reserve.', 'checked', 'walk'),
    ]},
  { key: 'mon', label: 'Monday, December 21', short: 'Mon 21', date: '2026-12-21', color: '#ea580c', fromT: '07:00', home: '',
    theme: 'Open: a small town by train, not picked yet',
    move: 'Baltimore and Philadelphia are off. Two choices were checked for this day: Fredericksburg by Amtrak, or Old Town Alexandria by Metro.',
    intro: 'Nothing is planned or booked for today yet. The places below are the ones read as open on this Monday.',
    zoom: [{ name: 'Alexandria', box: [[38.800, -77.070], [38.812, -77.036]] }, { name: 'Fredericksburg', box: [[38.290, -77.474], [38.309, -77.452]] }],
    stops: [],
    notes: [
      'Fredericksburg, by Amtrak (adult fares read Dec 15): Regional 67 leaves Union Station 7:20 AM, in at 8:23, $25. Home on Regional 138 at 4:09 PM, in at 5:37, $14, or Regional 186 at 6:35 PM, in at 7:59, $20. About a 2 mile loop on foot for the five museums.',
      'Old Town Alexandria, by Metro: Blue Line from Foggy Bottom to King St, no change, about every 20 min during the track work. Gadsby\'s Tavern and the Apothecary Museum there are closed on winter Mondays.',
    ]},
  { key: 'tue', label: 'Tuesday, December 22', short: 'Tue 22', date: '2026-12-22', color: '#0f766e', fromT: '09:45', home: 'car',
    theme: 'On the Mall: diplomacy, African American history, the Capitol, holiday lights',
    move: 'All close by: walk to the State Department and along the Mall, rideshare to the Capitol (Metro track work) and to dinner.',
    intro: 'Pack the bags this morning before you leave: tomorrow\'s wake-up is 5:15 AM.',
    stops: [
      S('10:00-11:30', 'National Museum of American Diplomacy', 'National Museum of American Diplomacy', '', 'Inside the State Department. Tuesdays and Thursdays only, entry at 10:00, 90 min. Free timed pass; adults need a REAL ID or passport matching the pass.', 'checked', 'walk'),
      S('11:55-14:30', 'National Museum of African American History and Culture', 'National Museum of African American History and Culture', '', 'Lunch first at Sweet Home Cafe inside. Start at the bottom: the history galleries climb from the 1400s to today. Free timed pass; open 10-5:30, last entry 4.', 'checked', 'walk'),
      S('14:55-16:10', 'U.S. Capitol tour', 'United States Capitol Visitor Center', '', 'Missed last time. Free guided tour: the Rotunda, the crypt, Statuary Hall. Reserve a time near 3:00 (last tour 3:20) and come 20 min early for security. Take a rideshare: track work has the Metro here at about one train every 20 min.', 'checked', 'car'),
      S('16:20-17:10', 'Season\'s Greenings, U.S. Botanic Garden', 'United States Botanic Garden', '', 'Free, no ticket: national landmarks built from plants, and model trains. Open to 8 PM tonight.', 'checked', 'walk'),
      S('17:15-17:35', 'U.S. Capitol Christmas Tree', '', [38.88975, -77.01130], 'West Front lawn: a 76 ft spruce from Idaho, lit from dusk.', 'checked', 'walk'),
      S('18:00', 'Dinner: The Dabney', '', 'Blagden Alley, Washington, DC', 'One Michelin star (2025 guide). Mid-Atlantic cooking over a wood hearth; a la carte works well with your son. Open Tue-Thu 5:30-9:30.', 'checked', 'car'),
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
  { id: 'wamo', when: 'Wed Dec 16, 3:00 PM sharp', what: 'Top of the Washington Monument, Thu Dec 17, 4:00 PM', how: 'The advance tickets are gone; 30 more for 4:00 PM come out at 3:00 PM the day before. $1 a ticket, one for each of you. Second choice: the 3:00 PM slot, then walk the loop after it.', link: 'https://www.recreation.gov/ticket/facility/234635', linkText: 'recreation.gov, Washington Monument' },
  { id: 'dabney', when: 'Now', what: 'The Dabney, Tue Dec 22, 6:00 PM', how: 'Resy, from their site. Skip if you already booked it in November.', link: 'https://thedabney.com', linkText: 'thedabney.com' },
  { id: 'nmad', when: 'Now', what: 'National Museum of American Diplomacy, Tue Dec 22, 10:00 AM entry', how: 'Free timed pass. The name on each pass must match the adult\'s ID; under-16s need no ID.', link: 'https://diplomacy.state.gov/visiting', linkText: 'diplomacy.state.gov/visiting' },
  { id: 'nmaahc', when: 'Now', what: 'African American History museum, Tue Dec 22, about 11:55 AM', how: 'Free timed-entry passes, one for each of you.', link: 'https://nmaahc.si.edu/visit/plan-your-visit', linkText: 'nmaahc.si.edu' },
  { id: 'capitol', when: 'Now', what: 'U.S. Capitol tour, Tue Dec 22, about 3:00 PM', how: 'Free; reserve on the Capitol Visitor Center site (last tour 3:20).', link: 'https://www.visitthecapitol.gov/visit/book-a-tour', linkText: 'visitthecapitol.gov' },
  { id: 'nasm', when: 'Now', what: 'Air and Space Museum, Fri Dec 18, about 1:10 PM', how: 'Free timed pass for everyone, any age.', link: 'https://airandspace.si.edu/visit/museum-dc', linkText: 'airandspace.si.edu' },
  { id: 'hillwood', when: 'Now', what: 'Hillwood, Sun Dec 20, about 11:40 AM', how: 'Reserve on their site (suggested $20 adult, $5 ages 6-18).', link: 'https://www.hillwoodmuseum.org/visit', linkText: 'hillwoodmuseum.org' },
  { id: 'riversea', when: 'Now', what: 'River-Sea Chocolates tasting or kids bean-to-bar class, Sat Dec 19, about 1:45 PM', how: '"Book a Tasting" on their site (FareHarbor). Times show inside the booking page.', link: 'https://www.riverseachocolates.com', linkText: 'riverseachocolates.com' },
  { id: 'doaks', when: 'Now', what: 'Dumbarton Oaks gardens, Sun Dec 20, about 2:30 PM', how: 'Free, but winter garden entry needs a reservation (Eventbrite). The museum needs none.', link: 'https://2026-do-garden-winter-reservations.eventbrite.com', linkText: 'Garden reservations' },
  { id: 'dinners', when: 'This week', what: 'Dinners: Founding Farmers Thu 5:45 PM, Rasika Sat 7:30 PM, Clyde\'s Sun 6:00 PM', how: 'OpenTable or each restaurant\'s site.', link: '', linkText: '' },
  { id: 'sully', when: 'Optional', what: 'Sully Historic Site, Sat Dec 19, 3:00 PM house tour', how: '$10 adult, $8 ages 5-15. Phone 703-437-1794 to confirm December times.', link: 'https://www.fairfaxcounty.gov/parks/sully-historic-site/tours', linkText: 'Sully tours' },
  { id: 'tram', when: 'Optional', what: 'Arlington cemetery tram, Fri Dec 18, about 9:15 AM', how: 'Sold at the Welcome Center or online; adult from $21.50. Service ends 11 AM that day.', link: 'https://www.arlingtontours.com/tickets', linkText: 'arlingtontours.com' },
  { id: 'pool', when: 'Wed Dec 16', what: 'Check the Reflecting Pool notice before Thursday\'s walk', how: 'It was closed until Nov 20; nothing found after that.', link: 'https://www.nps.gov/nama/planyourvisit/conditions.htm', linkText: 'nps.gov National Mall alerts' },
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
  { name: 'Air and Space Museum (Mall)', wiki: 'National Air and Space Museum', addr: '', blurb: 'Last year, and the Sept 30 plan. Back on Friday afternoon: the last galleries reopened in Oct-Nov 2026, so the whole museum is new since last year.', status: 'checked', again: 'On the plan: Fri' },
  { name: 'Pentagon 9/11 Memorial', wiki: 'National 9/11 Pentagon Memorial', addr: '', blurb: 'Been. Your verdict: kinda lame, so it is off Friday.', status: '' },
  { name: 'Natural History Museum', wiki: 'National Museum of Natural History', addr: '', blurb: 'Last year, and the Sept 30 plan. Free, daily.', status: 'checked' },
  { name: 'American History Museum', wiki: 'National Museum of American History', addr: '', blurb: 'Last year. Free, daily.', status: 'checked' },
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
    ['Washington National Cathedral', 'Washington National Cathedral', '', 'The moon rock window, the LEGO cathedral, the Darth Vader grotesque. Was Thursday\'s optional stop. Sightseeing hours change by the day and there is none on Sundays; not sold online within 24 hours.', 'checked'],
    ['Basilica of the National Shrine', 'Basilica of the National Shrine of the Immaculate Conception', '', 'Largest Catholic church in North America, acres of mosaics. Free, daily 6-6.', 'checked'],
    ['Franciscan Monastery of the Holy Land', 'Franciscan Monastery of the Holy Land in America', '', 'Replica Roman catacombs and Holy Land shrines, 10 min from the Basilica. Church and gardens Mon-Sat 9-4; ask about catacomb tours (202-526-6800).', 'confirm'],
    ['St. Matthew\'s Cathedral', 'Cathedral of St. Matthew the Apostle', '', 'JFK\'s funeral Mass; mosaics. 15 min walk from the hotel. Free audio tour.', 'confirm'],
    ['Islamic Center of Washington', 'Islamic Center of Washington', '2551 Massachusetts Avenue NW, Washington, DC', 'Embassy Row, tiled interior. Phone ahead; visits outside prayer times.', 'confirm'],
  ]},
  { name: 'Historic houses and places', color: '#a16207', spots: [
    ['The Octagon House', 'The Octagon House', '1799 New York Avenue NW, Washington, DC', '1800. Madison lived here after the British burned the White House. Fri and Sat only, tours 11 and 2, $10.', 'checked'],
    ['Tudor Place', 'Tudor Place', '', 'Georgetown, across from Dumbarton Oaks: the house Martha Washington\'s granddaughter built in 1816. Wed-Sat 10-4, Sun noon-4, guided house tours only; closed Tuesdays.', 'checked'],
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
    ['Union Market', 'Union Market', '1309 5th Street NE, Washington, DC', 'Food hall, dozens of stalls. Mon-Sat 8-9, Sun 8-8.', 'checked'],
    ['Baked & Wired', '', '1052 Thomas Jefferson Street NW, Washington, DC', 'Georgetown bakery, the cupcake locals pick over Georgetown Cupcake. On Sunday\'s walk; go before 4 PM.', 'checked'],
    ['Rose\'s Luxury', '', '717 8th Street SE, Washington, DC', 'One Michelin star (2025 guide), Barracks Row.', 'checked'],
  ]},
  { name: 'Shopping', color: '#0d9488', spots: [
    ['CityCenterDC', 'CityCenterDC', '', 'Shops under lit canopies, between the holiday market and the hotel.', 'confirm'],
    ['Eastern Market', 'Eastern Market (Washington, D.C.)', '', 'Indoor market; craft and flea stalls on weekends (Sat 9-4:30, Sun 9-5).', 'checked'],
    ['Fashion Centre at Pentagon City', 'Fashion Centre at Pentagon City', '', 'The Friday mall, now off the plan. Blue Line, two stops past Arlington Cemetery; 10 AM-9 PM.', 'checked'],
    ['Tysons Corner Center', 'Tysons Corner Center', '', 'The biggest mall around, on the Silver Line.', 'confirm'],
    ['The Wharf', 'The Wharf (Washington, D.C.)', '', 'Waterfront shops and fire pits at night.', 'confirm'],
    ['Torpedo Factory Art Center', 'Torpedo Factory Art Center', '', 'Old Town Alexandria, 80+ artist studios, daily 10-6.', 'checked'],
  ]},
  { name: 'Evenings and views', color: '#4f46e5', spots: [
    ['POV rooftop, W Hotel', '', '515 15th Street NW, Washington, DC', 'Looks over the Treasury and the Monument. Winter hours unknown: phone 202-661-2400.', 'confirm'],
    ['Georgetown Waterfront Park', 'Georgetown Waterfront Park', '', 'The river at night after Sunday dinner, 5 min from Clyde\'s.', ''],
  ]},
];

// Monday choices: pins shown on the Monday tab (hours read Dec 15 on each place's own page).
export const MON_OPTIONS = [
  { city: 'Fredericksburg', name: 'Fredericksburg station', wiki: '', addr: [38.29843, -77.45693], blurb: 'In at 8:23 AM on Regional 67. Downtown starts about 10 min up the street.', status: 'checked' },
  { city: 'Fredericksburg', name: 'Sunken Road battlefield', wiki: '', addr: [38.29300, -77.46850], blurb: 'The December 1862 battle. Grounds open sunrise to sunset; the bookstore with a ranger 9-5. The visitor center is closed for repairs. About 20 min on foot from the station.', status: 'checked' },
  { city: 'Fredericksburg', name: 'Kenmore', wiki: 'Kenmore (Fredericksburg, Virginia)', addr: [38.30410, -77.46633], blurb: 'The house of George Washington\'s sister Betty. Monday 10-4, tours 10:30, 11:45, 1:30, 2:45. $15 adult, $6 age 6 and up.', status: 'checked' },
  { city: 'Fredericksburg', name: 'Hugh Mercer Apothecary', wiki: 'Hugh Mercer Apothecary', addr: [38.30449, -77.46031], blurb: 'A Revolution-era doctor\'s shop. Monday 11-4, 45 min, $12 adult, $6 ages 6-18.', status: 'checked' },
  { city: 'Fredericksburg', name: 'Rising Sun Tavern', wiki: 'Rising Sun Tavern (Fredericksburg, Virginia)', addr: [38.30678, -77.46178], blurb: 'Monday 11-4, 45 min, $12 adult, $6 ages 6-18.', status: 'checked' },
  { city: 'Fredericksburg', name: 'Mary Washington House', wiki: 'Mary Washington House', addr: [38.30488, -77.46326], blurb: 'The home of George Washington\'s mother. Monday 11-4, last tour 3:15, $12 adult, $6 ages 6-18.', status: 'checked' },
  { city: 'Fredericksburg', name: 'James Monroe Museum', wiki: '', addr: [38.30247, -77.46171], blurb: 'Monday 10-4.', status: 'checked' },
  { city: 'Alexandria', name: 'Carlyle House', wiki: 'Carlyle House', addr: '', blurb: 'A 1750s stone mansion in Old Town. Monday 10-4, tours on the hour, last at 3.', status: 'checked' },
  { city: 'Alexandria', name: 'Washington Masonic Memorial', wiki: 'George Washington Masonic National Memorial', addr: '', blurb: 'The tower by King St station. Open Mondays, tours 9:30, 11:00, 12:30, 2:00, 3:30. $20 adult, 12 and under free.', status: 'checked' },
  { city: 'Alexandria', name: 'Torpedo Factory studios', wiki: 'Torpedo Factory Art Center', addr: '', blurb: 'Artists at work in an old torpedo plant on the river. Daily 10-6.', status: 'checked' },
];
