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
  who: 'You and your son (10). Hotel Hive, 2224 F St NW, Foggy Bottom (Foggy Bottom-GWU Metro, 5 min walk). Fly in Thu 1:54 PM from Tampa, out Wed 8:20 AM.',
  protect: [
    'Mon: the three Amtrak trains (Baltimore, Philadelphia, home). Book them first.',
    'Sat: River-Sea Chocolates, the tasting or kids class.',
    'Sun: the Divine Liturgy at Saint Sophia (9:30 AM) and Hillwood.',
    'Tue: dinner at the Dabney.',
  ],
  know: [
    'Metro first. Every Metro and subway leg shows the station to walk to, the line and direction, the stop to get off at and the minutes, from the agencies\' own schedules (WMATA, SEPTA) plus about 5 min of waiting. Rideshare only where no train is close: Chantilly, the cathedrals and Hillwood, and late at night.',
    'Baltimore and Philadelphia are on foot, on the free Charm City Circulator bus (Baltimore) and on the SEPTA subway (Philadelphia; children under 12 ride free with a paying adult). No car.',
    'Sunset is about 4:48 PM all week, dark by 5:20. Outdoor stops sit early in the day; Saturday night is the lit-up monuments.',
    'Arlington: the cemetery tram stops at 11 AM on Fri Dec 18 and does not run Sat Dec 19 (Wreaths Across America). Friday rides it early and walks out.',
    'The National Cathedral has no sightseeing on Sundays. It is an optional stop Thursday afternoon (open 10-5 that day).',
    'Lafayette Square and Pennsylvania Ave in front of the White House are fenced off all of December. See the White House from the Ellipse, by the National Christmas Tree.',
    'Metro runs until midnight Monday to Thursday. Monday\'s train lands 11:19 PM: take a rideshare to the hotel.',
    'Smithsonian museums are free. Air and Space and the African American History museum need a free timed pass for everyone; Udvar-Hazy does not.',
  ],
  marks: 'checked = read on the place\'s own page on Dec 9 or Dec 11, 2026 (Nov 10 for the first bookings). confirm = could not be read; check before relying on it. Hours are for the day of the plan. Metro times: WMATA schedule (GTFS, Oct 2024, the newest public copy) and SEPTA schedule (GTFS, 2026).',
  unchecked: [
    'Arlington House hours (the NPS hours page was empty).',
    'St. Nicholas Cathedral: whether visitors can come in after its own liturgy.',
    'Charm City Circulator Banner route (to Fort McHenry): city pages say about every 40 min; the 2026 timetable was not read. Check the next bus in the Transit app.',
    'Lincoln Memorial Reflecting Pool: closed until Nov 20; status after that not found. Check nps.gov/nama before Saturday night.',
    'WWII Memorial fountains: whether they run in December.',
    'USS Constellation: the November-December opening time (10 or 11 AM).',
    'Dumbarton Oaks museum closing time (the gardens close at 5, last entry 4:30).',
    'The Dabney: its own page says one Michelin star in the 2025 guide; no 2026 listing was read.',
    'Holiday-week Amtrak changes. Check the train times on amtrak.com when you book.',
  ],
  beenNote: 'From last year\'s trip (the November plan left these out as repeats) and the Sept 30 stop on the guys trip. Back on purpose: Air and Space (all new inside since last year) on Friday, and the Washington Monument, the WWII Memorial and the Lincoln Memorial lit up on Saturday night. The Pentagon Memorial is off: you said it was kinda lame. The record does not say which others you want again: tap one and press Must.',
};

export const HOTEL = ['Hotel Hive (your hotel)', '', [38.89678, -77.04869], '2224 F St NW, Foggy Bottom. Foggy Bottom-GWU Metro is about 5 min on foot.', 'checked'];
export const DCA = ['Reagan National Airport (DCA)', 'Ronald Reagan Washington National Airport', [38.85351, -77.04405], 'Thu Dec 17: land 1:54 PM from Tampa. Wed Dec 23: flight 8:20 AM to Tampa.', 'checked'];

