/**
 * Public changelog for /changelog: what changed in the club directory, month
 * by month.
 *
 * Vercel builds from a shallow clone, so this cannot be derived from git at
 * build time. It is seeded by hand from
 *   git log --since=2026-06-01 --format='%h %ad %s' --date=short -- src/data/padel-courts.ts
 * and every entry must be backed by a commit (hash in `commit`). Write plain
 * English, no em dashes, and only claim what the commit shows.
 *
 * `clubs` holds CURRENT club names exactly as they appear in padel-courts.ts.
 * The page links a name to /courts/<slug> when that club still exists and
 * prints it as plain text when it does not (removed clubs, old names).
 *
 * `count` is how many clubs the change touched when that is more than the
 * clubs named (e.g. 116 map pins, with four named examples). The month
 * summary on the page adds these up as "changes", not distinct clubs: one
 * club can appear in several entries.
 *
 * Add new entries at the top. Keep one entry per date and type where you can.
 */

export type ChangeType = "added" | "updated" | "verified" | "removed";

export interface ChangelogEntry {
  /** YYYY-MM-DD, the commit date */
  date: string;
  type: ChangeType;
  /** One line, plain English */
  title: string;
  /** Optional second line with the specifics */
  note?: string;
  /** Current club names, linked when the club is still listed */
  clubs?: string[];
  /** Clubs touched, when more than the named ones */
  count?: number;
  /** Short git hash(es) backing the entry, for our records */
  commit: string;
}

