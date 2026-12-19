// =====================================================================
//  ELARIS – TRAVEL & HOLIDAYS · Powered by KAAVYA GROUPS
//  DATA FILE — edit prices, packages, text, phone numbers here.
//  Prices are in INR (plain numbers, no commas). Images are URLs.
// =====================================================================

const IMG = (id, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

// ---------- CONTACT ----------
const CONTACT = {
  whatsapp: "919384813395", // used for wa.me links (no + or spaces)
  whatsappDisplay: "+91 93848 13395",
  phones: "+91 (0) 80 4920 8800 / +971 4 390 1200",
  email: "vijayvikash0@gmail.com",
  address:
    "No. 39, Muniappan Street, Perambur, Chennai - 600011, Tamil Nadu, India",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=No.+39+Muniappan+Street+Perambur+Chennai+600011",
  liaison: "Dubai & Bengaluru",
  instagram: "https://instagram.com/kaavyagroups",
};

// ---------- CURRENCY ----------
const RATES = {
  INR: { symbol: "₹", rate: 1, locale: "en-IN" },
  USD: { symbol: "$", rate: 0.012, locale: "en-US" },
  AED: { symbol: "AED ", rate: 0.044, locale: "en-AE" },
  CHF: { symbol: "CHF ", rate: 0.0105, locale: "de-CH" },
};

// ---------- HERO SLIDES ----------
const HERO_SLIDES = [
  {
    kicker: "Maldives Overwater Sanctuaries",
    img: IMG("1514282401047-d79a71a590e8", 2000),
  },
  {
    kicker: "Swiss Alps Zermatt Chalets",
    img: IMG("1531366936337-7c912a4589a7", 2000),
  },
  {
    kicker: "Dubai Marina & Royal Dunes",
    img: IMG("1512453979798-5ea266f8880c", 2000),
  },
  {
    kicker: "Bespoke Island Pavilion Living",
    img: IMG("1573843981267-be1999ff37cd", 2000),
  },
];

const CLIMATE_TICKER = [
  ["Maldives", "30°C Sunny"],
  ["Dubai", "28°C Golden"],
  ["Zermatt", "-2°C Powder"],
  ["Bali", "29°C Lagoon"],
  ["Udaipur", "24°C Pleasant"],
];

const HIGHLIGHT = {
  title: "Bespoke Oceanfront Pavilions",
  sub: "Private hospitality tailored to every discerning whim",
  place: "Koh Samui, Thailand",
  weather: "29°C – 32°C · Sunny Tropical Breeze",
  bestTime: "November – April (Cool Dry Season)",
  img: IMG("1540202404-a2f29016b523"),
};

// ---------- ABOUT ----------
const ABOUT_FEATURES = [
  ["Platinum Hospitality", "Exclusively certified 5-star partners", "♛"],
  ["Dedicated Concierge", "Personal journey director 24/7", "☎"],
  ["Curated Privileges", "VIP yacht, chef & lounge access", "✦"],
  ["Trust & Security", "100% price guarantee & flexibility", "◇"],
];

// ---------- EXPERIENCES: DOMESTIC LUXURY ----------
const LUXE_DATA = [
  {
    title: "Munnar Cloud Tea Sanctuary & Western Ghats Mist",
    badge: "Kerala Highlands",
    city: "Munnar",
    state: "Kerala",
    duration: "5 Days / 4 Nights",
    price: 181650,
    unit: "/ traveler",
    img: IMG("1602216056096-3b40cc0c9944", 900),
    desc: "Private high-altitude stone villa nestled in rolling emerald tea terraces with personal planter butler and heated hydrotherapy pool.",
    access: "Kochi (COK) · 3h 15m scenic chauffeured drive",
    inclusions: [
      "Private stone & glass eco-villa buyout with cantilevered infinity pool",
      "Artisanal tea harvest & master blending session with chief tea sommelier",
      "Daily therapeutic Ayurvedic Abhyanga massage & herbal steam bath",
    ],
    tags: ["leisure", "bespoke"],
  },
  {
    title: "Udaipur Royal Pichola Living Palaces & Rajput Heritage",
    badge: "Living Royalty",
    city: "Udaipur",
    state: "Rajasthan",
    duration: "5 Days / 4 Nights",
    price: 242200,
    unit: "/ traveler",
    img: IMG("1599661046289-e31897846e41", 900),
    desc: "Taj Lake Palace Grand Royal Suite, private royal barge on Lake Pichola, and after-hours City Palace curator tour.",
    access: "Udaipur (UDR) · 35m direct airport transfer",
    inclusions: [
      "Presidential Suite buyout at Taj Lake Palace with Lake Pichola panorama",
      "Private royal boat barge arrival with champagne welcome & rose petal shower",
      "Exclusive after-hours City Palace curator walkthrough & royal gemologist salon",
    ],
    tags: ["leisure", "bespoke"],
  },
  {
    title: "Coorg Private Coffee Plantation & Rainforest Pavilions",
    badge: "Western Ghats Forest",
    city: "Coorg",
    state: "Karnataka",
    duration: "4 Days / 3 Nights",
    price: 160025,
    unit: "/ traveler",
    img: IMG("1582719478250-c89cae4dc85b", 900),
    desc: "Secluded timber & glass pool villa hidden within a 300-acre organic coffee and cardamom reserve with private bonfire evenings.",
    access: "Kannur (CNN) or Bengaluru (BLR) · Helicopter available",
    inclusions: [
      "Private timber pool villa immersed in 300-acre organic coffee canopy",
      "Artisanal coffee cupping & plantation foraging with master agriculturist",
      "Starlit Kodava private barbecue with vintage wines & copper fire pit",
    ],
    tags: ["leisure", "corporate"],
  },
  {
    title: "Ladakh High-Altitude Starlit Domes & Pangong Lake",
    badge: "High-Altitude Sanctuary",
    city: "Ladakh",
    state: "Jammu & Kashmir / UT of Ladakh",
    duration: "7 Days / 6 Nights",
    price: 294100,
    unit: "/ traveler",
    img: IMG("1626621341517-bbf3d9990a23", 900),
    desc: "Heated geodesic glass glamping domes overlooking Pangong Lake with private astronomy telescopes and monastery blessings.",
    access: "Leh (IXL) Kushok Bakula Rimpochee Airport",
    inclusions: [
      "Heated 360° geodesic glass domes with oxygen enrichment & goose down bedding",
      "Private astrophotography setup with robotic high-magnification Celestron telescope",
      "Private VIP monastery audience with senior Buddhist Lama at Thiksey",
    ],
    tags: ["bespoke"],
  },
  {
    title: "Shimla Colonial Cedar Manor & Himalayan Vista Chalets",
    badge: "Himalayan Heritage",
    city: "Shimla",
    state: "Himachal Pradesh",
    duration: "5 Days / 4 Nights",
    price: 198950,
    unit: "/ traveler",
    img: IMG("1520250497591-112f2f40a3f4", 900),
    desc: "Grand British-era stone manor surrounded by pine forests, heated glass conservatory high-tea, and private mountain picnics.",
    access: "Chandigarh (IXC) · 3h luxury drive or direct Shimla helipad",
    inclusions: [
      "Exclusive heritage manor wing with crackling pine fireplaces & mountain balconies",
      "High tea & vintage champagne in heated panoramic glass conservatory",
      "Private nature walk with Himalayan botanist through Mashobra cedar sanctuary",
    ],
    tags: ["leisure", "corporate"],
  },
  {
    title: "Hampi Vijayanagara Royal Stone Retreat & River Tented Palace",
    badge: "UNESCO Royal Heritage",
    city: "Hampi",
    state: "Karnataka",
    duration: "4 Days / 3 Nights",
    price: 168675,
    unit: "/ traveler",
    img: IMG("1566073771259-6a8506099945", 900),
    desc: "Luxury safari tented palace set among prehistoric boulders and ancient UNESCO ruins overlooking the Tungabhadra River.",
    access: "Jindal Vidyanagar (VDY) · 45m drive / Hubballi (HBX)",
    inclusions: [
      "Ultra-luxe air-conditioned safari tented palace with private stone plunge pool",
      "Private morning coracle boat ride on Tungabhadra River with riverside high tea",
      "Exclusive after-hours VIP tour of Vittala Temple & stone chariot with royal historian",
    ],
    tags: ["leisure", "bespoke"],
  },
];

// ---------- EXPERIENCES: COLLEGE IV TRIPS ----------
const IV_DATA = [
  {
    title: "Bangalore - Mysore - Coorg Tech & Heritage IV",
    badge: "Top Rated · CSE / IT / Mech / ECE",
    state: "Karnataka",
    duration: "4 Days / 3 Nights",
    price: 5882,
    img: IMG("1596176530529-78163a4f7af2", 900),
    depts: [
      "Computer Science & IT",
      "Mechanical Eng",
      "ECE & EEE",
      "MBA & Business",
    ],
    plants: [
      "ISRO Telemetry Tracking & Command Network (ISTRAC)",
      "HAL Aerospace Museum & Aircraft Engine Manufacturing",
      "Karnataka Silk Industries Corporation (KSIC) Heritage Silk Factory",
    ],
    highlights:
      "Mysore Palace Grand Evening Illumination & Musical Fountain · Coorg Abbey Falls & Golden Temple Tibetan Monastery · Exclusive Resort DJ Night & Bonfire with Faculty Chaperones",
    coach: "Volvo AC Air-Suspension Coach with DJ Sound System",
    faculty:
      "Complimentary Faculty Rooms & VIP Chauffeur Service for HODs / Faculty",
  },
  {
    title: "Kochi - Munnar - Alleppey Marine Port & Cloud Forest IV",
    badge: "Popular · Civil / Mech / Food Tech / Arts",
    state: "Kerala",
    duration: "4 Days / 3 Nights",
    price: 5363,
    img: IMG("1602216056096-3b40cc0c9944", 900),
    depts: [
      "Civil Engineering",
      "Food Technology",
      "Biotech & Chemical",
      "Arts & Science",
    ],
    plants: [
      "Cochin Shipyard Limited (CSL) or Cochin Port Trust Authority",
      "Kanan Devan Hills Plantations (KDHP) Tea Factory & Museum",
      "Milma Modern Dairy Processing & Automation Plant",
    ],
    highlights:
      "Wonderla Kochi Amusement Park High-Thrill Rides (Full Day Pass) · Munnar Top Station & Echo Point Cloud View Trek · Alleppey Beach Sunset Walk & Houseboat Canal Sightseeing · Campfire DJ Night in Munnar Resort",
    coach: "Luxurious 49-Seater Pushback AC Coach with Subwoofer Sound System",
    faculty: "",
  },
  {
    title: "Goa & Dandeli Maritime Port & White-Water Rafting IV",
    badge: "Adventure · All Departments",
    state: "Goa / Karnataka",
    duration: "5 Days / 4 Nights",
    price: 6834,
    img: IMG("1512343879784-a960bf40e7f2", 900),
    depts: [
      "Mechanical & Marine",
      "Civil & Mining",
      "Management & MBA",
      "All Engineering",
    ],
    plants: [
      "Mormugao Port Trust (MPT) Cargo Handling & Container Terminal",
      "Sesa Goa Mining & Mineral Processing Facility",
      "Center for Incubation and Business Acceleration (CIBA) Tech Park",
    ],
    highlights:
      "Dandeli Kali River White-Water Rafting & Kayaking with Certified Instructors · Calangute, Baga & Anjuna Beach Exploration · Mandovi River 2-Hour DJ Cruise with Sunset Dance Deck · Beachside BBQ Dinner with live music",
    coach:
      "Ultra-Luxe 2+2 Air-Suspension AC Tourist Coach with LED Strobe Party Lights",
    faculty: "",
  },
  {
    title: "Hyderabad Cyberabad Tech, T-Hub & Ramoji Film City IV",
    badge: "Tech & Media · CSE / AI / ECE / Pharma",
    state: "Telangana",
    duration: "4 Days / 3 Nights",
    price: 5969,
    img: IMG("1572445271230-a78b5944a659", 900),
    depts: [
      "Computer Science & AI",
      "Biotechnology & Pharma",
      "ECE & EEE",
      "Media Studies",
    ],
    plants: [
      "T-Hub Hyderabad (World's Largest Innovation & Startup Campus)",
      "Genome Valley / Bharat Biotech Production & R&D Hub",
      "Ramoji Film City Technical Audio-Visual Production Studios",
    ],
    highlights:
      "Full Day Ramoji Film City Tour with Stunt Shows & Sets · Golconda Fort Sound & Light Laser Extravaganza · Hussain Sagar Lake Speedboat to Buddha Statue · Authentic Hyderabadi Dum Biryani Feast Night",
    coach: "High-Tech AC Volvo Coach with Power Outlets for Laptops & Mobiles",
    faculty:
      "Complimentary Deluxe Single Rooms for Faculty Chaperones & Directors",
  },
  {
    title: "Kullu - Manali - Atal Tunnel Mega Infrastructure IV",
    badge: "Mega Tour · Civil / Mech / Automobile",
    state: "Himachal Pradesh",
    duration: "6 Days / 5 Nights",
    price: 10813,
    img: IMG("1626621341517-bbf3d9990a23", 900),
    depts: ["Civil Engineering", "Mechanical & Auto", "All Engineering", "MBA"],
    plants: [
      "Atal Tunnel Engineering Marvel (Border Roads Organisation)",
      "Parwanoo Timber Trail Ropeway & Transit Engineering Division",
      "Bhakra Nangal Hydroelectric Dam Power Generation Complex",
    ],
    highlights:
      "Solang Valley Snow Activities & Paragliding · Mall Road Manali Evening Shopping & Cafes · Bonfire Night in Alpine Pine Chalet with DJ Music · River Rafting in Beas River (Kullu)",
    coach: "Specially Engineered Mountain-Certified Volvo Coach with Heating",
    faculty:
      "Complimentary Luxury Alpine Suite for Professors, Dedicated Himalayan Guide",
  },
  {
    title: "Ooty - Coonoor - Kodaikanal Nilgiri Agro-Tech & Science IV",
    badge: "Budget Friendly · Science / Pharma / Commerce",
    state: "Tamil Nadu",
    duration: "4 Days / 3 Nights",
    price: 4239,
    img: IMG("1589182373726-e4f658ab50f0", 900),
    depts: [
      "Bio-Tech & Pharmacy",
      "Science & Botany",
      "Commerce & BBA",
      "Arts",
    ],
    plants: [
      "High Altitude Radio Astronomy Center (TIFR Observatory)",
      "Pasteur Institute of India (Coonoor) Vaccine R&D Facility",
      "Dodabetta Tea Factory & Chocolate Manufacturing Unit",
    ],
    highlights:
      "Ooty Lake Boating & Botanical Gardens Group Walk · Nilgiri Mountain Toy Train Heritage Ride · Kodaikanal Star Lake Tandem Cycling & Campfire Night · Silver Cascade & Pillar Rocks Viewpoints",
    coach:
      "40-Seater Deluxe AC Tourist Coach with Pushback Seats & High-Fidelity Sound",
    faculty:
      "Free Accommodation for 2 Faculty Members per 30 Students, Separate Rooms",
  },
];

// IV header box (shown when "College IV Trips" tab is open)
const IV_INFO = {
  eyebrow: "Engineering & Arts College Industrial Visit Specialists",
  title: "Official College Industrial Visits & Study Tours",
  desc: "Turnkey packages for Engineering, Arts & Science, and Management institutions. Includes verified industry permissions (ISRO, HAL, CSL, KSIC), multi-axle AC Volvo coaches with onboard DJ audio, star hotel accommodations, 24/7 tour managers, and complimentary faculty guest rooms.",
  trust: [
    ["Official Permissions", "ISRO, HAL, CSL, KSIC & Port Authority"],
    ["Multi-Axle Volvo AC", "Air-suspension & DJ sound systems"],
    ["Faculty Privileges", "Free AC double rooms (1 per 20 students)"],
    ["Full Safety & Insurance", "24/7 dedicated trip marshal & medic"],
  ],
  freeFacultyPer: 20, // 1 free faculty room per this many students (used in calculator)
};

// ---------- ALL EXPERIENCES (category cards) ----------
// group must be: leisure, bespoke or corporate (matches the tabs)
const EXP_CATEGORIES = [
  {
    name: "Luxury Holidays",
    badge: "Ultra-Bespoke",
    group: "bespoke",
    days: "7 – 14 Days",
    from: 562250,
    desc: "Handcrafted itineraries with private jets, VIP lounge transfers, and presidential suites.",
    img: IMG("1514282401047-d79a71a590e8", 900),
  },
  {
    name: "International Holidays",
    badge: "Global Portfolios",
    group: "bespoke",
    days: "8 – 16 Days",
    from: 415200,
    desc: "Curated voyages across the world's most coveted destinations with zero logistical friction.",
    img: IMG("1512453979798-5ea266f8880c", 900),
  },
  {
    name: "Domestic Holidays & Itineraries",
    badge: "Regal India",
    group: "bespoke",
    days: "5 – 10 Days",
    from: 190300,
    desc: "Royal living palaces in Rajasthan, private solar houseboats in Kerala, and heli-skiing chalets in Kashmir.",
    img: IMG("1599661046289-e31897846e41", 900),
  },
  {
    name: "Luxury Resorts",
    badge: "Signature Stays",
    group: "leisure",
    days: "4 – 8 Days",
    from: 302750,
    desc: "Overwater bungalows, cliffside glass villas, and private mountain chalets.",
    img: IMG("1531366936337-7c912a4589a7", 900),
  },
  {
    name: "Family Holidays",
    badge: "Multi-Generational",
    group: "leisure",
    days: "6 – 12 Days",
    from: 389250,
    desc: "Thoughtfully designed journeys balancing relaxation for adults with wonder for children.",
    img: IMG("1573843981267-be1999ff37cd", 900),
  },
  {
    name: "Honeymoon Packages",
    badge: "Pure Romance",
    group: "leisure",
    days: "5 – 10 Days",
    from: 337350,
    desc: "Romantic isolation, candlelit sandbank dinners, and unforgettable sunset toasts.",
    img: IMG("1540202404-a2f29016b523", 900),
  },
  {
    name: "Corporate Travel",
    badge: "Executive Elegance",
    group: "corporate",
    days: "3 – 7 Days",
    from: 276800,
    desc: "Seamless executive travel management, board retreats, and premier airport services.",
    img: IMG("1512453979798-5ea266f8880c", 900),
  },
  {
    name: "Groups and MICE",
    badge: "Grand Gatherings",
    group: "corporate",
    days: "4 – 8 Days",
    from: 735250,
    desc: "Unparalleled corporate incentives, milestone celebrations, and international conferences.",
    img: IMG("1566073771259-6a8506099945", 900),
  },
];

// ---------- GLOBAL DESTINATIONS (3D GLOBE) + WEATHER ----------
// International destinations only. lat / lon = where the pin sits on the globe.
// from = starting price per person (7 days). Put null to show "On Request".
// temp = °C for the weather radar.
const DESTINATIONS = [
  {
    name: "Maldives",
    short: "Maldives",
    region: "Indian Ocean",
    country: "Republic of Maldives",
    lat: 3.2,
    lon: 73.22,
    from: 363300,
    tagline: "Private Overwater Sanctuaries & Bioluminescent Atolls",
    about:
      "Immerse in turquoise serenity across private coral atolls. Unwind in custom catamaran cruises, private overwater villas with glass floor lookouts, and personal sommelier cellars under the ocean.",
    bestSeason: "November – April (Dry Sunny Season)",
    flight: "4h 15m from Dubai / Mumbai",
    airport: "VRMM · RWY 18 / 36 · Overwater Coral Atoll Apron",
    highlights: [
      "Submerged fine dining under coral reef domes",
      "Private dhoni sunset champagne cruises",
      "Sandbank picnic with personal chef & harpist",
    ],
    temp: 30,
    cond: "Sunny & Crystal Lagoon Calm",
    lagoon: "29°C (84°F) Warm",
    atmosphere: "72% Humidity · UV 9",
    season: "Prime Dry Season — 98% Sunny Days",
    packing: "Italian linen shirts, UV swim guards & polarized sunglasses",
    img: IMG("1514282401047-d79a71a590e8", 1000),
  },
  {
    name: "Dubai",
    short: "Dubai",
    region: "Middle East",
    country: "United Arab Emirates",
    lat: 25.2,
    lon: 55.27,
    from: null,
    tagline: "Marina Sky Penthouses, Royal Dunes & Yacht Evenings",
    about:
      "Sky-high penthouse suites over Dubai Marina, private yacht evenings along Palm Jumeirah, and starlit desert reserves with falconry and private dune dining.",
    bestSeason: "November – March (Golden Winter)",
    flight: "3h 30m from Mumbai / Chennai",
    airport: "OMDB · Dubai International",
    highlights: [
      "Private marina yacht charter at sunset",
      "Desert conservation reserve with falconry",
      "Sky-lounge evening above the Burj skyline",
    ],
    temp: 28,
    cond: "Clear Skies",
    img: IMG("1512453979798-5ea266f8880c", 1000),
  },
  {
    name: "Switzerland",
    short: "Switzerland",
    region: "Europe",
    country: "Swiss Confederation",
    lat: 46.02,
    lon: 7.75,
    from: 467100,
    tagline: "Glacier Peaks, Private Chalets & Alpine Grandeur",
    about:
      "Crisp alpine air and world-class luxury hospitality. Indulge in private helicopter heli-skiing, historic Glacier Express panoramic salons, heated outdoor infinity spas overlooking the Matterhorn, and Michelin-star fondue evenings.",
    bestSeason: "December – March (Winter Ski)",
    flight: "7h 15m from Middle East",
    airport: "LSZS · RWY 03 / 21 · Heated Alpine Mountain Runway",
    highlights: [
      "Private glass panoramic rail journeys through Engadin Valley",
      "Heli-skiing & glacier champagne landing in Zermatt",
      "Michelin-star fondue evenings facing the Matterhorn",
    ],
    temp: -2,
    cond: "Fresh Alpine Powder Snow",
    img: IMG("1531366936337-7c912a4589a7", 1000),
  },
  {
    name: "Singapore",
    short: "Singapore",
    region: "Southeast Asia",
    country: "Republic of Singapore",
    lat: 1.35,
    lon: 103.82,
    from: 268150,
    tagline: "Garden City Sophistication & Haute Gastronomy",
    about:
      "An architectural marvel where urban nature and five-star luxury fuse. Savor private rooftop garden galas, bespoke heritage walks in Peranakan quarters, and private VIP access to premier arts and botanical pavilions.",
    bestSeason: "Year-Round",
    flight: "5h from India / 4h from Tokyo",
    airport: "WSSL · RWY 03 / 21 · Tropical Harbour Executive Asphalt",
    highlights: [
      "Private rooftop garden gala dinner",
      "Bespoke heritage walk through Peranakan quarters",
      "VIP access to premier arts & botanical pavilions",
    ],
    temp: 31,
    cond: "Warm Tropical Garden Breeze",
    img: IMG("1525625293386-3f8f99389edd", 1000),
  },
  {
    name: "Thailand",
    short: "Thailand",
    region: "Southeast Asia",
    country: "Kingdom of Thailand",
    lat: 9.51,
    lon: 100.01,
    from: 242200,
    tagline: "Golden Temples, Andaman Coves & Royal Wellness",
    about:
      "From emerald limestone cliffs of Koh Samui and Phuket to the royal cultural heritage of Chiang Mai. Relish private cliffside infinity villas, bespoke wellness rejuvenation retreats, and royal Thai court cuisine.",
    bestSeason: "November – April (Cool Dry Season)",
    flight: "4h from Mumbai",
    airport: "VTSM · RWY 17 / 35 · Open-Air Boutique Island Runway",
    highlights: [
      "Private cliffside infinity villa in Koh Samui",
      "Bespoke wellness rejuvenation retreat",
      "Royal Thai court cuisine dinner",
    ],
    temp: 31,
    cond: "Sunlit Andaman Waves",
    img: IMG("1552465011-b4e21bf6e79a", 1000),
  },
  {
    name: "Bali",
    short: "Bali",
    region: "Southeast Asia",
    country: "Republic of Indonesia",
    lat: -8.41,
    lon: 115.19,
    from: 250850,
    tagline: "Sacred Jungle Valleys & Ocean Cliff Havens",
    about:
      "An island of spiritual tranquility and aesthetic mastery. Discover secluded bamboo architectural sanctuaries in Ubud, dramatic oceanfront clifftop retreats in Uluwatu, and private gamelan sunset celebrations.",
    bestSeason: "April – October (Dry Season)",
    flight: "2h 30m from Singapore",
    airport: "WADD · RWY 09 / 27 · Reef-Surrounded Coastal Runway",
    highlights: [
      "Secluded bamboo sanctuary stay in Ubud",
      "Oceanfront clifftop retreat in Uluwatu",
      "Private gamelan sunset celebration",
    ],
    temp: 29,
    cond: "Gentle Coastal Trade Winds",
    img: IMG("1537996194471-e657df975ab4", 1000),
  },
  {
    name: "Malaysia",
    short: "Malaysia",
    region: "Southeast Asia",
    country: "Malaysia",
    lat: 3.14,
    lon: 101.69,
    from: 224900,
    tagline: "Langkawi Rainforest Geoparks & Heritage Elegance",
    about:
      "Unspoiled ancient million-year-old rainforests colliding with crystalline Andaman waters in Langkawi, paired with high-energy cosmopolitan grandeur in Kuala Lumpur.",
    bestSeason: "December – April (West Coast)",
    flight: "4h 30m from Delhi",
    airport: "WMKL · RWY 03 / 21 · Coastal Rainforest Edge Apron",
    highlights: [
      "Mangrove safari by luxury private electric launch in Kilim Geopark",
      "Langkawi rainforest & Andaman beach retreat",
      "Kuala Lumpur sky-suite city evenings",
    ],
    temp: 30,
    cond: "Sunlit Rainforest Geopark",
    img: IMG("1596422846543-75c6fc197f07", 1000),
  },
  {
    name: "Europe (Amalfi, Paris & Riviera)",
    short: "Europe",
    region: "Europe",
    country: "European Continent",
    lat: 40.63,
    lon: 14.6,
    from: 501700,
    tagline: "Historic Grandeur, Riviera Sunsets & Haute Couture",
    about:
      "Journey across the grand estates of Tuscany, vintage Riva boat excursions along the Amalfi coast, private palace tours in Paris, and lavender valleys in Provence.",
    bestSeason: "May – October (Sunlit Season)",
    flight: "Direct flights from major Indian cities",
    airport: "LFMN · RWY 04L / 22R · Azure Shoreline Jet Runway",
    highlights: [
      "Vintage Riva boat excursion along the Amalfi coast",
      "Private palace tour in Paris",
      "Tuscany estates & Provence lavender valleys",
    ],
    temp: 19,
    cond: "Mild Riviera Sunshine",
    img: IMG("1499856871958-5b9627545d1a", 1000),
  },
];

// ---------- MEMBERSHIPS ----------
const TIERS = [
  {
    id: "silver",
    name: "Silver Membership",
    years: 3,
    nights: 6,
    tagline: "Refined Domestic Holidays & Heritage Escapes",
    price: 187500,
    actual: 250000,
    featured: false,
    scope:
      "All premier domestic luxury resorts & heritage palace properties across India.",
    inclusions: [
      "6 Complimentary Luxury Room Nights per Year (18 total nights)",
      "Access to 25+ certified 5-star partner heritage palaces & resorts in India",
      "Complimentary room category upgrades upon availability",
      "Complimentary airport pick-up & drop-off transfers",
      "Flexible date reallocation with zero penalty (up to 14 days prior)",
    ],
    privileges: [
      "15% discount on food, beverage & signature spa treatments",
      "Exclusive invitation to seasonal royal polo & culinary galas",
      "Priority holiday peak-season booking window",
    ],
  },
  {
    id: "gold",
    name: "Gold Membership",
    years: 5,
    nights: 8,
    tagline: "Asian Destinations & Luxury Beach Resorts",
    price: 300000,
    actual: 400000,
    featured: true,
    scope:
      "Domestic luxury properties + Selected Asian wonders (Maldives, Thailand, Singapore, Bali, Malaysia).",
    inclusions: [
      "8 Complimentary Luxury Nights per Year (40 total nights)",
      "Dual access: India luxury collection + Premier Asian beach/island resorts",
      "Guaranteed ocean-view or premium garden villa allocations",
      "Personal travel concierge assigned to your family account",
      "Annual $500 resort wellness & dining credit",
    ],
    privileges: [
      "20% privileges on private boat charters and fine dining",
      "Free rollover of up to 4 unused nights per membership year",
      "Complimentary companion access to select airport lounge networks",
    ],
  },
  {
    id: "platinum",
    name: "Platinum Membership",
    years: 10,
    nights: 12,
    tagline: "The Ultimate Global Luxury & Private Villa Pass",
    price: 487500,
    actual: 650000,
    featured: false,
    scope:
      "Global luxury network: Switzerland, Europe, Dubai, Maldives, Asia, and premier international estates.",
    inclusions: [
      "12 Complimentary Ultra-Luxury Nights per Year (120 total nights)",
      "Unrestricted global access: Switzerland alpine chalets, Dubai marina towers, Europe palazzos, Maldives overwater villas",
      "Private villa buyouts and presidential suite privileges",
      "Dedicated Senior Holiday Director available 24/7/365",
      "Private yacht charter half-day inclusion once per membership cycle",
    ],
    privileges: [
      "Chauffeured luxury car service across Europe and UAE",
      "Full flexibility: gift or assign up to 6 nights per year to family or executives",
      "Lifetime membership renewal discounts at locked-in rates",
    ],
  },
];

// ---------- 3 & 4 STAR RESORT DIRECTORY ----------
const RESORT_DIR = [
  {
    brand: "Club Mahindra",
    name: "Club Mahindra Munnar",
    loc: "Munnar",
    stars: 4,
    img: IMG("1602216056096-3b40cc0c9944", 900),
    detail: {
      place: "Munnar, Kerala · 110 km from Cochin International Airport (COK)",
      about:
        "Perched amidst high-altitude tea plantations facing misty Western Ghats",
      rooms: [
        {
          name: "Studio Suite",
          size: "380 sq.ft (35 m²)",
          occ: "2 Adults + 1 Child",
          bed: "1 King Bed + Daybed Sofa",
          view: "Terraced Tea Garden View",
        },
        { name: "1-Bedroom Luxury Suite", size: "620 sq.ft (58 m²)" },
        {
          name: "2-Bedroom Signature Presidential Chalet",
          size: "950 sq.ft (88 m²)",
        },
      ],
      amenities: [
        "Private Balcony",
        "Tea / Coffee Maker",
        "Kitchenette Microwave",
        "Rain Shower",
        "Heated Blanket",
      ],
      schedule: [
        [
          "Dawn Tea Plantation Safari & Leaf Plucking",
          "07:00 AM – 08:30 AM",
          "Interactive walk through organic tea slopes with local planters, learn orthodox plucking techniques, and visit the factory.",
        ],
        [
          "Campfire & Acoustic Music Night",
          "07:30 PM – 09:30 PM",
          "Gather around crackling cedar wood fires under misty mountain skies with hot roasted chestnuts, marshmallows, and live acoustic recitals.",
        ],
        [
          "Svastha Authentic Ayurvedic Rejuvenation",
          "10:00 AM – 06:00 PM",
          "Traditional Kizhi herbal poultice massage and Shirodhara oil treatment administered by licensed Kottakkal Ayurvedic therapists.",
        ],
      ],
      ota: 15138,
      direct: 12543,
    },
  },
  {
    brand: "Sterling Holidays",
    name: "Sterling Munnar",
    loc: "Munnar",
    stars: 4,
    img: IMG("1520250497591-112f2f40a3f4", 900),
  },
  {
    brand: "Club Mahindra",
    name: "Club Mahindra Madikeri, Coorg",
    loc: "Coorg",
    stars: 4,
    img: IMG("1582719478250-c89cae4dc85b", 900),
  },
  {
    brand: "Sterling Holidays",
    name: "Sterling Palm Bliss, Virajpet, Coorg",
    loc: "Coorg",
    stars: 3,
    img: IMG("1566073771259-6a8506099945", 900),
  },
  {
    brand: "Club Mahindra",
    name: "Club Mahindra Udaipur",
    loc: "Udaipur",
    stars: 4,
    img: IMG("1599661046289-e31897846e41", 900),
  },
  {
    brand: "Sterling Holidays",
    name: "Sterling Jaisamand, Udaipur",
    loc: "Udaipur",
    stars: 3,
    img: IMG("1599661046289-e31897846e41", 900),
  },
  {
    brand: "Club Mahindra",
    name: "Club Mahindra Varca Beach, Goa",
    loc: "Goa",
    stars: 4,
    img: IMG("1512343879784-a960bf40e7f2", 900),
  },
  {
    brand: "Sterling Holidays",
    name: "Sterling Goa Varca",
    loc: "Goa",
    stars: 4,
    img: IMG("1540202404-a2f29016b523", 900),
  },
  {
    brand: "Club Mahindra",
    name: "Club Mahindra Kandaghat, Shimla",
    loc: "Shimla",
    stars: 4,
    img: IMG("1520250497591-112f2f40a3f4", 900),
  },
  {
    brand: "Sterling Holidays",
    name: "Sterling Kufri, Shimla",
    loc: "Shimla",
    stars: 4,
    img: IMG("1626621341517-bbf3d9990a23", 900),
  },
  {
    brand: "Sterling Holidays",
    name: "Sterling Kodaikanal Lake",
    loc: "Kodaikanal",
    stars: 4,
    img: IMG("1589182373726-e4f658ab50f0", 900),
  },
  {
    brand: "Club Mahindra",
    name: "Club Mahindra Le Poshe, Kodaikanal",
    loc: "Kodaikanal",
    stars: 4,
    img: IMG("1589182373726-e4f658ab50f0", 900),
  },
];

// ---------- NEWLY LAUNCHED 2026/2027 EXPEDITIONS ----------
// cat must match a tab: domestic, himalayan, jet, yacht, polar, buyout
const EXPEDITIONS = [
  {
    id: "rajasthan",
    cat: "domestic",
    title: "The Grand Royal Rajasthan Palace & Thar Desert Safari",
    label: "DOMESTIC ROYALTY · 2026/2027 BESPOKE CIRCUIT",
    ota: 501700,
    direct: 449800,
    nights: 7,
    places: "Udaipur · Jodhpur · Jaisalmer · Jaipur (Rajasthan)",
    season: "October 2026 – April 2027 (Crisp Royal Season)",
    sub: "Living Rajput Palaces, Private Lake Barges & Starlit Dune Pavilions",
    duration: "8 Days / 7 Nights",
    capacity: "Private Royal Suite / Up to 8 VIP Guests",
    img: IMG("1599661046289-e31897846e41", 1000),
    signatures: [
      "Taj Lake Palace presidential suite buyout with private royal barge on Lake Pichola",
      "Private vintage Rolls-Royce fleet tour of the Blue City & Mehrangarh Fort ramparts",
      "Thar Desert starlit luxury tented camp with royal Manganiyar folk musicians & Kalbelia dancers",
      "Private gemologist salon and royal miniature painting masterclass at Jaipur City Palace",
    ],
    perks: [
      "VIP chartered helicopter / executive aircraft connectivity between royal cities",
      "Dedicated Chobdar royal attendant and 24/7 senior KAAVYA travel director",
      "Private royal dining banquets with hereditary palace chefs in heritage courtyards",
    ],
  },
  {
    id: "kerala",
    cat: "domestic",
    title: "Kerala Backwaters Solar Kettuvallam & Munnar Tea Sanctuaries",
    label: "DOMESTIC WELLNESS · 2026 SIGNATURE VOYAGE",
    ota: 328700,
    direct: 294100,
    nights: 5,
    places: "Kochi · Munnar · Alleppey · Kumarakom (Kerala)",
    season: "September 2026 – May 2027 (Lush Spice Harvest)",
    sub: "Private Houseboat Waterways, Spice Valleys & Master Ayurvedic Rejuvenation",
    duration: "6 Days / 5 Nights",
    capacity: "Private 2-Bedroom Luxury Houseboat (2–4 VIP Guests)",
    img: IMG("1602216056096-3b40cc0c9944", 1000),
    signatures: [
      "Silent solar-powered teakwood luxury kettuvallam cruising private backwater canals",
      "High-altitude colonial tea planter bungalow stay nestled among Munnar mist peaks",
      "Authentic master Ayurvedic doctor consultation and daily herbal rejuvenation rituals",
      "Private Kathakali dance masterclass & private backwater spice trail foraging",
    ],
    perks: [
      "Dedicated Mercedes V-Class luxury chauffeur throughout all Kerala sectors",
      "Personal resident chef preparing traditional Karimeen Pollichathu & royal Sadya feasts",
      "Complimentary Ayurvedic wellness kit & artisanal Munnar first-flush organic tea gift set",
    ],
  },
  {
    id: "kashmir",
    cat: "himalayan",
    title: "Kashmir Valley & Gulmarg Pine Chalet Heli-Expedition",
    label: "HIMALAYAN LUXURY · 2026/2027 WINTER & SPRING",
    ota: 441150,
    direct: 397900,
    nights: 6,
    places: "Srinagar · Gulmarg · Pahalgam (Kashmir)",
    season: "December 2026 – June 2027 (Powder Ski to Wildflower Bloom)",
    sub: "Cedar Royal Houseboats, Apharwat Powder & Himalayan Pine Retreats",
    duration: "7 Days / 6 Nights",
    capacity: "Private Alpine Pine Chalet (Up to 6 VIP Guests)",
    img: IMG("1626621341517-bbf3d9990a23", 1000),
    signatures: [
      "Hand-carved century-old cedar royal houseboat on tranquil Nigeen Lake",
      "Eurocopter private glacier flight to virgin powder on Mount Apharwat (Gulmarg)",
      "Private floating market saffron & flower shikara cruise with copper samovar Kahwa",
      "Pahalgam Lidder valley pine forest horse trail with private riverside picnic",
    ],
    perks: [
      "Complimentary hand-embroidered pure Pashmina stole welcome gift",
      "Certified UIAGM avalanche ski safety guide and private heated equipment fitting",
      "Custom 36-course royal Wazwan feast prepared by hereditary Waza master chefs",
    ],
  },
  {
    id: "goa",
    cat: "domestic",
    title: "Goa Portuguese Heritage Palazzo & Private Catamaran Charter",
    label: "DOMESTIC ESCAPE · 2026 COASTAL SANCTUARY",
    ota: 285450,
    direct: 250850,
    nights: 4,
    places: "North Goa Clifftop & South Goa Palazzos (Goa)",
    season: "October 2026 – May 2027 (Golden Coastal Breeze)",
    sub: "Secluded Oceanfront Clifftops, Sunset Cruises & Spice Plantation Feasts",
    duration: "5 Days / 4 Nights",
    capacity: "Exclusive Clifftop Villa Estate (Up to 8 Guests)",
    img: IMG("1512343879784-a960bf40e7f2", 1000),
    signatures: [
      "Restored 18th-century Portuguese oceanfront clifftop palazzo with private infinity pool",
      "Private 55ft luxury catamaran sunset charter along Mandovi river & Arabian Sea",
      "Private multi-course Goan-Portuguese fusion dinner with guest Master Chef",
      "Private spice plantation tour with elephant bathing and organic cashew feni tasting",
    ],
    perks: [
      "Complimentary luxury SUV chauffeur on standby 24/7 throughout Goa",
      "VIP fast-track at Goa MOPA / Dabolim executive aviation gate",
      "Private beach cabana setup with dedicated mixologist and seafood grill",
    ],
  },
  {
    id: "antarctica",
    cat: "polar",
    title: "Antarctic Geodesic Aurora Pods & Polar Yacht",
    label: "NEW LAUNCH · 2026 POLAR EXPEDITION",
    ota: 2352800,
    direct: 2119250,
    nights: 9,
    places: "Queen Maud Land & Antarctic Peninsula",
    season: "November 2026 – February 2027",
    sub: "Under the Emerald Aurora Australis in Geothermal Glass Domes",
    duration: "10 Days / 9 Nights",
    capacity: "Strictly limited to 8 VIP Guests",
    img: IMG("1531366936337-7c912a4589a7", 1000),
    signatures: [
      "Heated 360° geodesic glass dome sanctuaries with private cedar hot tubs",
      "Twin-Otter ski-plane private flights to the Geographic South Pole",
      "Champagne ice picnics alongside Emperor penguin colonies",
      "Carbon-negative expedition certified by IAATO Antarctic Council",
    ],
    perks: [
      "Complimentary Canada Goose Expedition Parka & Monogrammed Gear",
      "Private glaciologist & National Geographic photographer escort",
      "Satellite broadband uplink & in-dome heated down bedding",
    ],
  },
  {
    id: "jet",
    cat: "jet",
    title: "The Grand Silk Route & Indian Ocean Atolls by Private Jet",
    label: "NEW LAUNCH · 2026 GLOBAL AIR CRUISE",
    ota: 3650300,
    direct: 3287000,
    nights: 13,
    places: "Dubai · Samarkand · Rajasthan · Maldives",
    season: "October 2026 – April 2027",
    sub: "Gulfstream G650ER Passage Across Palaces, Deserts & Overwater Reefs",
    duration: "14 Days / 13 Nights",
    capacity: "12 VIP Travelers",
    img: IMG("1512453979798-5ea266f8880c", 1000),
    signatures: [
      "Dedicated bespoke Gulfstream G650ER with private bedroom and dining salon",
      "Exclusive palace buyout at Taj Lake Pichola & Samarkand Registan candlelit banquet",
      "Private sunset desert polo match & falconry masterclass in Arabian dunes",
      "Direct seaplane connection to Kaavya Azure Atoll overwater presidential villa",
    ],
    perks: [
      "All border customs & immigration cleared privately in VIP aircraft lounges",
      "Three-star Michelin guest chefs onboard all flight sectors",
      "Dedicated personal physician and 24/7 senior concierge team",
    ],
  },
  {
    id: "rajaampat",
    cat: "yacht",
    title: "Raja Ampat & Spice Islands 65M Mega-Catamaran",
    label: "NEW LAUNCH · 2026 PRIVATE CHARTER",
    ota: 2837200,
    direct: 2551750,
    nights: 7,
    places: "West Papua, Indonesia · Coral Triangle",
    season: "Year-Round 2026 / 2027",
    sub: "Private Submersible Dives, Karst Atolls & Untouched Coral Sanctuaries",
    duration: "8 Days / 7 Nights",
    capacity: "Private Yacht Charter for up to 10 Guests",
    img: IMG("1573843981267-be1999ff37cd", 1000),
    signatures: [
      "Custom 65m luxury catamaran yacht with 12 crew, 2 chefs, and PADI dive team",
      "Triton 3300/3 personal submarine dives down to 300m coral drop-offs",
      "Kayaking through emerald limestone lagoons of Wayag and Misool",
      "Helicopter landing pad on top deck for island hopping and scenic flights",
    ],
    perks: [
      "Complimentary unlimited open bar with rare vintages & Dom Pérignon",
      "Seabobs, hydrofoils, jet skis, and deep-sea game fishing gear included",
      "Private seaplane transfers directly from Sorong or Bali",
    ],
  },
  {
    id: "matterhorn",
    cat: "buyout",
    title: "Matterhorn Alpine Ski Palace & Glacier Heli-Sanctuary",
    label: "NEW LAUNCH · 2026 ALPINE SKI PRIVILEGE",
    ota: 2093300,
    direct: 1885700,
    nights: 6,
    places: "Zermatt & Cervinia, Swiss Alps",
    season: "December 2026 – April 2027",
    sub: "Private Peak Buyout, Untracked Powder & Michelin Alpine Dining",
    duration: "7 Days / 6 Nights",
    capacity: "Exclusive Chalet Estate (14 Guests)",
    img: IMG("1520250497591-112f2f40a3f4", 1000),
    signatures: [
      "Direct ski-in / ski-out access on Sunnegga with private Matterhorn vista",
      "Daily private Eurocopter glacier drop-offs on Monte Rosa and Theodulpass",
      "Full indoor wellness wing: 18m heated pool, Finnish sauna & snow shower",
      "Personal chalet staff: 2 Michelin-trained chefs, chalet manager & chauffeurs",
    ],
    perks: [
      "Unlimited vintage wine cellar privileges curated by Swiss Master of Wine",
      "Custom Stöckli handcrafted ski equipment fitted in-chalet",
      "Helicopter transfers from Geneva or Zurich Airport directly to Zermatt heliport",
    ],
  },
];

const EXPEDITION_TABS = [
  ["all", "All Expeditions & Itineraries"],
  ["domestic", "Domestic Heritage"],
  ["himalayan", "Himalayan Sanctuary"],
  ["jet", "Private Jet"],
  ["yacht", "Superyacht"],
  ["polar", "Polar Sanctuary"],
  ["buyout", "Royal Buyout"],
];

// Estimator add-ons (flat INR, editable)
const EST_ADDONS = [
  ["Private Helicopter Transfers", 185000],
  ["Dedicated Butler & Private Chef", 120000],
  ["Deep-Sea Submersible Dive Access", 350000],
  ["Discreet Executive Close Protection", 90000],
];
const EST_HUBS = [
  "Dubai (DXB Executive Flight Centre)",
  "Mumbai (BOM Business Aviation Terminal)",
  "Delhi (DEL General Aviation Terminal)",
  "Chennai (MAA)",
  "Bengaluru (BLR)",
];

// ---------- NEFFIDITY PARTY CRUISES ----------
const NEFF_STATS = [
  ["Tri-Deck Super-Cruiser", "135 ft", "41m stabilized catamaran hull"],
  [
    "Guest Celebration Capacity",
    "280 Guests",
    "Sky club deck + AC crystal salon",
  ],
  [
    "Acoustic & Stage Array",
    "48,000 W",
    "Concert-grade line array & DMX lasers",
  ],
  [
    "Marine Safety & Licensing",
    "DG Certified",
    "Dual radar, rescue tenders & lifeguards",
  ],
];
const NEFF_VOYAGES = [
  {
    water: "kerala",
    type: "day",
    title: "Neffidity Kerala — Emerald Backwaters & Kochi Day Party",
    vessel: "MV Neffidity Emerald",
    time: "11:30 AM – 4:30 PM (5 Hours)",
    music: "Tropical House · Afro-Melodic · Live Chenda Fusion Percussion",
    desc: "Sun-drenched sky-deck plunge pool, live DJ sundowner & coastal feast across Kochi Harbour and Vembanad.",
    jetty: "Marine Drive & Wellingdon Island VIP Jetty, Kochi, Kerala",
    route:
      "Marine Drive Jetty → Fort Kochi Chinese Nets → Bolgatty Channel → Vembanad Calm Lagoon Anchor",
    food: [
      "Live Malabar Tawa Karimeen & Black Pepper King Prawns",
      "Kochi Appam & coconut stew grazing theatre",
      "Chilled tender-coconut sparkling spritzes & Aperol fountains",
    ],
    deck: [
      "Heated aft sky-deck infinity plunge pool overlooking coconut palms",
      "24 teakwood sun-lounger daybeds & shaded champagne umbrellas",
    ],
    capacity: "Up to 240 Guests · 16 VIP Sun Cabanas",
    dress: "Coastal Resort Chic",
    tiers: [
      ["Emerald Day Deck Pass", "1 Guest", 6488],
      ["VIP Poolside Sky Cabana", "Up to 4 Guests", 36330],
      ["Owner's Aft Plunge Enclosure", "Up to 12 Guests", 125425],
    ],
    img: IMG("1602216056096-3b40cc0c9944", 1000),
  },
  {
    water: "kerala",
    type: "night",
    title: "Neffidity Kerala — Moonlight Kochi Backwaters Night Party",
    vessel: "MV Neffidity Emerald Night",
    time: "7:30 PM – 12:30 AM (5 Hours)",
    music: "Commercial Tech-House · Melodic Techno · Bollywood Club Remixes",
    desc: "Illuminated neon-gold cruiser, laser sky canopy & high-energy open-air clubbing on tranquil Kerala waters.",
    jetty: "Bolgatty Marina Private Jetty, Ernakulam, Kochi, Kerala",
    route:
      "Bolgatty Marina → Illuminated Container Terminal → Fort Kochi Nightfront → Arabian Sea Mouth",
    food: [
      "Midnight Tellicherry Pepper-Crab & Syrian Roast Stations",
      "Live Tandoor skewers, truffle sliders & coastal biryani bowls",
      "Signature glow-in-the-dark craft cocktails & molecular shooters",
    ],
    deck: [
      "48,000W concert acoustic stage with synchronized emerald-gold lasers",
      "Open-air upper sky dance floor under starry Kerala skies",
    ],
    capacity: "Up to 260 Guests · 18 Illuminated VIP Tables",
    dress: "After-Dark Glam",
    tiers: [
      ["Moonlight Club Deck Pass", "1 Guest", 7785],
      ["VIP Laser-View Sky Table", "Up to 4 Guests", 44115],
      ["Captain's Midnight Aft Charter", "Up to 10 Guests", 151375],
    ],
    img: IMG("1566073771259-6a8506099945", 1000),
  },
  {
    water: "goa",
    type: "day",
    title: "Neffidity Goa — Sun-Soaked Arabian Sea Sundowner Day Party",
    vessel: "MV Neffidity Aurora Goa",
    time: "12:00 PM – 5:30 PM (5.5 Hours)",
    music: "Ibiza Sax Sessions · Deep House · Balearic Sundowner",
    desc: "White-and-gold luxury party yacht anchored off Aguada & Candolim with infinity pool & Ibiza sax sessions.",
    jetty: "Santa Monica / Captain of Ports VIP Jetty, Panjim, Goa",
    route:
      "Mandovi River Mouth → Fort Aguada Cliffs → Sinquerim & Candolim Offshore Golden Bay",
    food: [
      "Goan Rechado Snapper, Butter-Garlic Tiger Prawns & Prawn Balchão",
      "Live Mediterranean tapas, guacamole bowls & wood-fired pizzas",
      "Ice-cold Provence rosé, Prosecco towers & frozen passionfruit daiquiris",
    ],
    deck: [
      "Crystal-clear aft deck plunge pool facing Fort Aguada cliffs",
      "White-and-gold four-poster fabric cabanas with ocean breezes",
    ],
    capacity: "Up to 220 Guests · 14 Gold Four-Poster Cabanas",
    dress: "Riviera Swim-Chic",
    tiers: [
      ["Aurora Sundowner Deck Pass", "1 Guest", 7353],
      ["Gold Canopy Four-Poster Cabana", "Up to 4 Guests", 41520],
      ["VIP Flybridge Owner Suite", "Up to 10 Guests", 142725],
    ],
    img: IMG("1512343879784-a960bf40e7f2", 1000),
  },
  {
    water: "goa",
    type: "night",
    title: "Neffidity Goa — Harbour Lights & Neon Night Party",
    vessel: "MV Neffidity Ocean Celebration",
    time: "8:00 PM – 2:00 AM (6 Hours)",
    music: "Festival EDM · Big-Room House · Bollywood Club Anthems",
    desc: "Full-scale floating superclub off Panjim & Arabian Sea with sparkler VIP cabanas, CO2 stage & skyline lights.",
    jetty: "Mandovi River VIP Wharf, Panjim, Goa",
    route:
      "Panjim Mandovi Bay → Illuminated Atal Setu Bridge → Reis Magos Cliffs → Open Arabian Sea Horizon",
    food: [
      "Live Charcoal Cafreal Skewers, Crispy Calamari & Gourmet Sliders",
      "Wood-fired artisanal pizzas & late-night coastal curry pots",
      "Cold-sparkler champagne parades & flair bartending showcases",
    ],
    deck: [
      "Festival-scale open-air LED sky stage with CO2 cryo cannons",
      "Illuminated gold-framed VIP bottle cabanas ringing the dance arena",
    ],
    capacity: "Up to 280 Guests · 20 Sparkler VIP Cabanas",
    dress: "Smart Club Luxe",
    tiers: [
      ["Sky-Stage Superclub Pass", "1 Guest", 9515],
      ["Sparkler VIP Cabana Table", "Up to 6 Guests", 58820],
      ["Stage-Side Ultra-VIP Enclosure", "Up to 15 Guests", 190300],
    ],
    img: IMG("1512453979798-5ea266f8880c", 1000),
  },
];

// ---------- CORDILLA CRUISE · MV EMPRESS ----------
const CORDILLA = {
  stats: [
    ["Flagship Vessel", "MV Empress", "Cordilla Cruise Line"],
    ["Passenger Decks", "11 Decks", "211m Mega Ocean Liner"],
    ["Guest Suites & Cabins", "796 Staterooms", "Up to 1,840 Guests"],
    ["Dining & Club Venues", "9 Venues", "Marquee Theatre, Casino & Pool Bar"],
  ],
  facts: [
    ["Gross Tonnage", "48,563 GT"],
    ["Length Overall", "211 Meters (692 ft)"],
    ["Beam Width", "30.7 Meters (101 ft)"],
    ["Cruising / Max Speed", "21 / 23.5 Knots"],
    ["Guest / Crew Ratio", "1,840 Guests · 650+ Crew"],
    ["Stabilizer Tech", "Twin Hydraulic Active Fins"],
    ["Elevators & Corridors", "9 Panoramic Atrium Lifts"],
    ["Homeport Terminals", "Mumbai · Goa · Kochi · Chennai"],
  ],
  gallery: [
    {
      cat: "ship",
      title: "MV Empress — Full Exterior Ocean Profile",
      tag: "11 Guest Decks · 211m Hull",
      desc: "Flagship ocean liner sailing the Arabian Sea & Bay of Bengal with forward cantilevered suites, illuminated promenade lighting, and stabilized hull engineering.",
      img: IMG("1548574505-5e239809ee19", 1200),
    },
    {
      cat: "ship",
      title: "Deck 11 Observation Bow & Coral Lagoon Approach",
      tag: "Decks 10–11 Forward",
      desc: "Sunlit teak viewing deck and turquoise saltwater resort pool gliding past Lakshadweep reef atolls during calm fair-weather crossings.",
      img: IMG("1573843981267-be1999ff37cd", 1200),
    },
    {
      cat: "ship",
      title: "Midnight Pool Deck Festival & Live Stage",
      tag: "Deck 10 Lido Arena",
      desc: "Open-air concert lighting, live DJ deck parties, and heated Jacuzzi lounges under warm sea stars until 2:00 AM.",
      img: IMG("1566073771259-6a8506099945", 1200),
    },
    {
      cat: "dining",
      title: "Starlight Two-Tier Grand Dining Atrium",
      tag: "Decks 5 & 6 Aft",
      desc: "Dramatic crystal chandelier centerpiece framed by floor-to-ceiling ocean wake glass windows serving curated multi-course coastal and world menus.",
      img: IMG("1582719478250-c89cae4dc85b", 1200),
    },
    {
      cat: "dining",
      title: "The 830-Seat Marquee Broadway Theatre",
      tag: "Decks 5 & 6 Forward",
      desc: "Two-balcony velvet show hall staging international aerial acrobatics, Broadway musicals, comedy illusions & Balle Balle extravaganzas nightly.",
      img: IMG("1520250497591-112f2f40a3f4", 1200),
    },
    {
      cat: "rooms",
      title: "Chairman's Presidential Ocean Balcony Suite",
      tag: "Deck 10 VIP Sanctuary",
      desc: "490 sq. ft. flagship retreat with separate ocean-facing salon lounge, private marble spa bath, and outdoor heated veranda.",
      img: IMG("1540202404-a2f29016b523", 1200),
    },
  ],
  // base = starting fare per guest for Interior Stateroom on this route
  itineraries: [
    {
      id: "weekend",
      tag: "Bestseller Weekend Sail",
      nights: "2 Nights / 3 Days",
      title: "Mumbai → Goa → Mumbai Weekend Ocean Escape",
      ports: "Mumbai (Green Gate) · Mormugao Harbour Goa · High Seas",
      season: "Year-Round · Fri & Wed Departures",
      base: 24653,
      portTags: ["Mumbai", "Goa"],
      points: [
        "Sunset departure past Mumbai South Skyline & Gateway",
        "Full day shore excursion option in North/South Goa",
        "Starlight DJ Pool Deck Party & Marquee Broadway Show",
      ],
      days: [
        [
          "Day 1 · Mumbai Port Embarkation",
          "4:00 PM Check-In · 8:00 PM Sail",
          "Welcome dinner at Starlight Dining, Balle Balle live musical & midnight pool deck party.",
        ],
        [
          "Day 2 · Goa (Mormugao Shore)",
          "9:00 AM Dock · 6:00 PM Sail",
          "Optional Goa heritage & beach club shore tour, returning for Gala Dinner & Casino Lounge.",
        ],
        [
          "Day 3 · Mumbai Disembarkation",
          "8:00 AM Arrival",
          "Ocean-view morning buffet breakfast before priority KAAVYA disembarkation.",
        ],
      ],
    },
    {
      id: "island",
      tag: "Signature Island Circuit",
      nights: "5 Nights / 6 Days",
      title: "Mumbai → Kochi → Lakshadweep Island Expedition",
      ports: "Mumbai · At Sea · Kochi · Kadmat Island · Mumbai",
      season: "Oct – May Fair-Weather Season",
      base: 59685,
      portTags: ["Mumbai", "Kochi", "Lakshadweep"],
      points: [
        "Tender access to Kadmat & Agatti turquoise coral lagoons",
        "Scuba diving, glass-bottom boat & reef kayaking excursions",
        "Two full days at sea with Broadway shows, rock wall & casino",
      ],
    },
    {
      id: "westcoast",
      tag: "Coastal Luxury Transit",
      nights: "3 Nights / 4 Days",
      title: "Goa → Kochi → At Sea West Coast Horizon",
      ports: "Mormugao Goa · Malabar Coast · Bolgatty Kochi",
      season: "Nov – Apr Selected Dates",
      base: 34168,
      portTags: ["Goa", "Kochi"],
      points: [
        "Board directly at Goa or connect back from Kochi backwaters",
        "Curated seafood festival night onboard Essence of India",
        "Golden-hour pool bar sessions along Karnataka & Malabar coast",
      ],
    },
    {
      id: "eastcoast",
      tag: "East Coast Flagship",
      nights: "4 Nights / 5 Days",
      title: "Chennai → Trincomalee / Pondicherry Bay of Bengal Sail",
      ports: "Chennai Port · At Sea · Pondicherry / Sri Lanka Coast · Chennai",
      season: "Jun – Sep Seasonal East Coast",
      base: 46710,
      portTags: ["Chennai"],
      points: [
        "Exclusive East Coast seasonal voyage departing Chennai Port",
        "Uninterrupted Bay of Bengal sunrises from private balconies",
        "International culinary gala & duty-free onboard promenade",
      ],
    },
  ],
  // price = per guest on the Weekend route; other routes scale proportionally
  cabins: [
    {
      id: "interior",
      name: "Interior Stateroom",
      decks: "Decks 4 – 8",
      sub: "Internal Promenade Sanctuary",
      size: "130 sq. ft. · Up to 4 Guests",
      price: 24653,
      img: IMG("1520250497591-112f2f40a3f4", 900),
      features: [
        "Two twin beds convertible to plush Queen bed",
        "Private en-suite marble shower & vanity",
        "24-hour cabin steward & smart climate control",
        "All main-dining meals & Marquee Theatre shows included",
      ],
    },
    {
      id: "oceanview",
      name: "Ocean View Stateroom",
      decks: "Decks 5 – 8",
      sub: "Panoramic Picture Window",
      size: "155 sq. ft. · Up to 4 Guests",
      price: 31573,
      img: IMG("1582719478250-c89cae4dc85b", 900),
      features: [
        "Sealed wide-angle sea-horizon picture window",
        "Convertible twin-to-Queen plush bedding",
        "In-cabin writing desk, safe & flatscreen TV",
        "Priority restaurant seating slots",
      ],
    },
    {
      id: "mini",
      name: "Mini Suite with Ocean Balcony",
      decks: "Decks 9 – 10",
      sub: "Private Open-Air Teak Veranda",
      size: "245 sq. ft. · Up to 3 Guests",
      price: 44980,
      vip: true,
      img: IMG("1566073771259-6a8506099945", 900),
      features: [
        "Private outdoor ocean balcony with loungers",
        "Spacious sofa lounge corner & vanity suite",
        "Complimentary express pier check-in lane",
        "24/7 in-suite dining breakfast service",
      ],
    },
    {
      id: "chairman",
      name: "Chairman's Presidential Ocean Suite",
      decks: "Deck 10 VIP Bow",
      sub: "Floor-to-Ceiling Panoramic Terrace",
      size: "490 sq. ft. · Up to 4 Guests",
      price: 76985,
      vip: true,
      img: IMG("1540202404-a2f29016b523", 900),
      features: [
        "Dedicated 24-hour Butler & Private Concierge",
        "Separate Ocean Living Salon + King Bedroom + Private Jacuzzi Balcony",
        "Complimentary Chef’s Table dining & unlimited beverage credit",
        "Front-row VIP Marquee Theatre box & priority tender boarding",
      ],
    },
  ],
  tour: [
    [
      "01 · Deck 10 Open-Air",
      "Lido Pool Deck",
      "Open-air heated saltwater pool, Aqua Cocktail Bar & sun-lounger promenade",
    ],
    [
      "02 · Deck 5 Midship",
      "Starlight Dining Lounge",
      "Two-tier panoramic marble dining hall, crystal chandelier & live piano corner",
    ],
    [
      "03 · Deck 11 Forward",
      "Sky Observation Deck",
      "Cantilevered 270° glass prow, radar & satellite mast, and brass sea telescopes",
    ],
  ],
  venues: [
    {
      cat: "entertainment",
      name: "The Marquee Theatre (830-Seat)",
      deck: "Decks 5 & 6 Forward",
      desc: "Full-scale Broadway musicals, Balle Balle extravaganzas, aerial acrobatics & illusion shows nightly.",
      time: "Showtimes 7:00 PM & 9:30 PM",
    },
    {
      cat: "entertainment",
      name: "The Pool Deck & Aqua Bar",
      deck: "Deck 10 Lido",
      desc: "Open-air ocean pool, heated jacuzzis & high-energy DJ starlight theme parties under tropical stars.",
      time: "7:00 AM – 2:00 AM",
    },
    {
      cat: "entertainment",
      name: "Oceanfront Gaming Casino & Club",
      deck: "Deck 6 Midship",
      desc: "International roulette, blackjack, poker tournaments & vibrant high-limit VIP rooms in international waters.",
      time: "Opens 1 Hour After Sail",
    },
    {
      cat: "dining",
      name: "Starlight Two-Tier Grand Dining Room",
      deck: "Decks 5 & 6 Aft",
      desc: "Included multi-course Indian regional & Pan-Asian global fine dining with unobstructed wake views.",
      time: "Breakfast · Lunch · Two Dinner Seatings",
    },
    {
      cat: "dining",
      name: "Chopstix & Coastal Grill (Specialty)",
      deck: "Deck 11 Aft",
      desc: "Teppanyaki live cooking, sushi masterclasses & wood-charred Arabian Sea seafood platters.",
      time: "6:30 PM – 11:30 PM",
    },
    {
      cat: "wellness",
      name: "Cordilla Ocean Spa, Gym & Rock Wall",
      deck: "Decks 9 & 11",
      desc: "Ayurvedic sea-breeze massages, ocean-horizon cardio studio & 30ft deck rock-climbing tower.",
      time: "8:00 AM – 9:00 PM",
    },
  ],
};

// ---------- CORDILLA · HERO BANNER ----------
const CORDILLA_HERO = {
  img: IMG("1548574505-5e239809ee19", 1800),
  eyebrow: "India's Premier Ocean Cruise Liner",
  title: "Cordilla Cruise: Sail The Open Seas in Grand Style",
  text: "Dedicated ocean voyages aboard the 11-deck MV Empress connecting Mumbai, Goa, Kochi, Lakshadweep's turquoise atolls, and Chennai — complete with Broadway shows, illuminated Lido pool deck parties, specialty gastronomy, and ocean-balcony suites.",
};

// ---------- CORDILLA · 11-DECK DIRECTORY ----------
const CORDILLA_DECKS = [
  {
    tab: "Deck 11",
    title: "Sky Observation, Wellness & Rock Wall Deck",
    sub: "Public Promenade & Observation Wing",
    desc: "Highest panoramic vantage point featuring coastal brass sighting telescopes, sunrise yoga mats, specialty grill dining, Ayurvedic ocean spa, and radar mast.",
    items: [
      "Forward Sky Observation Bow",
      "Chopstix & Coastal Grill",
      "Cordilla Ocean Spa & Horizon Gym",
      "30ft Rock Climbing Wall",
    ],
  },
  {
    tab: "Deck 10",
    title: "Lido Pool Arena & VIP Suites",
    sub: "Open-Air Resort Deck",
    desc: "Heated saltwater resort pool, twin jacuzzis, Aqua Cocktail Bar and the live DJ stage — plus the Chairman's Presidential Suites and Mini Suites at the bow.",
    items: [
      "Turquoise Resort Pool & Twin Jacuzzis",
      "Aqua Cocktail Bar",
      "Midnight Pool Deck Stage",
      "Chairman's Presidential Ocean Suites",
    ],
  },
  {
    tab: "Deck 9",
    title: "Balcony Suites & Spa Wing",
    sub: "Private Veranda Corridor",
    desc: "Mini Suites with private teak ocean balconies, express pier check-in lounge and the lower spa & treatment rooms.",
    items: [
      "Mini Suites with Ocean Balcony",
      "Ayurvedic Treatment Rooms",
      "Suite Guest Lounge",
    ],
  },
  {
    tab: "Deck 6",
    title: "Casino, Club & Theatre Balcony",
    sub: "Entertainment Midship",
    desc: "International gaming casino and club, upper balcony of the Marquee Theatre and the upper tier of the Starlight Dining Room.",
    items: [
      "Oceanfront Gaming Casino & Club",
      "Marquee Theatre Upper Balcony",
      "Starlight Dining Upper Tier",
    ],
  },
  {
    tab: "Deck 5",
    title: "Marquee Theatre & Starlight Dining",
    sub: "Grand Atrium Level",
    desc: "The 830-seat Marquee Broadway Theatre forward, the two-tier Starlight Grand Dining Atrium aft, and the guest services atrium.",
    items: [
      "The 830-Seat Marquee Theatre",
      "Starlight Two-Tier Grand Dining Atrium",
      "Guest Services & Shore Excursion Desk",
    ],
  },
  {
    tab: "Decks 4 & 7–8",
    title: "Interior & Ocean View Staterooms",
    sub: "Guest Accommodation Decks",
    desc: "Interior Staterooms and Ocean View Staterooms with picture windows, served by 24-hour cabin stewards and panoramic atrium lifts.",
    items: [
      "Interior Staterooms (Decks 4–8)",
      "Ocean View Staterooms (Decks 5–8)",
      "9 Panoramic Atrium Lifts",
    ],
  },
];

// ---------- CORDILLA · INTERACTIVE ROUTE CHART ----------
// type: port | landmark | resort. lat / lon place the marker on the map.
const CRUISE_SPOTS = [
  {
    name: "Mumbai",
    type: "port",
    lat: 18.94,
    lon: 72.84,
    info: "Green Gate Cruise Terminal · Homeport",
    schedule: "4:00 PM Check-In · 8:00 PM Sail",
    excursions: [
      "Gateway of India & Colaba heritage walk",
      "Marine Drive sunset drive",
    ],
  },
  {
    name: "Goa",
    type: "port",
    lat: 15.41,
    lon: 73.8,
    info: "Mormugao Harbour · Alongside Berth",
    schedule: "9:00 AM Dock · 6:00 PM Sail",
    excursions: [
      "Old Goa heritage & Basilica tour",
      "North Goa beach club day",
    ],
  },
  {
    name: "Kochi",
    type: "port",
    lat: 9.97,
    lon: 76.27,
    info: "Bolgatty / Ernakulam Wharf · Homeport",
    schedule: "Morning Embark · Evening Sail",
    excursions: [
      "Fort Kochi Chinese nets & spice market",
      "Backwater houseboat half-day",
    ],
  },
  {
    name: "Lakshadweep",
    type: "port",
    lat: 10.98,
    lon: 72.48,
    info: "Outer Reef Anchorage · Express High-Speed Tender Boats",
    schedule: "7:30 AM Anchor · 5:30 PM Offshore Sail",
    excursions: [
      "Coral Reef Scuba & Snorkeling",
      "Glass-Bottom Lagoon Safari",
      "Kadmat White-Sand Kayaking",
    ],
  },
  {
    name: "Chennai",
    type: "port",
    lat: 13.08,
    lon: 80.29,
    info: "Chennai Port Cruise Terminal · Homeport",
    schedule: "Evening Embark · Night Sail",
    excursions: ["Marina Beach & Mylapore temple walk"],
  },
  {
    name: "Pondicherry",
    type: "port",
    lat: 11.93,
    lon: 79.83,
    info: "Offshore Anchorage · Tender Transfer",
    schedule: "8:00 AM Anchor · 5:00 PM Sail",
    excursions: ["French Quarter promenade walk", "Auroville visit"],
  },
  {
    name: "Trincomalee",
    type: "port",
    lat: 8.57,
    lon: 81.23,
    info: "Trincomalee Harbour · Sri Lanka",
    schedule: "Day Call · Seasonal",
    excursions: ["Nilaveli beach & Pigeon Island snorkel"],
  },
  {
    name: "Minicoy",
    type: "landmark",
    lat: 8.28,
    lon: 73.05,
    note: "Lighthouse island · scenic sail-past",
  },
  {
    name: "Gateway of India",
    type: "landmark",
    lat: 18.92,
    lon: 72.83,
    note: "Major Landmark · Mumbai harbourfront",
  },
  {
    name: "Basilica of Bom Jesus",
    type: "landmark",
    lat: 15.5,
    lon: 73.91,
    note: "UNESCO heritage · Old Goa",
  },
  {
    name: "Fort Kochi Chinese Fishing Nets",
    type: "landmark",
    lat: 9.97,
    lon: 76.24,
    note: "Major Landmark · Fort Kochi",
  },
  {
    name: "Bangaram Atoll Turquoise Lagoon",
    type: "landmark",
    lat: 10.94,
    lon: 72.28,
    note: "Major Landmark · 20 mins by high-speed tender boat",
  },
  {
    name: "Agatti Emerald Sandbank Point",
    type: "landmark",
    lat: 10.86,
    lon: 72.19,
    note: "Major Landmark · 25 mins fast tender transfer",
  },
  {
    name: "Taj Fort Aguada Resort",
    type: "resort",
    lat: 15.49,
    lon: 73.77,
    note: "Partner Luxury Resort · North Goa",
  },
  {
    name: "W Goa — Vagator Cliff",
    type: "resort",
    lat: 15.6,
    lon: 73.74,
    note: "Partner Luxury Resort · Vagator",
  },
  {
    name: "Kadmat Coral Sanctuary Resort",
    type: "resort",
    lat: 11.22,
    lon: 72.78,
    note: "Partner Luxury Resort · 15 mins tender from outer reef anchorage",
  },
  {
    name: "Taj Malabar Resort & Spa",
    type: "resort",
    lat: 9.97,
    lon: 76.26,
    note: "Partner Luxury Resort · Willingdon Island",
  },
  {
    name: "Grand Hyatt Kochi Bolgatty",
    type: "resort",
    lat: 10.0,
    lon: 76.27,
    note: "Partner Luxury Resort · Bolgatty Island",
  },
];

// path = list of [lat, lon] points the ship follows (include sea points so it stays off land)
// stops = port names in order. legs = nautical miles for each leg. fare = which sailing (0-3) the Fare Calculator opens.
const CRUISE_ROUTES = [
  {
    name: "Kochi → Lakshadweep → Goa",
    distance: "548 NM",
    type: "3–4 Nights Coastal Coral Route",
    stops: ["Kochi", "Lakshadweep", "Goa"],
    legs: [242, 306],
    fare: 2,
    path: [
      [9.97, 76.27],
      [9.9, 75.6],
      [10.4, 73.6],
      [10.98, 72.48],
      [12.4, 72.6],
      [14.2, 73.2],
      [15.41, 73.8],
    ],
  },
  {
    name: "Mumbai → Kochi → Lakshadweep",
    distance: "≈ 900 NM",
    type: "5 Nights Island Expedition",
    stops: ["Mumbai", "Kochi", "Lakshadweep"],
    legs: [580, 242],
    fare: 1,
    path: [
      [18.94, 72.84],
      [17.5, 72.6],
      [15.0, 73.3],
      [12.5, 74.3],
      [10.6, 75.6],
      [9.97, 76.27],
      [9.9, 75.6],
      [10.4, 73.6],
      [10.98, 72.48],
    ],
  },
  {
    name: "Mumbai → Goa → Mumbai",
    distance: "≈ 520 NM",
    type: "2 Nights Weekend Escape",
    stops: ["Mumbai", "Goa", "Mumbai"],
    legs: [260, 260],
    fare: 0,
    path: [
      [18.94, 72.84],
      [17.6, 72.55],
      [16.3, 73.0],
      [15.41, 73.8],
      [16.0, 72.6],
      [17.6, 72.4],
      [18.94, 72.84],
    ],
  },
  {
    name: "Chennai → Pondicherry → Trincomalee",
    distance: "≈ 330 NM",
    type: "4 Nights East Coast Flagship",
    stops: ["Chennai", "Pondicherry", "Trincomalee"],
    legs: [85, 245],
    fare: 3,
    path: [
      [13.08, 80.29],
      [12.4, 80.5],
      [11.93, 79.95],
      [10.6, 80.6],
      [9.3, 81.4],
      [8.57, 81.23],
    ],
  },
];

// ---------- 3D STATEROOM WALKTHROUGH ----------
const STATEROOM_3D = {
  suites: [
    {
      id: "mini",
      name: "Mini Balcony Suite",
      title: "Walk Inside Mini Suite with Ocean Balcony",
      size: "245 sq. ft. · Open-Air Teak Veranda",
      width: 7,
    },
    {
      id: "chairman",
      name: "Chairman Suite (Jacuzzi)",
      title: "Walk Inside Chairman's Presidential Ocean Suite",
      size: "490 sq. ft. · Private Jacuzzi Balcony",
      width: 11,
    },
  ],
  stops: [
    {
      name: "1. Living Salon",
      label: "Ocean Living Salon",
      desc: 'Step into the private reception salon dressed in smoked oak, velvet L-shaped lounge seating, champagne cooler bar & 55" wall theater.',
    },
    {
      name: "2. King Bedroom",
      label: "King Bedroom",
      desc: "Signature oceanfront King Cloud Bed facing the panoramic glass wall, fluted oak headboard and blackout sheers.",
    },
    {
      name: "3. Marble Bath",
      label: "Marble Bath",
      desc: "Freestanding marble soaking tub, rain shower and double vanity in brushed champagne brass.",
    },
    {
      name: "4. Ocean Veranda",
      label: "Ocean Veranda",
      desc: "Private open-air teak veranda with sun loungers — the Chairman Suite adds a private jacuzzi.",
    },
  ],
  hotspots: [
    {
      name: "24-Hour Butler Pantry & Champagne Bar",
      tag: "Dedicated Butler Service",
      finish: "Brushed Champagne Brass & Fluted Oak",
      desc: "Stocked daily with chilled vintage sparkling wine, artisanal snacks and complimentary in-suite culinary delivery.",
    },
    {
      name: "Triple-Track Panoramic Sliding Glass Wall",
      tag: "Ocean Architecture",
      finish: "Low-Iron Glass & Satin Bronze Frames",
      desc: "Floor-to-ceiling sliding glass that opens the whole salon onto the sea.",
    },
    {
      name: "Signature Oceanfront King Cloud Bed",
      tag: "Sleep Sanctuary",
      finish: "Egyptian Cotton & Fluted Oak Headboard",
      desc: "King bed angled to wake up facing the horizon.",
    },
    {
      name: "Acoustic Sofa Lounge",
      tag: "Living Salon",
      finish: "Velvet & Smoked Oak",
      desc: 'L-shaped velvet lounge with acoustic panels and 55" wall theater.',
    },
    {
      name: "Ocean Veranda",
      tag: "Open-Air Teak Deck",
      finish: "Burma Teak & Glass Balustrade",
      desc: "Private teak veranda with loungers and side tables.",
    },
    {
      name: "Marble Soaking Tub",
      tag: "Spa Bath",
      finish: "Makrana Marble",
      desc: "Freestanding soaking tub beside the rain shower.",
    },
    {
      name: "Private Jacuzzi",
      tag: "Chairman Suite Only",
      finish: "Heated Saltwater",
      desc: "Heated jacuzzi on the Chairman's balcony.",
    },
  ],
};

// ---------- 360° SHIP VIRTUAL TOUR ----------
const SHIP_TOUR_3D = [
  {
    id: "lido",
    deck: "01 · Deck 10 Open-Air",
    name: "Lido Pool Deck",
    short:
      "Open-air heated saltwater pool, Aqua Cocktail Bar & sun-lounger promenade",
    infoTag: "Deck 10 Center Lido · Temperature Regulated",
    infoTitle: "Turquoise Resort Pool & Twin Jacuzzis",
    infoText:
      "Begin above the main saltwater pool framed by Burma-teak walkways, sun cabanas, and glowing turquoise evening optics.",
  },
  {
    id: "dining",
    deck: "02 · Deck 5 Midship",
    name: "Starlight Dining Lounge",
    short:
      "Two-tier panoramic marble dining hall, crystal chandelier & live piano corner",
    infoTag: "Deck 5 Midship · Two-Tier Atrium",
    infoTitle: "Starlight Grand Dining Lounge",
    infoText:
      "Crystal chandelier centerpiece, round banquettes and floor-to-ceiling ocean wake windows. Multi-course coastal and world menus every evening.",
  },
  {
    id: "sky",
    deck: "03 · Deck 11 Forward",
    name: "Sky Observation Deck",
    short:
      "Cantilevered 270° glass prow, radar & satellite mast, and brass sea telescopes",
    infoTag: "Deck 11 Forward · Highest Point",
    infoTitle: "Sky Observation Bow",
    infoText:
      "A cantilevered glass prow with brass sea telescopes, sunrise yoga mats and the radar & satellite mast above.",
  },
];

// ---------- HOTELS · 10% LESS THAN OTA ----------
// KAAVYA rate is calculated automatically = lowest OTA × 0.9
const HOTELS = [
  {
    name: "The St. Regis Bora Bora Overwater Estate",
    loc: "Motu Ome’e, Bora Bora",
    cat: "overwater",
    badge: "10% Price Guarantee",
    room: "Overwater Royal Otemanu Villa with Private Lagoon Pool",
    mmt: 185975,
    agoda: 180785,
    app: 183380,
    perks: [
      "Guaranteed 10% Discount below MakeMyTrip & Agoda",
      "Signature St. Regis 24-Hour Butler Service & Champagne Sabering",
    ],
    img: IMG("1514282401047-d79a71a590e8", 900),
  },
  {
    name: "Aman Tokyo & Imperial Garden Pavilions",
    loc: "Otemachi, Chiyoda-ku, Tokyo",
    cat: "sky",
    badge: "Ultra Luxury",
    room: "Aman Sky Suite with Mt. Fuji & Imperial Palace Vistas",
    mmt: 166080,
    agoda: 160025,
    app: 162620,
    perks: [
      "Guaranteed 10% Direct Rate below Agoda & MakeMyTrip",
      "Private Tea Ceremony with Master in Wasabi Courtyard",
    ],
    img: IMG("1520250497591-112f2f40a3f4", 900),
  },
  {
    name: "Atlantis The Royal & Celestial Suites",
    loc: "Palm Jumeirah, Dubai",
    cat: "sky",
    badge: "Member Top Pick",
    room: "Sky Pool Penthouse with Arabian Gulf & Marina Panoramas",
    mmt: 160025,
    agoda: 154835,
    app: 157430,
    perks: [
      "Guaranteed 10% Rate Advantage vs MakeMyTrip & Agoda",
      "Complimentary Rolls-Royce Phantom Airport Chauffeur",
    ],
    img: IMG("1512453979798-5ea266f8880c", 900),
  },
  {
    name: "Le Sirenuse & Positano Cliffside Palazzo",
    loc: "Positano, Salerno",
    cat: "overwater",
    badge: "Romantic Icon",
    room: "Sea View Suite with Private Terracotta Terrace",
    mmt: 145320,
    agoda: 140130,
    app: 142725,
    perks: [
      "Guaranteed 10% Rate Savings vs MakeMyTrip & Agoda",
      "Complimentary Riva Speedboat Morning Excursion to Capri",
    ],
    img: IMG("1566073771259-6a8506099945", 900),
  },
  {
    name: "The Kaavya Azure Atoll Reserve",
    loc: "North Malé Atoll, Maldives",
    cat: "overwater",
    badge: "10% Price Guarantee",
    room: "Sunset Ocean Overwater Pool Sanctuary (320 sq m)",
    mmt: 136670,
    agoda: 131480,
    app: 134940,
    perks: [
      "Guaranteed 10% Less than lowest MakeMyTrip & Agoda rates",
      "Complimentary Round-Trip VIP Seaplane Transfers ($880 value)",
    ],
    img: IMG("1540202404-a2f29016b523", 900),
  },
  {
    name: "Mandapa Reserve & Ayung River Villas",
    loc: "Ubud, Gianyar",
    cat: "jungle",
    badge: "10% Price Guarantee",
    room: "Reserve Two-Bedroom Pool Villa overlooking Rice Terraces",
    mmt: 115910,
    agoda: 110720,
    app: 113315,
    perks: [
      "Guaranteed 10% Rate Reduction below Agoda & MakeMyTrip",
      "Dedicated Patih (Personal Balinese Butler)",
    ],
    img: IMG("1582719478250-c89cae4dc85b", 900),
  },
  {
    name: "The Chedi & Alpine Chalet Sanctuary",
    loc: "Andermatt, Uri",
    cat: "alpine",
    badge: "Winter Sanctuary",
    room: "Gemsstock Deluxe Mountain Suite with Open Fireplace",
    mmt: 111585,
    agoda: 107260,
    app: 110288,
    perks: [
      "Guaranteed 10% Direct Rate below Agoda & MakeMyTrip",
      "Complimentary Glacier Express 1st-Class Rail Pass",
    ],
    img: IMG("1531366936337-7c912a4589a7", 900),
  },
  {
    name: "Taj Lake Palace & Royal Island Pavilion",
    loc: "Lake Pichola, Udaipur",
    cat: "palace",
    badge: "Heritage Jewel",
    room: "Grand Royal Lake View Suite with Jharokha Balcony",
    mmt: 99475,
    agoda: 102935,
    app: 102070,
    perks: [
      "Guaranteed 10% Rate Savings vs MakeMyTrip & Apps",
      "Royal Ceremonial Arrival by Private Solar Boat",
    ],
    img: IMG("1599661046289-e31897846e41", 900),
  },
];
const HOTEL_TABS = [
  ["all", "All"],
  ["overwater", "Overwater & Beach"],
  ["palace", "Royal Palaces"],
  ["alpine", "Alpine Chalets"],
  ["sky", "Sky Penthouse Suites"],
  ["jungle", "Jungle Estates"],
];
const OTA_BENEFITS = [
  ["10% Less Than Lowest OTA", "Beat MakeMyTrip & Agoda guaranteed"],
  ["VIP Transfers Included", "Seaplane, speedboats & private chauffeurs"],
  ["Champagne Breakfasts", "Floating in-villa & Michelin-level dining"],
  ["24/7 Dedicated Butler", "Personal concierge from arrival to departure"],
];
const PRICE_POLICY =
  "If you discover a verified public price for the identical villa, room category, and booking dates on MakeMyTrip, Agoda, or the hotel's proprietary brand mobile app that is lower than our baseline, KAAVYA GROUPS will immediately honour that lower rate and apply an additional 10% discount alongside all VIP member inclusions and airport transfers.";

// ---------- SIGNATURE ARCHITECTURE ----------
const ARCHITECTURE = {
  properties: [
    {
      grade: "5-Star Luxury",
      name: "Azure Atoll Overwater Sanctuary",
      loc: "North Malé Atoll, Maldives",
      size: "280 m² (3,010 sq ft)",
      img: IMG("1514282401047-d79a71a590e8", 1400),
    },
    {
      grade: "5-Star Platinum",
      name: "Matterhorn Alpine Grand Chalet",
      loc: "Zermatt, Swiss Alps",
      size: "Exclusive Chalet Estate",
      img: IMG("1531366936337-7c912a4589a7", 1400),
    },
    {
      grade: "7-Star Ultra-Luxury",
      name: "Grand Horizon Marina Sail Tower",
      loc: "Dubai Marina & Palm Jumeirah, UAE",
      size: "Sky Penthouse Collection",
      img: IMG("1512453979798-5ea266f8880c", 1400),
    },
    {
      grade: "5-Star Royal Palace",
      name: "Lake Pichola Royal Heritage Palace",
      loc: "Udaipur, Rajasthan, India",
      size: "Heritage Royal Suites",
      img: IMG("1599661046289-e31897846e41", 1400),
    },
  ],
  vantage: [
    [
      "Pool Terrace",
      "Cantilevered Infinity Plunge Pool",
      "Maldives overwater infinity plunge pool terrace extending toward the turquoise lagoon horizon",
      IMG("1573843981267-be1999ff37cd", 900),
    ],
    [
      "Kitchenette & Salon",
      "Private Chef Pantry & Champagne Salon",
      "Calacatta gold veined marble champagne bar island and bouclé salon overlooking turquoise sea",
      IMG("1582719478250-c89cae4dc85b", 900),
    ],
    [
      "Master Sanctuary",
      "Floating Teak Canopy Suite",
      "King ocean-facing bedroom sanctuary framed with natural teak joinery and open balcony doors",
      IMG("1520250497591-112f2f40a3f4", 900),
    ],
    [
      "Spa Alcove",
      "Makrana Sculpted Soaking Bath",
      "Freestanding Makrana white marble soaking tub on teak grating opening straight onto the coral lagoon",
      IMG("1566073771259-6a8506099945", 900),
    ],
    [
      "Sundeck",
      "Lagoon Marine Observation Floor",
      "Oiled coastal teak sundeck terrace and shallow reflection pool looking across the tropical shore",
      IMG("1540202404-a2f29016b523", 900),
    ],
  ],
  furnishings: [
    "King-size floating teak canopy bed with fine Egyptian cotton linen",
    "Sunken glass ocean-view living salon with champagne cocktail bar",
    "Freestanding artisan white marble soaking tub over glass floor",
    "Cantilevered private infinity plunge pool with acrylic glass horizon wall",
  ],
};

// ---------- GALLERY ----------
const GALLERY = [
  {
    cat: "overwater",
    title: "Azure Atoll Overwater Sanctuaries",
    tag: "Beachfront Villas & Lagoon Escapes",
    loc: "North Malé Atoll, Maldives",
    desc: "Private teakwood boardwalks extending over bioluminescent coral lagoons at twilight.",
    img: IMG("1514282401047-d79a71a590e8", 1600),
  },
  {
    cat: "alpine",
    title: "Pine Crest Swiss Chalet",
    tag: "Mountain Retreats & Heli-Skiing",
    loc: "Zermatt, Swiss Alps",
    desc: "Steaming outdoor infinity cedar hot tub overlooking snow-draped pine ridges and the Matterhorn.",
    img: IMG("1531366936337-7c912a4589a7", 1600),
  },
  {
    cat: "yacht",
    title: "Superyacht Charter AURA",
    tag: "Private Yacht Expeditions",
    loc: "Amalfi Coast & Capri, Italy",
    desc: "130ft private motor yacht anchored in azure Mediterranean coves with chilled champagne service.",
    img: IMG("1566073771259-6a8506099945", 1600),
  },
  {
    cat: "palace",
    title: "Royal Lake Palace Heritage Estate",
    tag: "Heritage Palaces & Royal Living",
    loc: "Udaipur, Rajasthan, India",
    desc: "Hand-carved white marble palace floating on Lake Pichola illuminated by warm royal lamps.",
    img: IMG("1599661046289-e31897846e41", 1600),
  },
  {
    cat: "dubai",
    title: "Marina Sky Duplexes & Towers",
    tag: "Urban Glamour & Desert Safaris",
    loc: "Dubai Marina, UAE",
    desc: "Evening marina cruises and penthouse views across avant-garde gulf skylines.",
    img: IMG("1512453979798-5ea266f8880c", 1600),
  },
  {
    cat: "overwater",
    title: "Private Ocean Pavilion Breakfast",
    tag: "Honeymoon & Romantic Solitude",
    loc: "Koh Samui, Thailand",
    desc: "Dawn champagne service and tropical botanical fruits on an intimate overwater terrace.",
    img: IMG("1540202404-a2f29016b523", 1600),
  },
  {
    cat: "yacht",
    title: "Neffidity Cruise — Kerala Day Party",
    tag: "Neffidity Day Party Cruise",
    loc: "Kochi Backwaters, Kerala",
    desc: "135ft tri-deck cruiser sailing palm-lined Kerala backwaters with sky-deck plunge pool & live DJ.",
    img: IMG("1602216056096-3b40cc0c9944", 1600),
  },
  {
    cat: "yacht",
    title: "Neffidity Cruise — Kerala Night Party",
    tag: "Neffidity Night Party Cruise",
    loc: "Bolgatty & Kochi Harbour, Kerala",
    desc: "Illuminated emerald-gold sky club gliding across tranquil Kochi waters with concert lasers.",
    img: IMG("1582719478250-c89cae4dc85b", 1600),
  },
  {
    cat: "yacht",
    title: "Neffidity Cruise — Goa Day Party",
    tag: "Neffidity Day Party Cruise",
    loc: "Fort Aguada & Candolim Bay, Goa",
    desc: "Sun-soaked champagne pool party, four-poster cabanas & Ibiza sax sessions off North Goa.",
    img: IMG("1512343879784-a960bf40e7f2", 1600),
  },
  {
    cat: "yacht",
    title: "Neffidity Cruise — Goa Night Party",
    tag: "Neffidity Night Party Cruise",
    loc: "Mandovi Bay & Panjim Coast, Goa",
    desc: "Open-air floating superclub with sparkler VIP cabanas and glowing Mandovi skyline views until 2 AM.",
    img: IMG("1573843981267-be1999ff37cd", 1600),
  },
];
const GALLERY_TABS = [
  ["all", "All Portfolio"],
  ["overwater", "Overwater Villas"],
  ["alpine", "Alpine Chalets"],
  ["yacht", "Private Yachts"],
  ["palace", "Royal Palaces"],
  ["dubai", "Dubai Marina"],
];

// ---------- WHY ELARIS ----------
const PILLARS = [
  [
    "Personalized Holiday Experiences",
    "Every itinerary is customized to your personal pace, culinary preferences, and passion points. No cookie-cutter packages—only tailor-made journeys.",
    "100% Bespoke",
    "Curated by Travel Directors",
  ],
  [
    "Premium Hospitality Standards",
    "We partner exclusively with verified five-star international resorts, historic palazzos, and luxury villa estates audited for privacy, gastronomy, and service.",
    "5-Star Platinum",
    "Hand-inspected properties",
  ],
  [
    "Dedicated Travel Assistance",
    "From the moment your plane takes off until you return home, your dedicated 24/7 Holiday Director oversees flights, transfers, reservations, and special requests.",
    "24/7/365",
    "Round-the-clock Concierge",
  ],
  [
    "Exceptional Destinations",
    "Global presence spanning the Indian Ocean, Middle East, Europe, Swiss Alps, and Southeast Asia with insider VIP access unavailable to standard travelers.",
    "9+ Hubs",
    "Global Destination Centers",
  ],
  [
    "Customer-Focused Services",
    "Transparent pricing, guaranteed dates, flexible rebooking policies, and bespoke membership credits designed with long-term trust as our highest currency.",
    "98.6%",
    "Member Retention & Satisfaction",
  ],
];

// ---------- TESTIMONIALS (add real client stories here) ----------
const TESTIMONIALS = [
  {
    quote:
      "Our 10-day Swiss Alps chalet stay coordinated by KAAVYA GROUPS was beyond anything we imagined. The helicopter arrival in Zermatt and our private ski guide made our family holiday seamless and truly unforgettable.",
    name: "Rajesh & Sunita Mehra",
    role: "Managing Director, Horizon Global Logistics",
    meta: "Mumbai & London · Swiss Alps Luxury Chalet Journey",
  },
];

// ---------- SOCIAL ----------
const SOCIAL = [
  ["LinkedIn", "ELARIS · KAAVYA GROUPS", "4.6K", "#"],
  ["Instagram", "@kaavyagroups", "11.6K", "https://instagram.com/kaavyagroups"],
  ["Facebook", "ELARIS × KAAVYA GROUPS", "6.2K", "#"],
];