// The plan. from: where the day starts ('DCA' or the hotel); fromT: when you set off; home: how you get back to the hotel.
export const DAYS = [
  { key: 'thu', label: 'Thursday, December 17', short: 'Thu 17', date: '2026-12-17', color: '#2563eb', from: 'DCA', fromT: '14:15', home: 'metro',
    theme: 'Arrive, the National Cathedral, the portrait gallery, the holiday market',
    move: 'Metro from the airport (Blue Line, no change). A rideshare up to the Cathedral and down to Penn Quarter (no Metro near the Cathedral); Metro home.',
    intro: 'The Cathedral is optional: its ticket is good any time today, so a late flight only means skipping it and taking the Metro straight to the portrait gallery.',
    stops: [
      S('15:00-15:20', 'Hotel Hive: drop the bags', '', '', 'Check in, or leave the bags at the desk if the room is not ready.', 'checked', 'metro', { same: 'hotel' }),
      S('15:40-16:50', 'Washington National Cathedral', 'Washington National Cathedral', '', 'Open for sightseeing 10-5 today (ticket). The Space Window holds a moon rock; the LEGO cathedral, the crypt chapels, and the Darth Vader grotesque on the northwest tower (bring binoculars).', 'checked', 'car', { opt: true }),
      S('17:15-18:20', 'National Portrait Gallery + American Art Museum', 'Old Patent Office Building', '', 'One 1836 building, two free museums, open 11:30 AM-7 PM. America\'s Presidents gallery upstairs; the glass-roofed Kogod Courtyard to sit. Without the Cathedral: Metro from the hotel, Foggy Bottom to Metro Center, about 25 min.', 'checked', 'car'),
      S('18:20-19:20', 'DowntownDC Holiday Market', '', [38.89755, -77.02290], 'F St NW between 7th and 9th, right outside the museum door. Crafts, food, hot drinks. Thursday noon-8 PM.', 'checked', 'walk'),
      S('19:30', 'Dinner: Rasika', '', '633 D Street NW, Washington, DC', 'Modern Indian, somewhere new rather than Jaleo or Old Ebbitt. Dinner from 5 PM; reserve.', 'checked', 'walk'),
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
    theme: 'Udvar-Hazy and chocolate, then the monuments lit at night',
    move: 'Rideshare out to Chantilly (about 45 min) and back. The evening is on foot from the Christmas tree west along the Mall, rideshare home.',
    stops: [
      S('10:00-12:45', 'Steven F. Udvar-Hazy Center', 'Steven F. Udvar-Hazy Center', '', 'The giant hangar: Space Shuttle Discovery, the SR-71 Blackbird, Concorde, the Enola Gay, the restoration hangar. Free, no pass, open 10-5:30.', 'checked', 'car'),
      S('13:00-14:45', 'River-Sea Chocolates', '', '4520 Daly Drive, Chantilly, VA', 'Lunch nearby first, then the booked tasting or kids bean-to-bar class at about 1:45 (book on their site), and the hot chocolate cafe. Open 11-6 Saturdays.', 'checked', 'car'),
      S('15:00-16:00', 'Sully Historic Site', 'Sully Historic Site', '3650 Historic Sully Way, Chantilly, VA', 'The 1794 house of Richard Bland Lee, Virginia\'s first congressman, 5 min from the museum. The 3:00 PM house tour, $10 adult, $8 ages 5-15.', 'checked', 'car', { opt: true }),
      S('17:30-18:30', 'Dinner: Founding Farmers', '', '1924 Pennsylvania Avenue NW, Washington, DC', '5 min from the hotel. Easy family food; reserve for a Saturday.', 'confirm', 'car'),
      S('18:50-19:15', 'National Christmas Tree, the Ellipse', '', [38.89380, -77.03680], 'The lit National Christmas Tree with a small tree for every state and territory, the White House behind it. Free, open to 11 PM Saturdays.', 'checked', 'walk'),
      S('19:20-19:30', 'Washington Monument, lit', 'Washington Monument', '', 'Walk right under it at night. (The elevator to the top closes at 5.)', 'checked', 'walk', { again: 'Been: outside' }),
      S('19:40-19:55', 'World War II Memorial at night', 'World War II Memorial', '', 'The pillars and the wall of gold stars, lit. Reopened in May after a fountain and lighting rebuild.', 'checked', 'walk', { again: 'Been last year' }),
      S('20:10-20:30', 'Lincoln Memorial at night', 'Lincoln Memorial', '', 'Lit and quiet, the best time to see him. Rangers on duty to 10 PM. The view back down the Reflecting Pool to the Monument.', 'checked', 'walk', { again: 'Been last year' }),
      S('20:35-20:45', 'Korean War Veterans Memorial', 'Korean War Veterans Memorial', '', 'The 19 soldiers in ponchos, best after dark. Missed last time.', 'checked', 'walk'),
      S('20:55-21:10', 'Martin Luther King Jr. Memorial', 'Martin Luther King Jr. Memorial', '', 'The Stone of Hope, with the Jefferson Memorial lit across the Tidal Basin. Missed last time. Rideshare home from Independence Ave.', 'checked', 'walk', { opt: true }),
    ],
    notes: [
      'Cheaper than a rideshare to Chantilly: the Silver Line to Washington Dulles Airport station (about 55 min from Foggy Bottom, no change), then a 10 min rideshare to the museum.',
      'Instead of the evening walk: Frying Pan Farm Park\'s Holiday on the Farm, 4:30-7:00 PM tonight, 15 min from the chocolate shop. Lights, a wagon ride and a trackless train; $12 online (closes the night before), $15 at the door. The ride home is then after dark.',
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
  { key: 'mon', label: 'Monday, December 21', short: 'Mon 21', date: '2026-12-21', color: '#ea580c', fromT: '06:25', home: 'car',
    theme: 'Train day: Baltimore morning, Philadelphia afternoon',
    move: 'No car. Amtrak between the cities; in Baltimore you walk and ride the free Charm City Circulator bus; in Philadelphia you walk and ride the subway (your son rides free).',
    intro: 'Three trains, $142.50 for both of you (adult fare plus half for your son; read Dec 9). Not booked yet, and cheap seats go first. Value fares charge 30% to cancel and allow no changes.',
    zoom: [{ name: 'Baltimore', box: [[39.262, -76.62], [39.305, -76.578]] }, { name: 'Philadelphia', box: [[39.945, -75.185], [39.96, -75.14]] }, { name: 'Whole day', box: [[38.88, -77.06], [39.97, -75.14]] }],
    stops: [
      S('06:55-07:10', 'Washington Union Station', 'Union Station (Washington, D.C.)', '', 'Metro from the hotel at 6:25 AM (Metro opens at 5 on weekdays). Regional 172 leaves 7:10 AM.', 'checked', 'metro', { key: 'wus' }),
      S('07:52', 'Baltimore Penn Station', 'Baltimore Penn Station', '', 'In at 7:52 AM. Walk south down Charles Street, downhill.', 'checked', 'train', { key: 'bps' }),
      S('08:10-08:20', 'Washington Monument, Mount Vernon Place', 'Washington Monument (Baltimore)', '', 'The first monument ever built to Washington (1815-1829), older than the one in DC. Outside only today: the climb is open Wed-Sun.', 'checked', 'walk'),
      S('08:25-08:55', 'Basilica of the Assumption', 'Basilica of the National Shrine of the Assumption of the Blessed Virgin Mary', '', 'America\'s first Catholic cathedral (1806-1821), designed by Latrobe, architect of the U.S. Capitol. Open weekdays from 7 AM.', 'checked', 'walk'),
      S('09:10-09:20', 'Free bus stop: Pratt St at Light St', '', [39.28683, -76.61308], 'The Inner Harbor. Catch the free Charm City Circulator, Banner route, to Fort McHenry (about every 40 min; check the next bus in the Transit app).', 'confirm', 'walk', { key: 'pratt' }),
      S('09:40-10:45', 'Fort McHenry', 'Fort McHenry', '', 'The star fort that held in 1814 while Francis Scott Key wrote the Star-Spangled Banner. Watch the film, then walk the walls. The bus stops at the main gate. Entrance fee at the visitor center.', 'checked', 'bus', { via: 'free Circulator, Banner route', ride: 20 }),
      S('11:15-11:55', 'USS Constellation, Inner Harbor', 'USS Constellation (1854)', '', 'Banner route back to the harbor. Civil War sail warship; the same ticket covers a Pearl Harbor survivor and a WWII submarine. Open Mondays in winter.', 'checked', 'bus', { via: 'free Circulator, Banner route', ride: 20 }),
      S('12:20-12:47', 'Baltimore Penn Station', '', '', 'Free Circulator, Purple route, north from the harbor to Penn Station (about every 13 min, 20 min ride), or a 30 min walk. Regional 134 leaves 12:47 PM.', 'checked', 'bus', { same: 'bps', via: 'free Circulator, Purple route', ride: 20 }),
      S('13:55', '30th Street Station, Philadelphia', '30th Street Station', '', 'In at 1:55 PM.', 'checked', 'train', { key: '30th' }),
      S('14:10-14:45', 'Reading Terminal Market', 'Reading Terminal Market', '', 'Late lunch. A market since 1893: roast pork at DiNic\'s, Bassetts ice cream. Open to 6.', 'checked', 'metro'),
      S('15:00-16:10', 'Museum of the American Revolution', 'Museum of the American Revolution', '', 'Washington\'s own war tent, shown in its own theater, and the whole war around it. Open 10-5 daily; paid.', 'checked', 'metro'),
      S('16:15-16:30', 'Liberty Bell', 'Liberty Bell Center', '', 'Free, no ticket, open to 5 (last entry about 4:55).', 'checked', 'walk'),
      S('16:40-17:10', 'Independence Hall', 'Independence Hall', '', 'Where the Declaration of Independence and the Constitution were signed. The 4:40 PM tour is the last one: book it on recreation.gov ($1).', 'checked', 'walk'),
      S('17:20', 'Ben Franklin\'s grave', 'Christ Church Burial Ground', '', 'The burial ground shuts at 4, but the grave is at the fence on Arch St at 5th: people toss pennies on it.', 'checked', 'walk'),
      S('17:25', 'Betsy Ross House', 'Betsy Ross House', '', 'Closed by now (10-5): the outside only, a block away.', 'checked', 'walk'),
      S('17:35-17:45', 'Elfreth\'s Alley', 'Elfreth\'s Alley', '', 'The oldest street in America where people still live (1702), lit and quiet.', '', 'walk'),
      S('18:05-19:45', 'Christmas Village, City Hall', 'Love Park', '', 'German Christmas market around City Hall, free. Dinner from the stalls. Open to 8 PM.', 'checked', 'metro'),
      S('19:45-19:55', 'Dilworth Park lights and rink', 'Dilworth Park', '', 'The other side of City Hall: lights and skaters.', '', 'walk'),
      S('20:30-21:23', '30th Street Station', '', '', 'Regional 175 leaves 9:23 PM; be here by 9:05. Too tired: Regional 197 at 7:36 PM is the same price and gets home 9:32 PM.', 'checked', 'metro', { same: '30th' }),
      S('23:19', 'Washington Union Station', '', '', 'In at 11:19 PM. Rideshare to the hotel, 10 min: Metro is near closing and needs a change.', 'checked', 'train', { same: 'wus' }),
    ],
    notes: [
      'The Banner bus runs about every 40 min. If the next one is too far off, skip Fort McHenry and stay at the Inner Harbor: the Constellation and the other ships, then the Maryland Science Center across the water. A rideshare to the fort is 10 min if you change your mind.',
      'Missed the 12:47: Regional 184 at 2:07 PM is the next one (re-booking costs extra on a Value fare). Drop Reading Terminal and go straight to the Revolution museum.',
      'The Independence Hall 4:40 tour is gone: book 4:20 instead and see the Liberty Bell after it, by 4:55.',
      'In Baltimore the Walters (Faberge eggs) is closed Mondays. In Philadelphia the National Constitution Center is closed Mondays.',
    ]},
  { key: 'tue', label: 'Tuesday, December 22', short: 'Tue 22', date: '2026-12-22', color: '#0f766e', fromT: '09:45', home: 'car',
    theme: 'On the Mall: diplomacy, African American history, the Capitol, holiday lights',
    move: 'All close by: walk to the State Department and along the Mall, Metro where it says, rideshare to dinner.',
    intro: 'Pack the bags this morning before you leave: tomorrow\'s wake-up is 5:15 AM.',
    stops: [
      S('10:00-11:30', 'National Museum of American Diplomacy', 'National Museum of American Diplomacy', '', 'Inside the State Department. Tuesdays and Thursdays only, entry at 10:00, 90 min. Free timed pass; adults need a REAL ID or passport matching the pass.', 'checked', 'walk'),
      S('11:55-14:30', 'National Museum of African American History and Culture', 'National Museum of African American History and Culture', '', 'Lunch first at Sweet Home Cafe inside. Start at the bottom: the history galleries climb from the 1400s to today. Free timed pass; open 10-5:30, last entry 4.', 'checked', 'walk'),
      S('14:55-16:10', 'U.S. Capitol tour', 'United States Capitol Visitor Center', '', 'Missed last time. Free guided tour: the Rotunda, the crypt, Statuary Hall. Reserve a time near 3:00 (last tour 3:20) and come 20 min early for security.', 'checked', 'metro'),
      S('16:20-17:10', 'Season\'s Greenings, U.S. Botanic Garden', 'United States Botanic Garden', '', 'Free, no ticket: national landmarks built from plants, and model trains. Open to 8 PM tonight.', 'checked', 'walk'),
      S('17:15-17:35', 'U.S. Capitol Christmas Tree', '', [38.88975, -77.01130], 'West Front lawn: a 76 ft spruce from Idaho, lit from dusk.', 'checked', 'walk'),
      S('18:00', 'Dinner: The Dabney', '', 'Blagden Alley, Washington, DC', 'One Michelin star (2025 guide). Mid-Atlantic cooking over a wood hearth; a la carte works well with your son. Open Tue-Thu 5:30-9:30.', 'checked', 'car'),
    ],
    notes: [
      'Swap the Capitol tour for the top of the Washington Monument (9-5): tickets on recreation.gov 30 days ahead at 10 AM, or free same-day tickets at the Monument Lodge from about 8:45 AM.',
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
  { id: 'amtrak', when: 'Now', what: 'Amtrak for Monday Dec 21: Regional 172 (7:10 AM DC to Baltimore), Regional 134 (12:47 PM Baltimore to Philadelphia), Regional 175 (9:23 PM Philadelphia to DC)', how: '1 adult + 1 child (2-12). $142.50 for both on Dec 9; prices rise as seats sell. Value fare: 30% fee to cancel, no changes. Flex is about $7 more per adult and refundable.', link: 'https://www.amtrak.com', linkText: 'amtrak.com' },
  { id: 'indhall', when: 'Now (opens 30 days ahead)', what: 'Independence Hall tour, Mon Dec 21, 4:40 PM (the last tour)', how: 'recreation.gov, $1 a ticket, one for each of you. Next-day tickets also come out at 5 PM the day before.', link: 'https://www.recreation.gov/ticket/facility/234639', linkText: 'recreation.gov, Independence Hall' },
  { id: 'dabney', when: 'Now', what: 'The Dabney, Tue Dec 22, 6:00 PM', how: 'Resy, from their site. Skip if you already booked it in November.', link: 'https://thedabney.com', linkText: 'thedabney.com' },
  { id: 'nmad', when: 'Now', what: 'National Museum of American Diplomacy, Tue Dec 22, 10:00 AM entry', how: 'Free timed pass. The name on each pass must match the adult\'s ID; under-16s need no ID.', link: 'https://diplomacy.state.gov/visiting', linkText: 'diplomacy.state.gov/visiting' },
  { id: 'nmaahc', when: 'Now', what: 'African American History museum, Tue Dec 22, about 11:55 AM', how: 'Free timed-entry passes, one for each of you.', link: 'https://nmaahc.si.edu/visit/plan-your-visit', linkText: 'nmaahc.si.edu' },
  { id: 'capitol', when: 'Now', what: 'U.S. Capitol tour, Tue Dec 22, about 3:00 PM', how: 'Free; reserve on the Capitol Visitor Center site (last tour 3:20).', link: 'https://www.visitthecapitol.gov/visit/book-a-tour', linkText: 'visitthecapitol.gov' },
  { id: 'nasm', when: 'Now', what: 'Air and Space Museum, Fri Dec 18, about 1:10 PM', how: 'Free timed pass for everyone, any age.', link: 'https://airandspace.si.edu/visit/museum-dc', linkText: 'airandspace.si.edu' },
  { id: 'hillwood', when: 'Now', what: 'Hillwood, Sun Dec 20, about 11:40 AM', how: 'Reserve on their site (suggested $20 adult, $5 ages 6-18).', link: 'https://www.hillwoodmuseum.org/visit', linkText: 'hillwoodmuseum.org' },
  { id: 'riversea', when: 'Now', what: 'River-Sea Chocolates tasting or kids bean-to-bar class, Sat Dec 19, about 1:45 PM', how: '"Book a Tasting" on their site (FareHarbor). Times show inside the booking page.', link: 'https://www.riverseachocolates.com', linkText: 'riverseachocolates.com' },
  { id: 'doaks', when: 'Now', what: 'Dumbarton Oaks gardens, Sun Dec 20, about 2:30 PM', how: 'Free, but winter garden entry needs a reservation (Eventbrite). The museum needs none.', link: 'https://2026-do-garden-winter-reservations.eventbrite.com', linkText: 'Garden reservations' },
  { id: 'amrev', when: 'This week', what: 'Museum of the American Revolution, Mon Dec 21, about 3:00 PM', how: 'Paid; buying ahead saves the line.', link: 'https://www.amrevmuseum.org', linkText: 'amrevmuseum.org' },
  { id: 'cathedral', when: 'Optional', what: 'National Cathedral sightseeing, Thu Dec 17 (open 10-5)', how: 'One ticket for the day, good any time it is open. Not sold online within 24 hours.', link: 'https://tickets.cathedral.org/EventAvailability?EventId=435', linkText: 'Cathedral tickets' },
  { id: 'dinners', when: 'This week', what: 'Dinners: Rasika Thu 7:30 PM, Founding Farmers Sat 5:30 PM, Clyde\'s Sun 6:00 PM', how: 'OpenTable or each restaurant\'s site.', link: '', linkText: '' },
  { id: 'sully', when: 'Optional', what: 'Sully Historic Site, Sat Dec 19, 3:00 PM house tour', how: '$10 adult, $8 ages 5-15. Phone 703-437-1794 to confirm December times.', link: 'https://www.fairfaxcounty.gov/parks/sully-historic-site/tours', linkText: 'Sully tours' },
  { id: 'tram', when: 'Optional', what: 'Arlington cemetery tram, Fri Dec 18, about 9:15 AM', how: 'Sold at the Welcome Center or online; adult from $21.50. Service ends 11 AM that day.', link: 'https://www.arlingtontours.com/tickets', linkText: 'arlingtontours.com' },
  { id: 'pool', when: 'Fri Dec 18', what: 'Check the Reflecting Pool notice before Saturday night', how: 'It was closed until Nov 20; nothing found after that.', link: 'https://www.nps.gov/nama/planyourvisit/conditions.htm', linkText: 'nps.gov National Mall alerts' },
];

// Where you have been. Source: the Nov 10 plan ("last year's repeats") and the Sept 30, 2026 DC leg plan (nyc-trip/dc-plan.md).
// The record does not say whether Sept 30 happened as planned.
export const BEEN = [
  { name: 'Lincoln Memorial', wiki: 'Lincoln Memorial', addr: '', blurb: 'Last year, and on the Sept 30 plan. Back on Saturday night, lit.', status: 'checked', again: 'On the plan: Sat night' },
  { name: 'Vietnam Veterans Memorial', wiki: 'Vietnam Veterans Memorial', addr: '', blurb: 'Last year, and on the Sept 30 plan. 3 min off the Saturday night walk between the WWII and Lincoln memorials.', status: 'checked' },
  { name: 'World War II Memorial', wiki: 'World War II Memorial', addr: '', blurb: 'Last year, and on the Sept 30 plan. Rebuilt fountains and lights since (closed Jan-May 2026). Back on Saturday night.', status: 'checked', again: 'On the plan: Sat night' },
  { name: 'Washington Monument (outside)', wiki: 'Washington Monument', addr: '', blurb: 'Outside only before. Back on Saturday night; the elevator to the top is under What you missed.', status: 'checked', again: 'On the plan: Sat night' },
  { name: 'White House from the Ellipse', wiki: 'The Ellipse', addr: '', blurb: 'Sept 30 plan. The National Christmas Tree stands here this month: the start of the Saturday night walk.', status: 'checked', again: 'On the plan: Sat night' },
  { name: 'National Archives', wiki: 'National Archives Building', addr: '', blurb: 'Last year, and the Sept 30 plan (the Declaration). On the walk from Tuesday\'s museum to the Capitol, and 5 min from Thursday\'s holiday market, if he wants it again.', status: '' },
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
  { name: 'Korean War Veterans Memorial', wiki: 'Korean War Veterans Memorial', addr: '', blurb: 'A glance only on Sept 30. On the Saturday night walk.', status: 'checked', again: 'On the plan: Sat night' },
  { name: 'Martin Luther King Jr. Memorial', wiki: 'Martin Luther King Jr. Memorial', addr: '', blurb: 'Cut Sept 30 (Tidal Basin). The last, optional stop on the Saturday night walk.', status: 'checked', again: 'On the plan: Sat night' },
  { name: 'Jefferson Memorial', wiki: 'Jefferson Memorial', addr: '', blurb: 'Cut Sept 30. Seen lit across the Tidal Basin from the MLK Memorial on Saturday night; walking to it adds 15 min each way.', status: 'checked' },
  { name: 'FDR Memorial', wiki: 'Franklin Delano Roosevelt Memorial', addr: '', blurb: 'Cut Sept 30 (Tidal Basin). Rooms and waterfalls, one for each term. Open 24 hours.', status: 'checked' },
  { name: 'U.S. Capitol (inside tour)', wiki: 'United States Capitol Visitor Center', addr: '', blurb: 'Cut Sept 30. On the plan Tuesday about 3:00 PM: free tours Mon-Sat, last tour 3:20, reserve on visitthecapitol.gov.', status: 'checked', again: 'On the plan: Tue' },
  { name: 'Washington Monument, the top', wiki: '', addr: [38.88935, -77.03470], blurb: 'Cut Sept 30. 9-5; tickets on recreation.gov 30 days ahead at 10 AM ($1), or free same-day tickets at the Monument Lodge about 8:45 AM. A swap for the Capitol tour on Tuesday.', status: 'checked' },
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

// Monday swaps: pins shown on the Monday tab.
export const MON_OPTIONS = [
  { city: 'Baltimore', name: "Edgar Allan Poe's grave", wiki: 'Westminster Hall and Burying Ground', addr: '', blurb: "Poe and his raven monument, 15 min walk west of the Basilica. Only instead of Fort McHenry; gate hours not confirmed.", status: 'confirm' },
  { city: 'Baltimore', name: 'B&O Railroad Museum', wiki: 'B&O Railroad Museum', addr: '', blurb: "Where American railroading began: the 1884 roundhouse full of engines. Dec 21 open 10 AM, closes early at 1:30 PM; holiday adult price $28, child $18. A 25 min walk west of the harbor. Instead of Fort McHenry if your son likes trains.", status: 'checked' },
  { city: 'Philadelphia', name: 'Benjamin Franklin Museum, Franklin Court', wiki: 'Franklin Court', addr: [39.95007, -75.14666], blurb: "Instead of the Revolution museum: Franklin's life and inventions, under the frame of his house. NPS, daily 9-5. A 5 min walk from the Liberty Bell.", status: 'checked' },
  { city: 'Philadelphia', name: 'Rocky Steps', wiki: 'Philadelphia Museum of Art', addr: '', blurb: "Run the 72 steps; the statue is at the bottom. A 20 min walk up the Parkway from City Hall, then 20 min on to 30th St Station: only if your son still has the legs after dinner.", status: '' },
  { city: 'Philadelphia', name: 'Eastern State Penitentiary', wiki: 'Eastern State Penitentiary', addr: '', blurb: "Ruined 1829 prison, Al Capone's cell. Mon 10-5, $21 online. A 25 min walk from 30th St: only instead of Old City, started by 2:30.", status: 'checked' },
  { city: 'Philadelphia', name: 'Mutter Museum', wiki: 'Mütter Museum', addr: '', blurb: "Medical oddities: skeletons, the soap lady, slides of Einstein's brain. Mon 10-5, last entry about 4. Strong stuff for some kids. A 15 min walk from 30th St: only instead of Old City.", status: 'checked' },
];
