export interface Tour {
  id: string;
  slug: string;
  title: string;
  category: "wilpattu" | "round-tour" | "minneriya" | "trincomalee" | "habarana" | "day-tour" | "anuradhapura";
  days: number;
  nights: number;
  price: string;
  priceNote?: string;
  image: string;
  highlights: string[];
  description: string;
  itinerary: { day: number; title: string; description: string }[];
  badge?: string;
}

export const tours: Tour[] = [

  // ── WILPATTU ────────────────────────────────────────────────────
  {
    id: "wt-1", slug: "wilpattu-1-day-safari", category: "wilpattu",
    title: "1 Day Wilpattu Safari",
    days: 1, nights: 0,
    price: "$85",
    priceNote: "per person",
    image: "/images/leopard-walking.jpeg",
    highlights: ["Full day jeep safari", "Spot leopards, elephants and sloth bears", "Expert naturalist guide", "Entrance fees included"],
    description: "Experience the raw wilderness of Wilpattu National Park, Sri Lanka largest national park and home to the highest density of leopards in the country.",
    badge: "Popular",
    itinerary: [
      { day: 1, title: "Wilpattu Full Day Safari", description: "Early morning pick-up. Morning game drive through Wilpattu. Packed lunch in the jungle. Afternoon safari session. Return by evening." },
    ],
  },
  {
    id: "wt-2", slug: "wilpattu-2-day-safari", category: "wilpattu",
    title: "2 Days Wilpattu Safari",
    days: 2, nights: 1,
    price: "$165",
    priceNote: "per person",
    image: "/images/MinneriyaSafari.jpg",
    highlights: ["3 game drives - dawn, dusk and morning", "Overnight jungle lodge", "Leopard tracking experience", "Bird watching and nature walk"],
    description: "Two days immersed in Wilpattu untouched wilderness. Three separate game drives dramatically increase your chances of spotting the elusive Sri Lankan leopard.",
    badge: "Best Value",
    itinerary: [
      { day: 1, title: "Arrival and Afternoon Safari", description: "Pick-up from hotel. Check-in at jungle lodge. Afternoon game drive. Sundowner at park boundary. Dinner and overnight at lodge." },
      { day: 2, title: "Dawn Game Drive and Departure", description: "Pre-dawn game drive for leopard sightings. Breakfast at lodge. Final morning safari. Depart by midday." },
    ],
  },
  {
    id: "wt-3", slug: "wilpattu-3-day-safari-package", category: "wilpattu",
    title: "3 Days Wilpattu and Anuradhapura",
    days: 3, nights: 2,
    price: "$245",
    priceNote: "per person",
    image: "/images/anuradhapura-sunset.jpeg",
    highlights: ["4 game drives in Wilpattu", "Anuradhapura ancient city tour", "Luxury tented camp stay", "Dedicated wildlife guide"],
    description: "Combine Wilpattu legendary leopard territory with the UNESCO World Heritage city of Anuradhapura, one of the oldest inhabited cities in the world.",
    badge: "Top Pick",
    itinerary: [
      { day: 1, title: "Colombo to Wilpattu", description: "Depart Colombo. Evening safari through the iconic villus. Dinner and overnight at tented camp." },
      { day: 2, title: "Full Day Wilpattu Safari", description: "Pre-dawn game drive. Breakfast in camp. Late morning safari. Afternoon rest. Sundowner safari. Campfire dinner." },
      { day: 3, title: "Anuradhapura and Return", description: "Morning safari. Depart for Anuradhapura. Visit Ruwanwelisaya, Sri Maha Bodhi and Jetavanarama. Return to Colombo by evening." },
    ],
  },

  // ── MINNERIYA ───────────────────────────────────────────────────
  {
    id: "mn-1", slug: "minneriya-1-day-safari", category: "minneriya",
    title: "1 Day Minneriya Safari",
    days: 1, nights: 0,
    price: "$75",
    priceNote: "per person",
    image: "https://images.unsplash.com/photo-1564760055775-d63b17a55c44?w=800&q=80",
    highlights: ["The Gathering - hundreds of elephants", "Expert wildlife guide", "Afternoon game drive", "Park entrance fees included"],
    description: "Witness one of nature greatest wildlife spectacles - The Gathering at Minneriya. Between June and October, hundreds of Sri Lankan elephants converge on the ancient Minneriya tank.",
    badge: "Seasonal",
    itinerary: [
      { day: 1, title: "Minneriya Elephant Safari", description: "Morning departure. Afternoon game drive during peak elephant gathering hours. Return by evening." },
    ],
  },
  {
    id: "mn-2", slug: "minneriya-2-day-cultural", category: "minneriya",
    title: "2 Days Minneriya and Sigiriya",
    days: 2, nights: 1,
    price: "$185",
    priceNote: "per person",
    image: "/images/habarana-srilanka.jpg",
    highlights: ["Minneriya elephant gathering", "Sigiriya rock fortress climb", "Dambulla cave temples", "Overnight cultural triangle hotel"],
    description: "Watch hundreds of elephants gather at Minneriya then climb the magnificent Sigiriya rock fortress — two of Sri Lanka most iconic experiences in two incredible days.",
    badge: "Best Combo",
    itinerary: [
      { day: 1, title: "Minneriya Safari and Sigiriya", description: "Depart early. Afternoon Minneriya elephant safari. Evening drive to Sigiriya. Overnight at hotel." },
      { day: 2, title: "Sigiriya Climb and Dambulla", description: "Early morning Sigiriya rock fortress climb. Visit Dambulla golden cave temple. Return or continue tour." },
    ],
  },
  {
    id: "mn-3", slug: "minneriya-3-day-wildlife", category: "minneriya",
    title: "3 Days Minneriya Wildlife Tour",
    days: 3, nights: 2,
    price: "$295",
    priceNote: "per person",
    image: "/images/minneriya-nationalPark.jpg",
    highlights: ["Minneriya and Kaudulla safari", "Sigiriya, Polonnaruwa and Dambulla", "Village cycling experience", "Authentic Sri Lankan cooking class"],
    description: "Three days deep in the heart of the Cultural Triangle. Two national parks, three UNESCO World Heritage sites, and authentic village experiences.",
    badge: "Top Pick",
    itinerary: [
      { day: 1, title: "Colombo to Minneriya", description: "Depart Colombo. Afternoon Minneriya elephant gathering safari. Overnight cultural triangle." },
      { day: 2, title: "Sigiriya and Polonnaruwa", description: "Sigiriya rock climb at sunrise. Polonnaruwa ancient city by bicycle. Evening at leisure." },
      { day: 3, title: "Kaudulla Safari and Return", description: "Morning Kaudulla National Park safari. Village tour. Return Colombo." },
    ],
  },

  // ── TRINCOMALEE ─────────────────────────────────────────────────
  {
    id: "tr-1", slug: "trincomalee-day-tour", category: "trincomalee",
    title: "1 Day Trincomalee Beach Tour",
    days: 1, nights: 0,
    price: "$90",
    priceNote: "per person",
    image: "/images/beach-nilaveli.jpeg",
    highlights: ["Nilaveli and Uppuveli beaches", "Koneswaram Temple visit", "Fort Frederick exploration", "Swimming in crystal clear water"],
    description: "Discover the unspoiled east coast paradise of Trincomalee. Crystal-clear turquoise waters, pristine white sand beaches, and ancient Hindu temples perched on ocean cliffs.",
    itinerary: [
      { day: 1, title: "Trincomalee Highlights", description: "Early morning departure. Koneswaram Temple on Swami Rock. Fort Frederick. Nilaveli beach swim and lunch. Return by evening." },
    ],
  },
  {
    id: "tr-2", slug: "trincomalee-whale-watching", category: "trincomalee",
    title: "2 Days Trincomalee and Whale Watching",
    days: 2, nights: 1,
    price: "$210",
    priceNote: "per person",
    image: "/images/whale.jpg",
    highlights: ["Blue whale and sperm whale watching", "Pigeon Island snorkeling", "Nilaveli beach stay", "Koneswaram Temple sunset"],
    description: "Trincomalee sits on one of the world best whale watching routes. Blue whales and sperm whales migrate close to shore between May and October.",
    badge: "Seasonal",
    itinerary: [
      { day: 1, title: "Arrival and Beach Exploration", description: "Travel to Trincomalee. Koneswaram Temple. Uppuveli beach. Sunset dinner by the sea. Overnight Nilaveli." },
      { day: 2, title: "Whale Watching and Pigeon Island", description: "Early morning whale watching boat trip. Pigeon Island snorkeling tour. Return to Colombo." },
    ],
  },
  {
    id: "tr-3", slug: "trincomalee-3-day-east-coast", category: "trincomalee",
    title: "3 Days East Coast Paradise",
    days: 3, nights: 2,
    price: "$350",
    priceNote: "per person",
    image: "/images/East-Coast-Paradise.jpg",
    highlights: ["Whale and dolphin watching", "Pigeon Island snorkeling", "Trincomalee temples and forts", "Marble Beach and Nilaveli"],
    description: "Three glorious days on Sri Lanka stunning east coast. Whale watching, coral reefs, ancient temples, colonial forts, and some of Asia finest beaches.",
    badge: "Best Seller",
    itinerary: [
      { day: 1, title: "Colombo to Trincomalee", description: "Scenic drive. Koneswaram Temple at sunset. Seafood dinner. Overnight Nilaveli." },
      { day: 2, title: "Whale Watching and Pigeon Island", description: "Pre-dawn whale watching. Pigeon Island snorkeling. Marble Beach afternoon." },
      { day: 3, title: "Fort Frederick and Return", description: "Fort Frederick morning walk. Uppuveli beach. Return to Colombo via Habarana." },
    ],
  },

  // ── HABARANA ────────────────────────────────────────────────────
  {
    id: "hb-1", slug: "habarana-elephant-safari", category: "habarana",
    title: "1 Day Habarana Village Experience",
    days: 1, nights: 0,
    price: "$95",
    priceNote: "per person",
    image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800&q=80",
    highlights: ["Elephant back safari through jungle", "Village bullock cart ride", "Spice garden visit", "Traditional Sri Lankan lunch"],
    description: "A unique and authentic village experience in Habarana, the gateway to the Cultural Triangle. Ride through lush jungle on elephant back and explore traditional villages.",
    itinerary: [
      { day: 1, title: "Habarana Village Experience", description: "Elephant back safari through Habarana jungle. Bullock cart village tour. Spice garden. Traditional lunch. Canoe ride on the lake." },
    ],
  },
  {
    id: "hb-2", slug: "habarana-cultural-triangle", category: "habarana",
    title: "2 Days Habarana Cultural Triangle",
    days: 2, nights: 1,
    price: "$195",
    priceNote: "per person",
    image: "/images/sigiriya-sunrise.jpeg",
    highlights: ["Sigiriya rock fortress", "Dambulla cave temples", "Habarana village experience", "Minneriya elephant safari"],
    description: "Habarana sits at the very heart of the Cultural Triangle making it the perfect base for exploring Sri Lanka ancient wonders.",
    badge: "Best Value",
    itinerary: [
      { day: 1, title: "Sigiriya and Village Experience", description: "Sigiriya rock fortress climb. Lunch in Habarana. Afternoon village experience with elephant ride. Overnight Habarana." },
      { day: 2, title: "Dambulla and Minneriya", description: "Morning Dambulla golden cave temples. Afternoon Minneriya elephant safari. Return to Colombo." },
    ],
  },
  {
    id: "hb-3", slug: "habarana-3-day-complete", category: "habarana",
    title: "3 Days Complete Habarana Experience",
    days: 3, nights: 2,
    price: "$320",
    priceNote: "per person",
    image: "/images/Habarana.jpg",
    highlights: ["Sigiriya and Polonnaruwa UNESCO sites", "Minneriya elephant gathering", "Habarana village and elephant ride", "Dambulla cave temples", "Ayurvedic spa treatment", "Cooking class with local family"],
    description: "The definitive Habarana experience. Three full days exploring every corner of the Cultural Triangle — ancient kingdoms, elephant gatherings and village life.",
    badge: "Top Pick",
    itinerary: [
      { day: 1, title: "Colombo to Habarana", description: "Drive through Sri Lanka heartland. Village elephant safari. Sunset canoe on the lake. Overnight Habarana." },
      { day: 2, title: "Sigiriya and Polonnaruwa", description: "Sunrise Sigiriya rock fortress climb. Polonnaruwa bicycle tour through ancient ruins. Evening cooking class." },
      { day: 3, title: "Dambulla, Minneriya and Return", description: "Dambulla cave temples. Afternoon Minneriya elephant gathering safari. Return to Colombo." },
    ],
  },

  // ── ANURADHAPURA ────────────────────────────────────────────────
  {
    id: "an-1", slug: "anuradhapura-1-day-tour", category: "anuradhapura",
    title: "1 Day Anuradhapura Ancient City",
    days: 1, nights: 0,
    price: "$65",
    priceNote: "per person",
    image: "/images/anuradhapura-sunset.jpeg",
    highlights: ["Sri Maha Bodhi - sacred fig tree", "Ruwanwelisaya great stupa", "Jetavanarama monastery ruins", "Isurumuniya rock temple", "Abhayagiri monastery complex"],
    description: "Explore one of the world oldest inhabited cities and Sri Lanka first capital. Anuradhapura is a UNESCO World Heritage Site containing the most important collection of ancient Buddhist monuments in Asia.",
    badge: "UNESCO Site",
    itinerary: [
      { day: 1, title: "Anuradhapura Full Day Tour", description: "Morning departure. Sri Maha Bodhi. Ruwanwelisaya Great Stupa. Jetavanarama. Abhayagiri monastery. Isurumuniya temple. Return by evening." },
    ],
  },
  {
    id: "an-2", slug: "anuradhapura-2-day-wilpattu", category: "anuradhapura",
    title: "2 Days Anuradhapura and Wilpattu Safari",
    days: 2, nights: 1,
    price: "$185",
    priceNote: "per person",
    image: "/images/habarana-background.jpg",
    highlights: ["Anuradhapura UNESCO ancient city", "Wilpattu leopard safari", "Sri Maha Bodhi sacred tree", "Ruwanwelisaya great stupa", "Overnight near Wilpattu"],
    description: "The perfect combination of spiritual heritage and wild nature. Explore the ancient capital of Anuradhapura then venture into Wilpattu for a legendary leopard safari.",
    badge: "Best Combo",
    itinerary: [
      { day: 1, title: "Anuradhapura Ancient City", description: "Depart early. Full day exploring Anuradhapura UNESCO monuments. Overnight near Wilpattu." },
      { day: 2, title: "Wilpattu Safari and Return", description: "Dawn and morning game drives in Wilpattu. Return to Colombo by afternoon." },
    ],
  },
  {
    id: "an-3", slug: "anuradhapura-3-day-cultural", category: "anuradhapura",
    title: "3 Days Anuradhapura Cultural Heritage",
    days: 3, nights: 2,
    price: "$265",
    priceNote: "per person",
    image: "/images/anuradhapura.jpg",
    highlights: ["Full Anuradhapura monument circuit", "Mihintale sacred mountain", "Wilpattu National Park safari", "Yapahuwa rock fortress", "Ritigala ancient monastery"],
    description: "An immersive three-day journey through the ancient North Central Province. From the moonstone-lined pathways of Anuradhapura to the sacred mountain of Mihintale and wild Wilpattu.",
    badge: "Heritage Special",
    itinerary: [
      { day: 1, title: "Colombo to Anuradhapura", description: "Arrive Anuradhapura. Evening stupa visit at sunset — the most magical time to experience the ancient city glowing in golden light." },
      { day: 2, title: "Full Anuradhapura Circuit", description: "Sri Maha Bodhi, Ruwanwelisaya, Jetavanarama, Abhayagiri, Thuparama, Isurumuniya. Afternoon Mihintale sacred mountain." },
      { day: 3, title: "Wilpattu Safari and Return", description: "Dawn Wilpattu game drive. Return through ancient Yapahuwa rock fortress. Arrive Colombo by evening." },
    ],
  },

  // ── DAY TOURS ────────────────────────────────────────────────────
  {
    id: "dt-1", slug: "day-tour-galle", category: "day-tour",
    title: "Day Tour to Galle",
    days: 1, nights: 0,
    price: "$75",
    priceNote: "per person",
    image: "/images/galle.jpg",
    highlights: ["Galle Dutch Fort - UNESCO site", "Lighthouse and ramparts walk", "Boutique shops and cafes", "Jungle Beach swim", "Sea turtle hatchery"],
    description: "Discover the colonial gem of Galle Fort, one of the best preserved sea fortifications in Asia. Walk the ramparts, explore Dutch-era streets, and end with a dip at Jungle Beach.",
    badge: "Most Popular",
    itinerary: [
      { day: 1, title: "Galle Fort and South Coast", description: "Morning departure from Colombo. Kosgoda turtle hatchery. Arrive Galle Fort. Walk the iconic ramparts. Explore Dutch colonial streets, boutiques and cafes. Jungle Beach swim. Sunset at the Fort walls. Return to Colombo." },
    ],
  },
  {
    id: "dt-2", slug: "day-tour-kandy", category: "day-tour",
    title: "Day Tour to Kandy",
    days: 1, nights: 0,
    price: "$70",
    priceNote: "per person",
    image: "/images/kandy-temple.jpeg",
    highlights: ["Temple of the Tooth Relic", "Kandy Lake evening walk", "Peradeniya Botanical Gardens", "Traditional Kandyan dance show", "Local spice and gem markets"],
    description: "Experience the cultural capital of Sri Lanka. The sacred Temple of the Tooth houses a relic of the Buddha. Stunning colonial hill city surrounded by misty mountains.",
    badge: "Cultural",
    itinerary: [
      { day: 1, title: "Kandy Cultural Full Day", description: "Depart Colombo. Peradeniya Royal Botanical Gardens. Temple of the Sacred Tooth Relic. Kandy Lake walk. Gem and spice market. Traditional Kandyan cultural dance show. Return to Colombo." },
    ],
  },
  {
    id: "dt-3", slug: "day-tour-sigiriya", category: "day-tour",
    title: "Day Tour to Sigiriya",
    days: 1, nights: 0,
    price: "$80",
    priceNote: "per person",
    image: "/images/sigiriya-sunrise.jpeg",
    highlights: ["Sigiriya Rock Fortress UNESCO climb", "Ancient frescoes and mirror wall", "Pidurangala Rock sunrise option", "Dambulla Cave Temple", "Village cycle tour option"],
    description: "Climb the iconic Lion Rock of Sigiriya — an ancient fortress rising 200m above the jungle. One of the most dramatic archaeological sites in Asia with stunning panoramic views.",
    badge: "Must Do",
    itinerary: [
      { day: 1, title: "Sigiriya Rock and Dambulla", description: "Early departure. Optional sunrise Pidurangala climb. Sigiriya rock fortress climb — see ancient frescoes and mirror wall at summit. Lunch in Dambulla. Visit Dambulla golden cave temple. Return to Colombo." },
    ],
  },
  {
    id: "dt-4", slug: "day-tour-yala", category: "day-tour",
    title: "Day Tour to Yala National Park",
    days: 1, nights: 0,
    price: "$115",
    priceNote: "per person",
    image: "https://images.unsplash.com/photo-1549366021-9f761d450615?w=800&q=80",
    highlights: ["Yala leopard and elephant safari", "World famous wildlife reserve", "Private jeep with expert guide", "Bundala lagoon bird watching", "Coastal scenery drive"],
    description: "Yala National Park is Sri Lanka most visited wildlife reserve and one of the best places in the world to see leopards in their natural habitat.",
    badge: "Wildlife",
    itinerary: [
      { day: 1, title: "Yala Full Day Safari", description: "Very early departure from Colombo. Drive to Yala. Morning half-day game drive. Leopard, elephant, sloth bear, crocodile and bird watching. Lunch at park boundary. Afternoon safari. Drive back to Colombo late evening." },
    ],
  },

  // ── ROUND TOURS ─────────────────────────────────────────────────
  {
    id: "rt-1", slug: "4-day-round-tour", category: "round-tour",
    title: "4 Days Highlights Round Tour",
    days: 4, nights: 3,
    price: "$320",
    priceNote: "per person",
    image: "/images/sigiriya-sunrise.jpeg",
    highlights: ["Wilpattu Safari", "Sigiriya Rock Fortress", "Kandy Temple of the Tooth", "Private AC vehicle"],
    description: "A perfectly paced introduction to Sri Lanka covering the cultural triangle, the highlands of Kandy and a Wilpattu safari.",
    itinerary: [
      { day: 1, title: "Colombo to Wilpattu", description: "Morning departure. Full afternoon game drive in Wilpattu. Overnight Anuradhapura." },
      { day: 2, title: "Anuradhapura to Sigiriya", description: "Visit Anuradhapura ancient ruins. Climb the iconic rock fortress. Overnight Sigiriya." },
      { day: 3, title: "Sigiriya to Kandy", description: "Visit Dambulla Cave Temple. Drive to Kandy. Evening cultural show. Temple of the Tooth. Overnight Kandy." },
      { day: 4, title: "Kandy to Colombo", description: "Peradeniya Botanical Gardens. Scenic drive back to Colombo. Tour ends." },
    ],
  },
  {
    id: "rt-2", slug: "7-day-classic-round-tour", category: "round-tour",
    title: "7 Days Classic Sri Lanka Round Tour",
    days: 7, nights: 6,
    price: "$695",
    priceNote: "per person",
    image: "/images/galle-fort.jpeg",
    highlights: ["Wilpattu Leopard Safari", "Sigiriya and Dambulla", "Kandy and Nuwara Eliya", "Yala National Park", "Galle Fort", "Beach time in the South"],
    description: "Sri Lanka greatest highlights in 7 days. From Wilpattu leopards to the cultural triangle, misty tea country and the colonial charm of Galle.",
    badge: "Best Seller",
    itinerary: [
      { day: 1, title: "Colombo to Wilpattu", description: "Depart Colombo. Afternoon safari in Wilpattu. Overnight near park." },
      { day: 2, title: "Wilpattu to Sigiriya", description: "Morning safari. Drive to Sigiriya. Climb rock fortress. Overnight Sigiriya." },
      { day: 3, title: "Cultural Triangle", description: "Dambulla Cave Temples. Polonnaruwa ancient city. Overnight Kandy." },
      { day: 4, title: "Kandy to Nuwara Eliya", description: "Temple of the Tooth. Train journey through tea estates. Tea factory visit." },
      { day: 5, title: "Nuwara Eliya to Yala", description: "Waterfall visits. Drive to Yala. Evening safari." },
      { day: 6, title: "Yala to Galle", description: "Morning safari. Drive to Galle. Tour the Dutch Fort. Beach sunset." },
      { day: 7, title: "Galle to Colombo", description: "Coastal drive. Bentota beach stop. Return Colombo. Tour ends." },
    ],
  },
  {
    id: "rt-3", slug: "10-day-grand-round-tour", category: "round-tour",
    title: "10 Days Grand Sri Lanka Round Tour",
    days: 10, nights: 9,
    price: "$995",
    priceNote: "per person",
    image: "/images/beach-palms.jpeg",
    highlights: ["Wilpattu and Yala safaris", "Full cultural triangle", "Ella and hill country", "South coast beaches", "Whale watching seasonal"],
    description: "The ultimate Sri Lanka experience. Ten days covering every highlight from Wilpattu leopards to Ella, whale watching and the ancient wonders of the cultural triangle.",
    badge: "Ultimate",
    itinerary: [
      { day: 1, title: "Colombo Arrival", description: "Airport pickup. City tour. Overnight Colombo." },
      { day: 2, title: "Colombo to Wilpattu", description: "Wilpattu afternoon safari. Overnight jungle camp." },
      { day: 3, title: "Wilpattu Full Day", description: "Dawn and dusk game drives. Full leopard safari experience." },
      { day: 4, title: "Cultural Triangle", description: "Anuradhapura, Mihintale. Overnight Sigiriya." },
      { day: 5, title: "Sigiriya and Polonnaruwa", description: "Sigiriya rock climb, Dambulla caves. Overnight Kandy." },
      { day: 6, title: "Kandy", description: "Temple of the Tooth, botanical gardens, cultural show." },
      { day: 7, title: "Tea Country", description: "Nuwara Eliya, tea factory, train ride. Overnight Ella." },
      { day: 8, title: "Ella", description: "Nine Arch Bridge, Little Adams Peak, Ella Rock." },
      { day: 9, title: "Yala Safari", description: "Full day Yala safari. Overnight Tissamaharama." },
      { day: 10, title: "South Coast to Colombo", description: "Mirissa beach, Galle Fort. Return Colombo." },
    ],
  },
  {
    id: "rt-4", slug: "5-day-wilpattu-cultural", category: "round-tour",
    title: "5 Days Wilpattu and Cultural Tour",
    days: 5, nights: 4,
    price: "$450",
    priceNote: "per person",
    image: "/images/anuradhapura-sunset.jpeg",
    highlights: ["Wilpattu 2-day safari", "Anuradhapura UNESCO site", "Sigiriya Rock Fortress", "Kandy city and temple"],
    description: "The perfect mix of wildlife and wonder. Two full days in Wilpattu followed by a sweep through Sri Lanka most important cultural and historical sites.",
    itinerary: [
      { day: 1, title: "Colombo to Wilpattu", description: "Travel to Wilpattu. Evening game drive. Overnight lodge." },
      { day: 2, title: "Wilpattu Full Day", description: "Dawn drive, midday rest, evening drive. Overnight lodge." },
      { day: 3, title: "Anuradhapura", description: "Morning safari. Ancient city tour. Overnight Anuradhapura." },
      { day: 4, title: "Sigiriya", description: "Sigiriya rock fortress, Dambulla caves. Overnight Sigiriya." },
      { day: 5, title: "Kandy to Colombo", description: "Kandy city, Temple of the Tooth, return Colombo." },
    ],
  },
];

export const tourCategories = [
  { id: "wilpattu",      label: "Wilpattu Safari",    icon: "🐆" },
  { id: "minneriya",    label: "Minneriya",            icon: "🐘" },
  { id: "trincomalee",  label: "Trincomalee",          icon: "🌊" },
  { id: "habarana",     label: "Habarana",             icon: "🏛️" },
  { id: "anuradhapura", label: "Anuradhapura",         icon: "🪔" },
  { id: "day-tour",     label: "Day Tours",            icon: "☀️" },
  { id: "round-tour",   label: "Round Tours",          icon: "🗺️" },
];