export const changelog: ChangelogEntry[] = [
  // ---------------------------------------------------------------- December 2026
  {
    date: "2026-12-21",
    type: "added",
    title: "7 clubs added in five states and Puerto Rico",
    note: "Open now: Spark Padel Club in Lilburn with four courts, one padel court at South Beach Racquet Club on Hilton Head Island, and two at Four Seasons Resort Puerto Rico. Coming soon: Ultra Club Midtown in Miami with 10 outdoor courts, The Seattle Padel Club with five indoor courts, padel at Rush Racquet & Social Club in Austin, and Studio Arenna Fort Worth in North Richland Hills.",
    clubs: ["Spark Padel Club", "South Beach Racquet Club", "Four Seasons Resort Puerto Rico", "Ultra Club Midtown", "The Seattle Padel Club", "Rush Racquet & Social Club", "Studio Arenna Fort Worth"],
    commit: "PENDING",
  },
  {
    date: "2026-12-21",
    type: "updated",
    title: "4 clubs are now open",
    note: "Unico Club Weston, Ace Padel Denver, Icon Padel Club in Aventura and The Arena Club in Chattanooga moved from coming soon to open. The Arena Club is for members and is in a soft opening until January 2, 2027.",
    clubs: ["Unico Club Weston", "Ace Padel Denver", "Icon Padel Club", "The Arena Club"],
    commit: "PENDING",
  },
  {
    date: "2026-12-21",
    type: "updated",
    title: "New opening dates, prices and an address for 11 clubs",
    note: "EVO Padel published its Las Vegas address and a June 2027 opening. Casa de Padel HTX, Mouratoglou Tennis Center Noblesville, PDL Sports & Social Club, Boise Padel Club and Open Play changed their opening plans. Proximo Goose Island and PadelCo Wellington published court prices, and Ace Padel Coconut Grove now sells limited daytime hours to non-members. PADELHUB is due to become Padel Haus Boston in summer 2027. We found no current opening date for Padel Haus Dallas.",
    clubs: ["EVO Padel", "Casa de Padel HTX", "Mouratoglou Tennis Center Noblesville", "PDL Sports & Social Club", "Boise Padel Club", "Open Play Pickleball and Padel Club", "Proximo Padel Goose Island", "PadelCo Wellington", "Ace Padel Coconut Grove", "PADELHUB", "Padel Haus Dallas"],
    commit: "PENDING",
  },
  {
    date: "2026-12-21",
    type: "updated",
    title: "Padel World Play: booking link, hours and prices taken down",
    note: "The Kissimmee club's Playtomic page is gone and we could not confirm that it is taking bookings, so its page now says to call first.",
    clubs: ["Padel World Play"],
    commit: "PENDING",
  },
  {
    date: "2026-12-21",
    type: "removed",
    title: "M Padel Minneapolis removed",
    note: "Mouratoglou no longer lists the planned Golden Valley club, and the club's page is gone. We will list it again if the project returns.",
    clubs: ["M Padel Minneapolis"],
    commit: "PENDING",
  },
  {
    date: "2026-12-19",
    type: "updated",
    title: "Oakland Padel now opens in January 2027",
    note: "The club's website now targets January 2027 for opening, a month later than before.",
    clubs: ["Oakland Padel"],
    commit: "0667469",
  },
  {
    date: "2026-12-14",
    type: "added",
    title: "7 clubs added in seven states",
    note: "Open now: Long Point Social Club in Houston with four padel courts, one padel court each at Faraway Sag Harbor and Pickle Juice Ventnor Heights, and the members' court at Paradise Valley Country Club. Coming soon: Apex Padel Club in Fort Washington with six indoor courts in early 2027, Padel MKE's second Milwaukee club in the Menomonee Valley, planned for January, and a five-court outdoor club Padel Up has applied to build in Costa Mesa.",
    clubs: ["Long Point Social Club", "Faraway Sag Harbor", "Pickle Juice Ventnor Heights", "Paradise Valley Country Club", "Apex Padel Club", "Padel MKE Menomonee Valley", "Padel Up Costa Mesa"],
    commit: "d1558b0",
  },
  {
    date: "2026-12-14",
    type: "updated",
    title: "10by20 Padel Wellington is now PadelCo Wellington",
    note: "The seven-court club at the Wellington Tennis Center now goes by PadelCo Wellington, with a new website, hours and resident discount. It is still coming soon, and its old page redirects to the new one.",
    clubs: ["PadelCo Wellington"],
    commit: "d1558b0",
  },
  {
    date: "2026-12-10",
    type: "updated",
    title: "Padel Social Bethesda: new hours and clinic price",
    note: "The owner sent corrected hours (7am to 10:30pm on weekdays, 8am to 10:30pm on weekends) and the clinic price ($55 per hour).",
    clubs: ["Padel Social Bethesda"],
    commit: "91f8ddf",
  },
  {
    date: "2026-12-07",
    type: "added",
    title: "3 coming-soon clubs added in Connecticut, Florida and Texas",
    note: "Milford approved Open Gate Padel Club on Old Gate Lane, with four indoor and two outdoor courts and a spring 2027 target. Luxo Padel Club in Pompano Beach lists four indoor courts on Playtomic with no opening date. Austin Country Club has a city permit for a members' padel court area, under construction since September.",
    clubs: ["Open Gate Padel Club", "Luxo Padel Club", "Austin Country Club"],
    commit: "323dd9c",
  },
  {
    date: "2026-12-07",
    type: "updated",
    title: "Elite Padel Orlando, Ace Padel Coconut Grove and New Orleans Padel Club now open, 4 more clubs updated",
    note: "Elite Padel Orlando and New Orleans Padel Club have public court times on Playtomic, and Ace Padel Coconut Grove has opened for members. New Orleans Padel Club's address is now 421 1st St, as its site says. Icon Padel Club takes public bookings from December 10 and is now listed with its 18847 NE 29th Ave address and covered outdoor courts. Proximo Padel Goose Island opens December 14, The Club at Marlboro now says padel arrives in early 2027, and TT4 Padel Center links to Playtomic because its website went offline.",
    clubs: ["Elite Padel Orlando", "Ace Padel Coconut Grove", "New Orleans Padel Club", "Icon Padel Club", "Proximo Padel Goose Island", "The Club at Marlboro", "TT4 Padel Center"],
    commit: "323dd9c",
  },
  // ---------------------------------------------------------------- November 2026
  {
    date: "2026-11-30",
    type: "added",
    title: "18 clubs added in nine states and Puerto Rico",
    note: "Open now: Prive Padel Miami in Coral Gables, OKC Tennis Center in Oklahoma City, Trosky Sports Club near Austin and Smash Labs Racquet Club in Guaynabo, plus the members' courts at Windsor in Vero Beach and Germantown Cricket Club in Philadelphia. Ox Ridge Padel in Darien and the Westerly town courts are closed for the winter. Ten are coming soon, with Elite Padel Orlando giving December 5 as its opening night.",
    clubs: ["Prive Padel Miami", "OKC Tennis Center", "Trosky Sports Club", "Smash Labs Racquet Club", "Windsor", "Germantown Cricket Club", "Ox Ridge Padel", "Westerly Municipal Padel Courts", "Elite Padel Orlando", "Knickerbocker Country Club", "Smash Point Club Orlando", "Smash Point Club Fort Myers", "Unico Club Weston", "The Pickleball Grove", "TEMPO Heights", "Charleston Racquet Club", "Social District Houston", "PATL Kirkland"],
    commit: "e6f1448",
  },
  {
    date: "2026-11-30",
    type: "updated",
    title: "Padel N9NE San Marcos and Quail Creek now open, 18 more clubs updated",
    note: "Padel N9NE San Marcos gave November 30 as its opening day and its courts are bookable online. Quail Creek Country Club opened its three courts to members on November 5. Padel Connect CT now has its Bristol address and eight planned courts, NewGen Racquet Club no longer shows a court count the club has not published, and Padel in Orlando is now listed as outdoor. Let's Go Pickleball & Padel, BullDog, SVB and Mouratoglou San Antonio got corrected map pins. The rest are new dates, hours, phone numbers or booking links.",
    clubs: ["Padel N9NE San Marcos", "Quail Creek Country Club", "Padel Connect CT", "NewGen Racquet Club", "Padel in Orlando", "Let's Go Pickleball & Padel", "BullDog Padel Club", "SVB Tennis & Wellness Center", "Mouratoglou Tennis Center San Antonio", "Ace Padel Denver", "The Club at Marlboro", "Three Rackets", "Oakland Padel", "Cali Padel Club", "PDL Sports & Social Club", "Icon Padel Club", "Los Angeles Padel Club", "EVO Padel", "Open Play Pickleball and Padel Club", "Bath & Racquet House"],
    commit: "e6f1448",
  },
  {
    date: "2026-11-23",
    type: "added",
    title: "3 clubs added in Florida and Minnesota",
    note: "Boca Paddle by CityPickle opened in Boca Raton in November with six padel courts, two indoor and four covered, and day passes for non-members. Quail Creek Country Club in Naples has finished three glass-walled courts for members and is listed as coming soon until play starts. M Padel Minneapolis lists seven indoor courts on Douglas Drive in Golden Valley, with no opening date yet.",
    clubs: ["Boca Paddle by CityPickle", "Quail Creek Country Club", "M Padel Minneapolis"],
    commit: "2798e4e",
  },
  {
    date: "2026-11-23",
    type: "updated",
    title: "Cincinnati Sports Club now open, 8 more clubs updated",
    note: "Cincinnati Sports Club's two covered padel courts are open for members. Both RGV Padel clubs now link to their Playtomic pages because rgvpadelclub.com lapsed. Icon Padel Club and Casa de Padel HTX got corrected map pins, and Casa de Padel now shows two indoor and one outdoor court. Ace Padel Denver now says November 2026, East Potomac Racquet Sports lists two glass courts, The Club at Marlboro has its phone and booking page, and Padel N9NE San Marcos opens on November 30.",
    clubs: ["Cincinnati Sports Club", "RGV Padel Club", "RGV Padel & Pickleball Club", "Icon Padel Club", "Casa de Padel HTX", "Ace Padel Denver", "East Potomac Racquet Sports", "The Club at Marlboro", "Padel N9NE San Marcos"],
    commit: "2798e4e",
  },
  {
    date: "2026-11-16",
    type: "added",
    title: "Quail Valley Racquets Complex in Vero Beach added as coming soon",
    note: "The private Vero Beach club is building five padel courts for members at Indian River Boulevard and 41st Street. Its construction update shows the court surfaces in place and lists racquets for 2027. No street address is published yet, so it is listed at city level.",
    clubs: ["Quail Valley Racquets Complex"],
    commit: "a370777",
  },
  {
    date: "2026-11-16",
    type: "removed",
    title: "Padel Spot in Round Rock removed",
    note: "Its website now points to an investor page for a planned two-court club that is still raising money, with no address, permit or opening date. We will list it again if it gets a site.",
    clubs: ["Padel Spot"],
    commit: "a370777",
  },
  {
    date: "2026-11-16",
    type: "updated",
    title: "6 clubs updated after this week's checks",
    note: "Padel Country Club Katy and Padel Country Club Memorial now link to their booking pages because padelcountryclub.net went offline; Katy also gets CatchCorner prices, its court split and a corrected map pin. Oakland Padel now lists three courts, as its site says. New Orleans Padel Club's end-of-October date has passed with no new one, Casa de Padel HTX now says fall 2026, and ACE Padel Coconut Grove says November 2026.",
    clubs: ["Padel Country Club Katy", "Padel Country Club Memorial", "Oakland Padel", "New Orleans Padel Club", "Casa de Padel HTX", "Ace Padel Coconut Grove"],
    commit: "a370777",
  },
  {
    date: "2026-11-10",
    type: "updated",
    title: "Moorestown Padel Club details updated by the club",
    note: "The club sent new hours, pricing, amenities and description through its owner account. We checked the change before publishing it.",
    clubs: ["Moorestown Padel Club"],
    commit: "fb9fbc9",
  },
  {
    date: "2026-11-09",
    type: "added",
    title: "6 coming-soon clubs added in Georgia, Virginia, Ohio, Illinois and Montana",
    note: "Proximo Padel is opening a second Chicago club on Division Street in December 2026 and has a third planned in Northbrook. Cincinnati Sports Club lists two covered outdoor courts for members from early November. Epic Padel bought the Midlothian Tennis Club and plans four padel courts by early 2027. PCGA in West Midtown Atlanta lists four padel courts. Bozeman Classic Pickleball Club plans one indoor court for June 2027 at a site it has not announced, so it is listed at city level and is Montana's first listing.",
    clubs: ["Proximo Padel Goose Island", "Proximo Padel Northbrook", "Cincinnati Sports Club", "Epic Athletic Club Midlothian", "Pickleball Club of Georgia", "Bozeman Classic Pickleball Club"],
    commit: "6a7523f",
  },
  {
    date: "2026-11-09",
    type: "updated",
    title: "Ace Padel Coconut Grove marked members only, Padel N9NE San Marcos opening date",
    note: "Ace Padel's Playtomic page says the Coconut Grove club is for members only. Padel N9NE now says its San Marcos club is slated to open in late November 2026.",
    clubs: ["Ace Padel Coconut Grove", "Padel N9NE San Marcos"],
    commit: "6a7523f",
  },
  {
    date: "2026-11-05",
    type: "added",
    title: "Moorestown Padel Club added, at the owner's request",
    note: "Three indoor courts at 605 Glen Ave in Moorestown, New Jersey, with open plays, clinics, coaching and kids camps. Lesson prices are from the club's website; it does not publish court rental prices or hours yet.",
    clubs: ["Moorestown Padel Club"],
    commit: "28311e3",
  },
  {
    date: "2026-11-02",
    type: "added",
    title: "2 coming-soon clubs added in Texas and South Carolina",
    note: "Horseshoe Bay Resort has broken ground on four padel courts next to its tennis center, with summer 2027 as the target. PATL is building a six-court indoor club in Mount Pleasant and has not published the street address yet, so it is listed at city level.",
    clubs: ["Horseshoe Bay Resort", "PATL Charleston"],
    commit: "6e5ba88",
  },
  {
    date: "2026-11-02",
    type: "updated",
    title: "Rax New Jersey marked temporarily closed",
    note: "Google Maps lists the club at 17 Van Vooren Dr as temporarily closed and its booking site no longer loads. We will update the listing if it reopens.",
    clubs: ["Rax New Jersey"],
    commit: "6e5ba88",
  },
  {
    date: "2026-11-01",
    type: "removed",
    title: "Duplicate Brisas listing removed, Brisas East Hampton closed for the off-season",
    note: "Brisas runs one East Hampton club, at 174 Daniels Hole Rd, from May through September. A second listing at 66 Newtown Ln carried hours the club never published, so it was removed and now redirects to Brisas East Hampton, which is marked temporarily closed until next season.",
    clubs: ["Brisas East Hampton"],
    commit: "650bd55",
  },
  // ---------------------------------------------------------------- November 2026
  {
    date: "2026-11-01",
    type: "verified",
    title: "Programs, facilities and booking links checked against each club's own site",
    note: "We read every club's website and booking page and recorded only what the club states: open play, lessons, kids programs, leagues, racket rental, lights, parking, wheelchair access, locker rooms and pro shops, with the source and date for each. 168 clubs now have a direct booking link and 17 coming-soon clubs show their announced opening date. The old lessons and rental flags were removed because they were not checked.",
    count: 279,
    commit: "f8e56a5",
  },
  // ---------------------------------------------------------------- October 2026
  {
    date: "2026-10-31",
    type: "added",
    title: "25 clubs added: 22 open and 3 coming soon",
    note: "The open clubs are in 11 states and Puerto Rico. Public clubs include Conquer Padel Club Lehi (7 courts), TT4 Padel Center in Brownsville (7), Padel Point El Paso (6), and Cross Court Hawthorne and The Bay in North Bay Village (4 each). Private and resort clubs include Kith Ivy, the West Side Tennis Club, The Breakers Palm Beach and Edgewood Country Club, our first West Virginia listing. Bay Padel - Marina del Rey, Padel N9NE San Marcos and New Orleans Padel Club are coming soon. Each address and court count comes from the club's own site or booking page.",
    clubs: ["Conquer Padel Club Lehi", "TT4 Padel Center", "Padel Point El Paso", "Cross Court Hawthorne", "The Bay (AFA International Center)", "VIVA Padel Philadelphia", "4PADEL College Station", "Phantom Padel", "Vitesse Padel", "The Grounds Padel & Wellness Center", "Weston Racquet Club", "Nantucket Racquet Sports Association", "Pine Valley Pickleball", "Lake Norman Racquet & Social Club", "Westhampton Beach Tennis & Sport", "The Tennis & Pickleball Club at Newport Beach", "Kith Ivy", "West Side Tennis Club", "The Breakers Palm Beach", "John Newcombe Country Club", "Park Lakes Tennis & Paddle Club", "Edgewood Country Club", "Bay Padel - Marina del Rey", "Padel N9NE San Marcos", "New Orleans Padel Club"],
    commit: "7644ef2",
  },
  {
    date: "2026-10-31",
    type: "updated",
    title: "Diablo Padel logo and rendering added",
    note: "The club sent its logo and a rendering of the planned Oakland space. The main image is that rendering, not a photo, since the club has not opened yet.",
    clubs: ["Diablo Padel"],
    commit: "849d6ed",
  },
  {
    date: "2026-10-30",
    type: "added",
    title: "Diablo Padel added as coming soon in Oakland",
    note: "The club sent us its details: six indoor courts, opening in 2027. It has not announced a street address yet, so the map pin sits at the Oakland city center for now.",
    clubs: ["Diablo Padel"],
    commit: "b46b6dd",
  },
  {
    date: "2026-10-27",
    type: "updated",
    title: "Oakland Padel details updated by the club",
    note: "The club sent new amenities and description through its owner account. We checked the change before publishing it.",
    clubs: ["Oakland Padel"],
    commit: "9290bd2",
  },
  {
    date: "2026-10-26",
    type: "updated",
    title: "Three Rackets details updated by the club",
    note: "The club sent new private contact details through its owner account. We checked the change before publishing it.",
    clubs: ["Three Rackets"],
    commit: "97a732f",
  },
  {
    date: "2026-10-26",
    type: "updated",
    title: "The Point Racket & Social Club details updated by the club",
    note: "The club sent new booking link and amenities through its owner account. We checked the change before publishing it.",
    clubs: ["The Point Racket & Social Club"],
    commit: "fb82c93",
  },
  {
    date: "2026-10-26",
    type: "added",
    title: "PDL Sports & Social Club added as coming soon",
    note: "A San Antonio club under construction at 13735 I-10 with 10 padel courts and 6 pickleball courts, per the club's site and a state construction filing. It says it opens in 2026.",
    clubs: ["PDL Sports & Social Club"],
    commit: "3ec8798",
  },
  {
    date: "2026-10-26",
    type: "updated",
    title: "Cincinnati Padel Club and Three Rackets are open, and four listings corrected",
    note: "Club Padel Newtown now plays as Cincinnati Padel Club, with 4 outdoor courts open at Wags Park through November. Three Rackets in Broomfield is in its soft opening with public padel bookings. The ONE Padel Club hours and prices, Oakland Padel's opening date and prices, the Legacy Padel website and Padel Country Club Katy's dead website and Instagram links were updated.",
    clubs: ["Cincinnati Padel Club", "Three Rackets", "The ONE Padel Club", "Oakland Padel", "Legacy Padel & Pickleball", "Padel Country Club Katy"],
    commit: "3ec8798",
  },
  {
    date: "2026-10-21",
    type: "updated",
    title: "Map pins fixed for two New Jersey clubs",
    note: "The Club at Marlboro's pin was about 2 km from its Texas Road address, and The Club at Monroe's pin sat at the township center instead of Farrington Boulevard.",
    clubs: ["The Club at Marlboro", "The Club at Monroe"],
    commit: "38477d8",
  },
  {
    date: "2026-10-21",
    type: "updated",
    title: "The Club at Marlboro confirmed its hours and opening date",
    note: "The club told us its padel courts open for play on November 2, with a grand opening planned for December or January. Hours are 7am to 11pm on weekdays and 8am to 8pm on weekends.",
    clubs: ["The Club at Marlboro"],
    commit: "5e51f3b",
  },
  {
    date: "2026-10-19",
    type: "added",
    title: "Five clubs added as coming soon",
    note: "Capital City Padel Club in Washington, DC (3 outdoor courts, spring 2027), M Padel Malden (6 indoor) and M Padel Cincinnati (8 indoor), Mouratoglou Tennis Center San Antonio (12 padel courts) and Open Play Pickleball and Padel Club in Hopkinton (8 courts, members). Each address and court count comes from the club or operator's own site.",
    clubs: ["Capital City Padel Club", "M Padel Malden", "M Padel Cincinnati", "Mouratoglou Tennis Center San Antonio", "Open Play Pickleball and Padel Club"],
    commit: "ad34ee7",
  },
  {
    date: "2026-10-19",
    type: "updated",
    title: "Padel Society is open, and six listings corrected",
    note: "Padel Society in Southeast Austin now takes public bookings on Playtomic with 6 indoor courts. Racket Social Club in Alpharetta now goes by Racket Social Club at Windward Lake. 10by20 Padel Wellington published its address. Padel Life & Soccer hours, the Legacy Padel booking link and map pin, and The ONE Padel Club and Padel Foundry websites were updated.",
    clubs: ["Padel Society", "Racket Social Club at Windward Lake", "PadelCo Wellington", "Padel Life & Soccer", "Legacy Padel & Pickleball", "The ONE Padel Club", "Padel Foundry"],
    commit: "ad34ee7",
  },
  {
    date: "2026-10-15",
    type: "added",
    title: "EVO Padel added as coming soon in Las Vegas",
    note: "Submitted by the club: an indoor club planned around 8 courts, coming late 2026. Its address is not announced yet, so the map shows Las Vegas until it is.",
    clubs: ["EVO Padel"],
    commit: "eb0d4c7",
  },
  {
    date: "2026-10-15",
    type: "updated",
    title: "Jam Padel closed for the off-season",
    note: "The Bellevue club runs outdoors from June through September, so it is marked temporarily closed until it announces next season.",
    clubs: ["Jam Padel"],
    commit: "8092bbb",
  },
  {
    date: "2026-10-15",
    type: "verified",
    title: "Wakit Rakit Spring hours confirmed by the club",
    note: "The club's operations lead confirmed it is open 8 AM to 10 PM every day, Central time, which matches its Google listing.",
    clubs: ["Wakit Rakit Spring"],
    commit: "34fb210",
  },
  {
    date: "2026-10-13",
    type: "verified",
    title: "Private clubs checked: who can actually play",
    note:
      "We checked every club listed as members only against its own website and booking page. Six turned out to sell court time to the public (Replay Club, The Heights in Mendota Heights, Reserve Padel Solé Mia, Epic Padel Charlotte, Giammalva Padel Club and Columbus Padel Club). Others now say who can play: members only, members and their guests, residents only, or members and hotel guests. Court counts, phone numbers, addresses and prices were corrected where the clubs publish them.",
    count: 55,
    commit: "d81f206",
  },
  {
    date: "2026-10-13",
    type: "removed",
    title: "Two listings removed after the private club check",
    note:
      "Rancho Viejo Resort & Country Club lists tennis and pickleball but no padel, and we found no evidence of a padel court at the Society Las Olas apartment tower in Fort Lauderdale.",
    clubs: ["Rancho Viejo Resort & Country Club", "Society Las Olas Padel"],
    commit: "d81f206",
  },
  {
    date: "2026-10-13",
    type: "added",
    title: "Pop's Padel added on Long Island, plus four clubs coming soon",
    note:
      "Pop's Padel in Freeport, NY opened on October 1 with four doubles courts and a singles court. Coming soon: Oakland Padel (two outdoor courts, soft opening November 1, listed by its owner), Boise Padel Club in Meridian, ID (four indoor courts, January 2027), Mouratoglou Tennis Center Noblesville in Indiana (six indoor padel courts) and Swing Racquet + Paddle in Raleigh (16 padel courts, 2028).",
    clubs: ["Pop's Padel", "Oakland Padel", "Boise Padel Club", "Mouratoglou Tennis Center Noblesville", "Swing Racquet + Paddle"],
    commit: "8d87d34",
  },
  {
    date: "2026-10-13",
    type: "updated",
    title: "Eight clubs that were coming soon are now open",
    note:
      "Padel Highway in Tucker, GA, The Padel Collective in Austin, DUS Padel in West Palm Beach, OH! Padel in Malvern, PA, Roslyn Padel on Long Island, Epic Padel Milwaukee, Ballers Boston Seaport and Newport Padel in Middletown, RI (renamed from Newport Pickleball Club) now show as open, with hours and court counts from their own sites and booking pages. We also corrected addresses for Conquer Padel Jacksonville (now Baycenter Road in Jacksonville), Cascadia Padel, Traditions Club and Arenna Denver Padel, court counts for Ace Padel Denver (seven) and DUS Padel (six), Glassbox Padel Club's hours, and dead websites or phone numbers for RxPADEL, Icon Padel Club and Roslyn Padel.",
    clubs: ["Padel Highway", "The Padel Collective", "DUS Padel", "OH! Padel", "Roslyn Padel", "Epic Padel Milwaukee", "Ballers Boston Seaport", "Newport Padel"],
    count: 20,
    commit: "8d87d34",
  },
  {
    date: "2026-10-13",
    type: "added",
    title: "Eight open clubs added, including Iowa's first",
    note:
      "PUDL Padel in Des Moines (Iowa's first padel club), Padel 9 in El Paso (nine courts), Arena SSC Wynwood in Miami, Arenna Denver Padel, Maywood Racquets Club in New Jersey and The Point Racket & Social Club on Johns Island, SC, plus two members-only clubs: Fort Wayne Country Club and the NC State University Club. Each was checked against the club's own site, booking page or posts.",
    clubs: ["PUDL Padel", "Padel 9", "Arena SSC Wynwood", "Arenna Denver Padel", "Maywood Racquets Club", "The Point Racket & Social Club", "Fort Wayne Country Club", "NC State University Club"],
    commit: "3027728",
  },
  {
    date: "2026-10-13",
    type: "added",
    title: "Three clubs added as coming soon",
    note:
      "The Arena Club in Chattanooga (two indoor courts, fall 2026), Three Rackets in Broomfield, CO (five indoor courts, opening moved to November) and ACE Padel Coconut Grove in Miami (five outdoor courts, four under a canopy).",
    clubs: ["The Arena Club", "Three Rackets", "Ace Padel Coconut Grove"],
    commit: "3027728",
  },
  {
    date: "2026-10-09",
    type: "removed",
    title: "14 listings removed that are not padel",
    note:
      "A sport check found that several private clubs were listed because booking apps file their platform tennis (\"paddle\") courts under padel. Platform tennis is a different game, played on a small raised deck. Removed: The Glendale Lyceum, Maketewah Country Club, Swim and Racquet Club, Orienta Beach Club, L'Hirondelle Club of Ruxton, Englewood Field Club, Brookline Platform Tennis Club and Briarwood Country Club (platform tennis), Venice Beach Paddle Tennis Courts (beach paddle tennis), Forest Lakes, Mid-Coast Recreation Center and H-F Racquet & Fitness (no padel courts), and two Kotofit badminton halls in Jersey City. Tuxedo Paddle Courts is now listed as The Tuxedo Club with its two padel courts.",
    clubs: ["The Glendale Lyceum", "Maketewah Country Club", "Swim and Racquet Club", "Orienta Beach Club", "L'Hirondelle Club of Ruxton", "Englewood Field Club", "Brookline Platform Tennis Club Inc", "Briarwood Country Club", "Venice Beach Paddle Tennis Courts", "Forest Lakes Swim & Tennis Club", "Mid-Coast Recreation Center, Inc.", "H-F Racquet & Fitness Club", "Kotofit Brunswick St", "Kotofit 3rd St Badminton", "The Tuxedo Club"],
    count: 15,
    commit: "3b20c2f",
  },
  {
    date: "2026-10-09",
    type: "updated",
    title: "Opening hours added for 25 clubs",
    note:
      "Hours now come from each club's website, Google Business profile or Playtomic profile, checked on October 9, so the new Can I play tonight? section can show whether they are open. Clubs whose hours are not published stay listed as hours not published.",
    count: 25,
    commit: "a49a9d2",
  },
  {
    date: "2026-10-09",
    type: "removed",
    title: "Two listings removed after a status check",
    note:
      "6 Love Sports in Miami Beach runs leagues and is not a venue, and we found no evidence that Padel Country Club in Miami exists outside our own listing. Casa de Padel HTX moved back to coming soon (its site says opening fall 2026), and Taktika Padel Stockton is marked temporarily closed after it dropped off the chain's website and booking page.",
    clubs: ["6 Love Sports", "Padel Country Club", "Casa de Padel HTX", "Taktika Padel - Stockton"],
    commit: "a49a9d2",
  },
  {
    date: "2026-10-08",
    type: "updated",
    title: "Court prices checked on live booking pages in Miami, Houston, Austin and Dallas",
    note:
      "Non-member court prices for 29 clubs now come from the clubs' live Playtomic and booking pages, checked on October 8. Several old figures were wrong: i95 Padel Club is about $109 an hour, not $65, and Urban Padel and Platinum Padel had outdated ranges. Rates for members-only clubs and figures we could not source were removed. New York clubs keep prices behind a login, so none are shown there yet.",
    count: 32,
    commit: "3a4cf00",
  },
  {
    date: "2026-10-08",
    type: "removed",
    title: "Padel& Greenpoint closed",
    note:
      "The Brooklyn club closed on May 31, 2026 after its building was sold, as reported by Greenpointers and stated on the club's own site. The listing was removed and the New York and Brooklyn guides were updated.",
    clubs: ["Padel& Greenpoint"],
    commit: "65cf382, 5c2edbc",
  },
  {
    date: "2026-10-08",
    type: "removed",
    title: "Six listings removed after a status check",
    note:
      "Pepper Padel (no activity since 2023), Naoa (permanently closed), Dixson (now pickleball only), Punto Azul (never opened), and Padel Protech and Golden Padel (no evidence of an operating club). Each was checked against the club's own Instagram, booking pages, Google Maps and public records.",
    clubs: ["Pepper Padel", "Naoa", "Dixson Padel and Pickleball Club", "Punto Azul Padel Club", "Padel Protech", "Golden Padel"],
    commit: "99ffbf0",
  },
  {
    date: "2026-10-08",
    type: "updated",
    title: "Three clubs marked temporarily closed, one renamed",
    note:
      "Camelback Padel Club, Vamos Racquets and Club Padel Newtown have gone quiet online and their sites are down, so they are marked temporarily closed until we confirm. Cascades Tennis in Aspen is now Aspen Meadows Racquet Club. Pulse Padel Hub, Rad Padel, Platinum Padel and Padel World Play now link to their working booking pages.",
    clubs: ["Camelback Padel Club", "Vamos Racquets", "Club Padel Newtown", "Aspen Meadows Racquet Club", "Pulse Padel Hub", "Rad Padel", "Platinum Padel Club", "Padel World Play"],
    commit: "99ffbf0",
  },
  {
    date: "2026-10-08",
    type: "verified",
    title: "The Gables Padel is open: 8 outdoor courts",
    note:
      "Checked against the club's website and its Playtomic booking page. Status moved from coming soon to open. The listing now shows 8 outdoor courts (it said indoor), the correct phone number, hours of 7am to midnight daily and court prices, which were not listed before. The map pin moved from downtown Miami to the club's address on NW 42nd Avenue.",
    clubs: ["The Gables Padel"],
    commit: "fef7cf9",
  },
  {
    date: "2026-10-08",
    type: "updated",
    title: "116 map pins corrected to street addresses",
    note:
      "Every pin that sat 1.5 km or more from the club's street address was moved, using the US Census geocoder. The worst ones: Padel Haus Nashville (pin was in Florida), Padel Ranch in El Paso (pin was near Denver), Banner House in Dallas (374 km off) and RGV Padel Club in McAllen (71 km off).",
    clubs: ["Padel Haus Nashville", "Padel Ranch", "Banner House at T Bar M", "RGV Padel Club"],
    count: 116,
    commit: "0ef11db",
  },
  {
    date: "2026-10-08",
    type: "updated",
    title: "Club photos are now hosted by us",
    note:
      "106 club photos that loaded from other websites were moved to our own server as fast WebP files. Five photo links that no longer worked were dropped. Three of the moved photos were later removed because they showed another club's logo. Clubs without a photo now show a drawn court with their court count.",
    count: 106,
    commit: "a6f01d8, 1fdfb50",
  },
  {
    date: "2026-10-08",
    type: "updated",
    title: "Website links fixed for two clubs",
    note:
      "Padeland now links to padelandaz.com (padeland.com is an unrelated parked page), and the Padel Haus Williamsburg link no longer leads to a missing page.",
    clubs: ["Padeland", "Padel Haus - Williamsburg"],
    commit: "91f6e02, 9af839b, 6597e6c",
  },
  {
    date: "2026-10-08",
    type: "updated",
    title: "Dead and hijacked website links removed from 17 club pages",
    note:
      "The links led to sites that no longer exist, parked domain pages or, for two clubs, gambling sites. Eleven more website fields were cleaned up: seven held two web addresses, one held a note, and three deep links now point to the club's home page.",
    count: 28,
    commit: "cfd8e10",
  },
  {
    date: "2026-10-08",
    type: "updated",
    title: "Clubs with unknown hours no longer show default hours",
    note:
      "When a club's hours were missing or could not be read, its page showed 7:00 to 22:00 by default. Those pages now say the club has not published its hours yet.",
    commit: "cfd8e10",
  },
  {
    date: "2026-10-08",
    type: "removed",
    title: "Duplicate King of Padel listing removed",
    note:
      "A listing named The King of Padel had the same address, 314 Nolan St in San Antonio, as The King of Padel - San Antonio. The duplicate was removed and its old page now redirects to the remaining listing.",
    clubs: ["The King of Padel - San Antonio"],
    commit: "e437a71",
  },
  {
    date: "2026-10-07",
    type: "added",
    title: "Two clubs added as coming soon",
    note:
      "The Club at Marlboro in Morganville, NJ, and Society Park Orlando. Society Park's opening date is not confirmed, and its address on International Drive comes from press reports, not from the club.",
    clubs: ["The Club at Marlboro", "Society Park Orlando"],
    commit: "8e5fc72, f69e7cc",
  },
  {
    date: "2026-10-02",
    type: "added",
    title: "Emerald Padel Club in Seattle added as coming soon",
    note: "Submitted by the club. Opening planned for June 2027.",
    clubs: ["Emerald Padel Club"],
    commit: "8d2fecb",
  },

  // -------------------------------------------------------------- September 2026
  {
    date: "2026-09-29",
    type: "verified",
    title: "Court counts confirmed for three clubs",
    note: "Padeland has 5 courts, Charlotte Padel Club Matthews has 6 and Padel39 North Austin has 6.",
    clubs: ["Padeland", "Charlotte Padel Club - Matthews", "Padel39 North Austin"],
    commit: "183f464, d3a0be3",
  },
  {
    date: "2026-09-29",
    type: "added",
    title: "Eight open clubs added after our city audits",
    note:
      "Found while re-checking Austin, Houston, the Bay Area and Phoenix club by club, plus the new Padel Haus in Denver (5 indoor courts).",
    clubs: [
      "Legacy Padel & Pickleball",
      "Racket Social Club - Katy",
      "SWIP Sportika Woodlands Indoor Padel",
      "Casa de Padel HTX",
      "TERRA Padel",
      "Bay Padel - San Jose",
      "Padeland",
      "Padel Haus Denver",
    ],
    commit: "f557121, d3a0be3, 4265884",
  },
  {
    date: "2026-09-29",
    type: "added",
    title: "Ten announced clubs added as coming soon",
    note: "Clubs that have announced a location but are not open yet, from Austin and Dallas to Washington DC and Tampa Bay.",
    clubs: [
      "Slice Padel Co. Downtown Austin",
      "Padel Spot",
      "Cali Padel Club",
      "Padel Square Dallas",
      "Padel Haus Dallas",
      "East Potomac Racquet Sports",
      "Epic Padel Tysons",
      "Bath & Racquet House",
      "Conquer Padel Club Tampa",
      "Bath + Racquet Club",
    ],
    commit: "f557121, 0411b06, d3a0be3, 4265884",
  },
  {
    date: "2026-09-29",
    type: "updated",
    title: "Status changes: four clubs now open, one temporarily closed",
    note:
      "Now open: Mesa Padel Club, Padel39 East Austin (12 courts), Lobb's Padel and Padel Haus Greenpoint. Austin Padel Center moved from its pop-up to its permanent 9-court club. Rock Creek Tennis Center in Washington DC is marked temporarily closed.",
    clubs: [
      "Mesa Padel Club",
      "Padel39 East Austin",
      "Lobb's Padel",
      "Padel Haus Greenpoint",
      "Austin Padel Center",
      "Rock Creek Tennis Center",
    ],
    commit: "f557121, d3a0be3, 4265884",
  },
  {
    date: "2026-09-29",
    type: "updated",
    title: "Addresses, court counts and details corrected",
    note:
      "Padel Haus Williamsburg is at 307 Kent Ave with 7 courts (4 indoor, 3 rooftop). Banner House has 5 courts, Charlotte Padel Club South Charlotte has 3, TEMPO's courts are outdoor, and The Padel Collective's website and court count are fixed. Street addresses added for Preston Playhouse, St. Pete Athletic, SH19 and Anytime Padel, and PURE's location corrected.",
    clubs: [
      "Padel Haus - Williamsburg",
      "Banner House at T Bar M",
      "Charlotte Padel Club - South Charlotte",
      "TEMPO Padel & Pickleball Club",
      "The Padel Collective",
      "PURE Pickleball & Padel",
      "Preston Playhouse",
      "St. Pete Athletic",
      "SH19",
      "Anytime Padel",
    ],
    commit: "4265884, 0411b06, d3a0be3, f557121",
  },
  {
    date: "2026-09-29",
    type: "updated",
    title: "Six clubs renamed",
    note:
      "Padel39 North Dallas (formerly Dallas Padel Club), WePadel (formerly Woodcourt Padel and Pickleball) and Epic Padel Charlotte (formerly Epic Padel Inc). Padel California Whittier, Padel Country Club Katy and Padel Square Dallas had been sharing a web address with another club of the same name; each now has its own page.",
    clubs: [
      "Padel39 North Dallas",
      "WePadel",
      "Epic Padel Charlotte",
      "Padel California - Whittier",
      "Padel Country Club Katy",
      "Padel Square Dallas",
    ],
    commit: "0411b06, f557121, d3a0be3, 97d438f",
  },
  {
    date: "2026-09-29",
    type: "removed",
    title: "Four listings removed",
    note:
      "Net Racquet Club in Dallas has closed, and the SMU tennis complex (Styslinger / Altec Tennis Complex) has no padel courts. PATL in Fort Lauderdale and Houston Padel Indoor were removed after our verification review.",
    clubs: ["Net Racquet Club", "Styslinger / Altec Tennis Complex", "PATL", "Houston Padel Indoor"],
    commit: "0411b06, 183f464",
  },
  {
    date: "2026-09-29",
    type: "removed",
    title: "Five duplicate listings merged",
    note:
      "These clubs were listed twice. Each now has a single page: the Zephyrhills venue (added that day as SVB Tennis & Wellness Center but already listed as Mouratoglou Academy Zephyrhills), Park Padel West Sacramento, Matt's Pickle and Padel, Charlotte Padel Club Matthews, and Woodlands Padel, which is the same club as Wakit Rakit Spring.",
    clubs: [
      "SVB Tennis & Wellness Center",
      "Park Padel - West Sacramento",
      "Matt's Pickle and Padel",
      "Charlotte Padel Club - Matthews",
      "Wakit Rakit Spring",
    ],
    commit: "a811a88, 97d438f, d3a0be3, f557121",
  },
  {
    date: "2026-09-28",
    type: "added",
    title: "Padel Connect CT in Bristol added as coming soon",
    note: "Submitted by the club through our listing form and checked against the club's website. Street address still to be announced.",
    clubs: ["Padel Connect CT"],
    commit: "b754271",
  },
  {
    date: "2026-09-13",
    type: "updated",
    title: "Wakit Rakit Space Coast description updated at the owner's request",
    clubs: ["Wakit Rakit Space Coast"],
    commit: "95d9038",
  },

  // ----------------------------------------------------------------- August 2026
  {
    date: "2026-08-29",
    type: "verified",
    title: "Miami court counts checked: no changes needed",
    note: "Confirmed against primary sources: Ultra Padel Club 29 courts, Padel X Miami 10, Wynwood Padel Club 8, i95 Padel Club 6, Canas Racket Padel 6.",
    clubs: ["Ultra Padel Club", "Padel X Miami", "Wynwood Padel Club", "i95 Padel Club Miami", "Canas Racket Padel"],
    commit: "e2a5467",
  },
  {
    date: "2026-08-29",
    type: "updated",
    title: "Court surface set to synthetic turf on 146 club pages",
    note:
      "Padel is normally played on synthetic turf, so we filled in that standard surface on 146 pages that had none. It was not confirmed club by club.",
    count: 146,
    commit: "e2a5467",
  },
  {
    date: "2026-08-28",
    type: "added",
    title: "Wakit Rakit Spring added",
    note: "A new 4-court, padel-only club in Spring, TX, submitted by the owner.",
    clubs: ["Wakit Rakit Spring"],
    commit: "a2e444b",
  },
  {
    date: "2026-08-28",
    type: "verified",
    title: "Wakit Rakit Space Coast confirmed by the owner",
    note:
      "Renamed from Wakit Rakit Titusville to match the club's branding, with phone, email and its own location website. Both Wakit Rakit clubs now show court surface, outdoor court counts, activity prices and real club photos from their own location pages.",
    clubs: ["Wakit Rakit Space Coast", "Wakit Rakit Spring"],
    commit: "a2e444b, 36502a9, a9f92b4",
  },
  {
    date: "2026-08-28",
    type: "updated",
    title: "Padel Social Bethesda has reopened",
    note: "Updated after the owner let us know.",
    clubs: ["Padel Social Bethesda"],
    commit: "32a0fed",
  },

  // ------------------------------------------------------------------- July 2026
  {
    date: "2026-07-16",
    type: "verified",
    title: "The Courts at Montauk Yacht Club: details from the club's fact sheet",
    note:
      "Season hours (8am to 8pm, June to October), phone, email and description corrected from the club's own fact sheet, plus club-approved photos. It is the first club with a photo gallery.",
    clubs: ["The Courts at Montauk Yacht Club"],
    commit: "3cee471, b74fd44, 61ab5a2",
  },
  {
    date: "2026-07-14",
    type: "verified",
    title: "Nicol Rackets: contact details and weekday hours confirmed by the owner",
    clubs: ["Nicol Rackets"],
    commit: "d3250a5",
  },
  {
    date: "2026-07-12",
    type: "updated",
    title: "Privé Padel is now The Courts at Montauk Yacht Club",
    note: "The venue rebranded. New website, phone and address, and the previous operator's prices were removed because they no longer apply.",
    clubs: ["The Courts at Montauk Yacht Club"],
    commit: "1af3d12",
  },
  {
    date: "2026-07-10",
    type: "updated",
    title: "49 club pages filled in with verified details",
    note:
      "Phone numbers, hours, court surface, Instagram, published prices and review themes, taken from each club's own site and real reviews. Where a detail could not be confirmed we left it blank. Among them: Boar's Head, Rancho Valencia, Wynwood Padel Club, Cube Padel in Chicago, Union Padel Club and PADEL PARK.",
    clubs: [
      "Boar's Head Sports Club",
      "Rancho Valencia",
      "Wynwood Padel Club",
      "Cube Padel - Chicago",
      "Union Padel Club",
      "PADEL PARK, INC.",
    ],
    count: 49,
    commit: "d2cb11b, 72890fc, 7ce0c0a, 1a586be, dc76d31",
  },
  {
    date: "2026-07-10",
    type: "updated",
    title: "The King of Padel moved to San Antonio, TX",
    note: "It had been listed in San Diego by mistake. Its San Diego location has closed, so only San Antonio is listed.",
    clubs: ["The King of Padel - San Antonio"],
    commit: "7ce0c0a, 0b1f341",
  },
  {
    date: "2026-07-10",
    type: "updated",
    title: "Two clubs moved back to coming soon",
    note: "Primary sources showed they had not opened yet.",
    clubs: ["Los Angeles Padel Club", "PadelCo Wellington"],
    commit: "1a586be",
  },
  {
    date: "2026-07-10",
    type: "removed",
    title: "Sandy Springs Racquet Center removed",
    note: "It has tennis and pickleball courts but no padel courts.",
    clubs: ["Sandy Springs Racquet Center"],
    commit: "0b1f341",
  },
  {
    date: "2026-07-06",
    type: "added",
    title: "A new club in Santa Fe, New Mexico, plus two clubs coming soon",
    note:
      "Forked Lightning Racquet Club in Santa Fe (3 outdoor courts, members only). Coming soon: Vamos Padel in Jacksonville and Padel Foundry in Virginia Beach (7 indoor courts).",
    clubs: ["Forked Lightning Racquet Club", "Vamos Padel", "Padel Foundry"],
    commit: "dd71b80, a32e70c",
  },
  {
    date: "2026-07-05",
    type: "added",
    title: "15 clubs added, including the first in Rhode Island and Washington",
    note:
      "Open: Laredo Padel Club, Padel Den USA, The Hive, Utah City Racquet Club, Wakit Rakit Titusville (now Space Coast) and the Padel X summer pop-up on Lincoln Road. Coming soon: Roslyn Padel, Ace Padel Denver, Newport Pickleball Club, NewGen Racquet Club and Conquer Padel Jacksonville. Also added after metro research: Jam Padel, Cascadia Padel, Epic Padel Milwaukee and Padel KC. Park Padel West Sacramento and Matt's Pickle and Padel were added the same day but were already listed; the duplicates were merged in September.",
    clubs: [
      "Laredo Padel Club",
      "Padel Den USA",
      "The Hive Padel Club",
      "Utah City Racquet Club",
      "Wakit Rakit Space Coast",
      "Padel X Summer Club (Lincoln Road)",
      "Roslyn Padel",
      "Ace Padel Denver",
      "Newport Padel",
      "NewGen Racquet Club",
      "Conquer Padel Jacksonville",
      "Jam Padel",
      "Cascadia Padel",
      "Epic Padel Milwaukee",
      "Padel KC",
    ],
    commit: "d6d9b74, 88dae23",
  },
  {
    date: "2026-07-05",
    type: "updated",
    title: "47 map pins moved off the center of the country",
    note: "Clubs whose address had failed to look up were sitting at the geographic center of the US. Each now sits in its own city.",
    count: 47,
    commit: "88dae23",
  },
  {
    date: "2026-07-05",
    type: "verified",
    title: "Three listings re-checked",
    note:
      "DUS Padel has 5 courts, not 6 (per its own site). Punto Azul Padel Club is back to coming soon: no working website or booking yet. Santa Monica Pickleball & Padel is correct as listed; its padel opening in March 2026 was confirmed by local press.",
    clubs: ["DUS Padel", "Punto Azul Padel Club", "Santa Monica Pickleball & Padel"],
    commit: "d6d9b74",
  },
  {
    date: "2026-07-03",
    type: "verified",
    title: "Nicol Rackets updated from the owner's form",
    note: "Renamed from Nicol NJ, with 7 courts (4 indoor, 3 outdoor) and new amenities.",
    clubs: ["Nicol Rackets"],
    commit: "ae59a7f",
  },
];
