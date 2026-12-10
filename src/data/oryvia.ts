export type JourneyCategory =
  | "Adventure"
  | "Coastal"
  | "Mountains"
  | "Culture"
  | "Wellness"
  | "Weekend Escapes";

export interface OryviaJourney {
  id: string;
  slug: string;
  code: string;
  duration: string;
  location: string;
  title: string;
  tagline: string;
  price: string;
  category: JourneyCategory;
  image: string;
  groupSize: string;
  season: string;
  theJourney: string;
  whatsIncluded: string;
  yourRhythm: string;
  featuredOnHome: boolean;
}

export interface OryviaPolaroid {
  number: string;
  title: string;
  caption: string;
  image: string;
  rotation: number;
  offsetY: number;
}

export interface OryviaSmartTag {
  id: string;
  tagLabel: string;
  title: string;
  description: string;
  variant: "cream" | "pine";
  rotation: number;
  wireHeight: number;
  iconName: "luggage" | "droplets" | "sun" | "compass" | "headphones";
}

export interface OryviaTestimonial {
  id: string;
  name: string;
  journey: string;
  origin: string;
  quote: string;
  avatar: string;
  year: string;
}

export interface OryviaPromise {
  number: string;
  title: string;
  description: string;
  compassAngle: number;
  iconName: "sparkles" | "mapPin" | "route" | "handshake" | "headphones" | "leaf";
}

export interface OryviaGuide {
  id: string;
  surname: string;
  givenName: string;
  basedIn: string;
  role: string;
  issued: string;
  journeysLed: string;
  quote: string;
  portrait: string;
  mrzLine1: string;
  mrzLine2: string;
}

export interface OryviaJournalSection {
  heading: string;
  body: string;
}

export interface OryviaJournalPost {
  id: string;
  slug: string;
  category: string;
  readTime: string;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  image: string;
  featured: boolean;
  intro: string;
  sections: OryviaJournalSection[];
}

export interface OryviaFaq {
  number: string;
  question: string;
  answer: string;
}

export type GalleryCategory =
  | "Landscapes"
  | "Adventures"
  | "Culture"
  | "People"
  | "Stays"
  | "Slow Moments";

export interface OryviaGalleryItem {
  id: string;
  title: string;
  location: string;
  category: GalleryCategory;
  image: string;
  aspect: "tall" | "square" | "wide";
}

export const ORYVIA_BRAND = {
  name: "ORYVIA",
  tagline: "Curated journeys for curious people.",
  email: "hello@oryvia.com",
  supportLine: "24/7 travel support, wherever you are.",
  coordinates: "38.7223° N · 9.1393° W",
  copyright: "© 2026 ORYVIA. All rights reserved.",
};

export const ORYVIA_HERO = {
  eyebrow: "TRAVEL BEYOND THE ORDINARY",
  headlinePlain: "Go Further.",
  headlineItalic: "Feel More.",
  subtitle:
    "Discover extraordinary destinations through carefully curated journeys, authentic experiences, and unforgettable moments.",
  image:
    "https://framerusercontent.com/images/hBPGmyLWesQelEr2kIekgMKKk4.jpg?width=2400&height=1800",
  stats: [
    { value: "30+", label: "DESTINATIONS" },
    { value: "120+", label: "CURATED JOURNEYS" },
    { value: "4.9/5", label: "TRAVELER RATING" },
    { value: "24/7", label: "TRAVEL SUPPORT" },
  ],
  nextDeparture: {
    eyebrow: "NEXT DEPARTURE",
    title: "Kyoto in Autumn",
    fromCode: "LIS",
    toCode: "KYO",
    meta: "12 Nov · 9 days · 4 seats left",
    image:
      "https://framerusercontent.com/images/nmO5ot8LIZwbcul0ELKZDfgK2Zo.jpg?width=1400&height=1870",
    href: "/journeys/city-culture",
  },
};

export const ORYVIA_WAY = {
  eyebrow: "THE ORYVIA WAY",
  headlinePlain: "Every journey begins with",
  headlineItalic: "a place worth remembering.",
  body: "From quiet coastlines and mountain trails to vibrant cities and hidden escapes, ORYVIA connects you with places that leave more than a photograph behind.",
  ctaLabel: "Discover Our Story",
  ctaHref: "/about",
  leftImage:
    "https://framerusercontent.com/images/l4Q3yoXXaTAJFkTWuCHCMRPLdzs.jpg?width=2400&height=1800",
  rightImage:
    "https://framerusercontent.com/images/LZfW7JN7I8qkKAWZ9NIVbc0s3U.jpg?width=1400&height=2084",
  milestones: [
    { number: "01", label: "QUIET COASTS", xPercent: 18, yPercent: 34 },
    { number: "02", label: "MOUNTAIN TRAILS", xPercent: 45, yPercent: 70 },
    { number: "03", label: "HIDDEN VILLAGES", xPercent: 72, yPercent: 30 },
  ],
};

export const ORYVIA_JOURNEYS: OryviaJourney[] = [
  {
    id: "j-amf",
    slug: "coastal-escape",
    code: "AMF",
    duration: "6 DAYS",
    location: "Amalfi Coast, Italy",
    title: "Coastal Escape",
    tagline: "Slow mornings, clear waters, and endless horizons.",
    price: "From $320",
    category: "Coastal",
    image:
      "https://framerusercontent.com/images/b14oNykYhCm73XvLMKhUjywcWA.jpg?width=1400&height=1867",
    groupSize: "Up to 10 travelers",
    season: "May – October",
    theJourney:
      "Cliffside villages, quiet coves and long lunches by the water. A slow coastal journey with private boat days, lemon-grove walks and evenings that end with the sea turning gold.",
    whatsIncluded:
      "Hand-picked boutique stays, a dedicated local guide, private transfers, daily breakfasts, signature experiences and 24/7 ORYVIA support from booking to return.",
    yourRhythm:
      "Every day balances one guided highlight with free time to wander, rest or follow your curiosity. Private departures can be tailored to your dates, pace and interests.",
    featuredOnHome: true,
  },
  {
    id: "j-dol",
    slug: "mountain-calling",
    code: "DOL",
    duration: "7 DAYS",
    location: "Dolomites, Italy",
    title: "Mountain Calling",
    tagline: "Wild trails, quiet peaks, and breathtaking views.",
    price: "From $480",
    category: "Mountains",
    image:
      "https://framerusercontent.com/images/vHxrYPqO9H5ojRVUqXDRXxHZT38.jpg?width=1400&height=1867",
    groupSize: "Up to 8 travelers",
    season: "June – September",
    theJourney:
      "High alpine passes, rifugio lunches above the clouds, and sunlit limestone ridges. Experience the Dolomites on peaceful trails far away from crowded viewpoints.",
    whatsIncluded:
      "Boutique mountain lodges, private trail transfers, experienced alpine hosts, daily breakfast and curated alpine dinners, plus 24/7 support.",
    yourRhythm:
      "Thoughtful ascents in the morning crisp air, unhurried afternoons at scenic huts, and restorative evenings in warm wooden chalets.",
    featuredOnHome: true,
  },
  {
    id: "j-mrz",
    slug: "desert-horizon",
    code: "MRZ",
    duration: "5 DAYS",
    location: "Merzouga, Morocco",
    title: "Desert Horizon",
    tagline: "Golden landscapes and nights beneath open skies.",
    price: "From $390",
    category: "Adventure",
    image:
      "https://framerusercontent.com/images/TWIzpndjJZv9BbofupkOc0J40.jpg?width=1400&height=1960",
    groupSize: "Up to 10 travelers",
    season: "October – April",
    theJourney:
      "Cross shifting amber dunes at twilight, share mint tea with desert nomads, and wake to silence stretching across the Erg Chebbi horizon.",
    whatsIncluded:
      "Private desert camps, atmospheric riads, 4x4 overland transfers, traditional Berber hospitality, local storytellers, and 24/7 concierge care.",
    yourRhythm:
      "Slow dawn walks across cool sand, shaded afternoon courtyard rest, and lantern-lit dinners under vast starfields.",
    featuredOnHome: true,
  },
  {
    id: "j-lis",
    slug: "city-culture",
    code: "LIS",
    duration: "4 DAYS",
    location: "Lisbon, Portugal",
    title: "City & Culture",
    tagline: "Discover local streets, food, art, and hidden stories.",
    price: "From $350",
    category: "Culture",
    image:
      "https://framerusercontent.com/images/bJiLhpojiPMthKyT1KewMP2z9v8.jpg?width=1400&height=2100",
    groupSize: "Up to 8 travelers",
    season: "Year-round",
    theJourney:
      "Tiled alleyways, neighborhood tasca kitchens, riverfront sunsets, and historic tramways. Discover Lisbon through the artists, bakers, and musicians who shape it.",
    whatsIncluded:
      "Design-led guesthouse stay, private culinary walks, studio visits with local makers, river boat excursion, and round-the-clock guidance.",
    yourRhythm:
      "Unhurried mornings over pastel de nata, curated afternoon neighborhood explorations, and acoustic Fado evenings tucked away from tourist strips.",
    featuredOnHome: true,
  },
  {
    id: "j-lju",
    slug: "forest-retreat",
    code: "LJU",
    duration: "5 DAYS",
    location: "Julian Alps, Slovenia",
    title: "Forest Retreat",
    tagline: "Misty mornings, cabin evenings, and room to breathe.",
    price: "From $420",
    category: "Wellness",
    image:
      "https://framerusercontent.com/images/l4Q3yoXXaTAJFkTWuCHCMRPLdzs.jpg?width=2400&height=1800",
    groupSize: "Up to 8 travelers",
    season: "May – October",
    theJourney:
      "Emerald glacial rivers, deep pine forests, and wooden cabins tucked beneath quiet alpine meadows. A restorative pause designed to reset your pace.",
    whatsIncluded:
      "Architectural forest cabins, guided forest bathing walks, farm-to-table alpine dining, lakeside sauna sessions, and private transfers.",
    yourRhythm:
      "No alarms. Gentle morning movement, quiet lakeside paddling, and fireside evenings with local winemakers.",
    featuredOnHome: false,
  },
  {
    id: "j-pps",
    slug: "island-days",
    code: "PPS",
    duration: "3 DAYS",
    location: "Palawan, Philippines",
    title: "Island Days",
    tagline: "Turquoise water, white sand, and nowhere to be.",
    price: "From $560",
    category: "Weekend Escapes",
    image:
      "https://framerusercontent.com/images/b9gcnUbmoCeqO1SSUagaOzQORJY.jpg?width=1400&height=2100",
    groupSize: "Up to 8 travelers",
    season: "November – May",
    theJourney:
      "Hidden limestone lagoons, bamboo outriggers gliding across glassy coves, and barefoot candlelit dinners along secluded sandbars.",
    whatsIncluded:
      "Eco-luxury beachfront villas, private island-hopping boat crew, fresh reef-to-table lunches, snorkeling equipment, and private transfers.",
    yourRhythm:
      "Saltwater mornings, hammock afternoons beneath coconut palms, and sunset swims in warm tranquil bays.",
    featuredOnHome: false,
  },
];

export const ORYVIA_EXPERIENCE_POLAROIDS: OryviaPolaroid[] = [
  {
    number: "01",
    title: "Hidden Places",
    caption: "Beyond the usual routes.",
    image:
      "https://framerusercontent.com/images/b9gcnUbmoCeqO1SSUagaOzQORJY.jpg?width=1400&height=2100",
    rotation: -2.2,
    offsetY: 0,
  },
  {
    number: "02",
    title: "Local Stories",
    caption: "Meet the people behind the place.",
    image:
      "https://framerusercontent.com/images/BoEgc8dwBbUO5JjAfvhgPsVKb4.jpg?width=1400&height=2100",
    rotation: 0.8,
    offsetY: 36,
  },
  {
    number: "03",
    title: "Slow Moments",
    caption: "Leave room for wonder.",
    image:
      "https://framerusercontent.com/images/LZfW7JN7I8qkKAWZ9NIVbc0s3U.jpg?width=1400&height=2084",
    rotation: 2.2,
    offsetY: 12,
  },
];

export const ORYVIA_FILM = {
  eyebrow: "THE JOURNEY",
  headlinePlain: "See where",
  headlineItalic: "the road takes you.",
  subtitle:
    "A glimpse into the places, people, landscapes, and unforgettable moments that make every ORYVIA journey different.",
  image:
    "https://framerusercontent.com/images/ghEEfE9LVYg1lULhvKsZaqKfYp4.jpg?width=2400&height=1600",
  statValue: "94%",
  statLabel: "of travelers say their ORYVIA journey felt truly personal.",
  filmMeta: "02:14 · PATAGONIA → KYOTO",
  closingQuote: "Some places are better experienced than explained.",
};

export const ORYVIA_SMART_TAGS: OryviaSmartTag[] = [
  {
    id: "tag-1",
    tagLabel: "TAG 01",
    title: "Pack Light",
    description: "Bring versatile layers and comfortable essentials.",
    variant: "cream",
    rotation: -1.6,
    wireHeight: 42,
    iconName: "luggage",
  },
  {
    id: "tag-2",
    tagLabel: "TAG 02",
    title: "Stay Hydrated",
    description: "Water is always a travel essential.",
    variant: "pine",
    rotation: 1.4,
    wireHeight: 54,
    iconName: "droplets",
  },
  {
    id: "tag-3",
    tagLabel: "TAG 03",
    title: "Know the Weather",
    description: "We help you prepare for every destination.",
    variant: "cream",
    rotation: -0.9,
    wireHeight: 38,
    iconName: "sun",
  },
  {
    id: "tag-4",
    tagLabel: "TAG 04",
    title: "Travel Your Way",
    description: "Choose private, flexible, or guided experiences.",
    variant: "pine",
    rotation: 1.7,
    wireHeight: 48,
    iconName: "compass",
  },
  {
    id: "tag-5",
    tagLabel: "TAG 05",
    title: "24/7 Support",
    description: "We're here whenever you need us.",
    variant: "cream",
    rotation: -1.4,
    wireHeight: 40,
    iconName: "headphones",
  },
];

export const ORYVIA_STORY_STATS = [
  { value: "4.9/5", label: "AVERAGE RATING" },
  { value: "2,400+", label: "HAPPY TRAVELERS" },
  { value: "120+", label: "CURATED JOURNEYS" },
  { value: "35+", label: "DESTINATIONS" },
];

export const ORYVIA_TESTIMONIALS: OryviaTestimonial[] = [
  {
    id: "t-1",
    name: "Maya R.",
    journey: "COASTAL ESCAPE",
    origin: "Toronto, Canada",
    quote:
      "Everything felt effortless. From the first message to the final sunset, ORYVIA made the whole journey unforgettable.",
    avatar:
      "https://framerusercontent.com/images/5awDwLik5BxX1ID662HZOvf9XQ.jpg?width=1400&height=1400",
    year: "2026",
  },
  {
    id: "t-2",
    name: "Daniel K.",
    journey: "MOUNTAIN CALLING",
    origin: "Berlin, Germany",
    quote:
      "The route, the places, the little local details — everything felt thoughtfully chosen.",
    avatar:
      "https://framerusercontent.com/images/WDa6aFvSaj3GAj98HOf8xlbI.jpg?width=1400&height=2099",
    year: "2026",
  },
  {
    id: "t-3",
    name: "Sofia & Leo",
    journey: "DESERT HORIZON",
    origin: "Madrid, Spain",
    quote:
      "We saw a side of Morocco we never would have found on our own. Quiet dunes, warm hosts, and no rush at all.",
    avatar:
      "https://framerusercontent.com/images/BoEgc8dwBbUO5JjAfvhgPsVKb4.jpg?width=1400&height=2100",
    year: "2026",
  },
];

export const ORYVIA_PROMISES: OryviaPromise[] = [
  {
    number: "01",
    title: "Curated Experiences",
    description: "Every journey is thoughtfully designed.",
    compassAngle: 12,
    iconName: "sparkles",
  },
  {
    number: "02",
    title: "Local Expertise",
    description: "Guided by people who know the place.",
    compassAngle: 64,
    iconName: "mapPin",
  },
  {
    number: "03",
    title: "Flexible Journeys",
    description: "Make your trip fit your rhythm.",
    compassAngle: 118,
    iconName: "route",
  },
  {
    number: "04",
    title: "Trusted Partners",
    description: "We work with carefully selected local hosts.",
    compassAngle: 175,
    iconName: "handshake",
  },
  {
    number: "05",
    title: "Personal Support",
    description: "Someone is always there when you need us.",
    compassAngle: 238,
    iconName: "headphones",
  },
  {
    number: "06",
    title: "Responsible Travel",
    description: "Explore with respect for people and places.",
    compassAngle: 310,
    iconName: "leaf",
  },
];

export const ORYVIA_GUIDES: OryviaGuide[] = [
  {
    id: "guide-elian",
    surname: "Vora",
    givenName: "Elian",
    basedIn: "Lisbon, Portugal",
    role: "Founder & Journey Director",
    issued: "2019",
    journeysLed: "120+",
    quote:
      "“We don’t believe in simply taking people somewhere. We believe in helping them experience a place in a way they’ll carry forever.”",
    portrait:
      "https://framerusercontent.com/images/WDa6aFvSaj3GAj98HOf8xlbI.jpg?width=1400&height=2099",
    mrzLine1: "P<ORYVORA<<ELIAN<<<<<<<<<<<<<<<<<<<<<<<<<<<",
    mrzLine2: "FDR2019<<LIS<<PT<<JOURNEYDIRECTOR<<<<<<<<04",
  },
  {
    id: "guide-chiara",
    surname: "Bellini",
    givenName: "Chiara",
    basedIn: "Bolzano, Italy",
    role: "Alpine & Coastal Curator",
    issued: "2020",
    journeysLed: "84+",
    quote:
      "“The best view is never on the postcard—it’s twenty minutes further up the trail where nobody else is rushing.”",
    portrait:
      "https://framerusercontent.com/images/5awDwLik5BxX1ID662HZOvf9XQ.jpg?width=1400&height=1400",
    mrzLine1: "P<ORYBELLINI<<CHIARA<<<<<<<<<<<<<<<<<<<<<<<",
    mrzLine2: "ALP2020<<DOL<<IT<<TRAILCURATOR<<<<<<<<<<<07",
  },
];

export const ORYVIA_JOURNAL: OryviaJournalPost[] = [
  {
    id: "post-1",
    slug: "the-art-of-traveling-slowly",
    category: "Travel Guide",
    readTime: "6 MIN READ",
    title: "The Art of Traveling Slowly",
    excerpt: "Why the best journeys aren’t always the busiest ones.",
    author: "Elian Vora",
    date: "September 18, 2026",
    image:
      "https://framerusercontent.com/images/NzXHXp2Cy5Cb9ip69W44l8UulZs.jpg?width=1400&height=933",
    featured: true,
    intro:
      "Sometimes the most memorable journeys happen when we stop trying to see everything. Slow travel isn’t about doing less — it’s about noticing more.",
    sections: [
      {
        heading: "Why Slow Travel Matters",
        body: "When every hour is scheduled, places blur together. Staying longer in fewer places gives you time to learn a street, a café owner’s name, the way the light changes on a hillside at six in the evening.",
      },
      {
        heading: "Choosing the Right Destination",
        body: "Look for places with layers: a walkable old town, a coastline or trail nearby, a local market that changes with the seasons. Smaller towns often reward patience more than capitals.",
      },
      {
        heading: "Leave Room for Discovery",
        body: "Plan your mornings and leave your afternoons open. The best moments — a festival you didn’t know about, a recommendation from a stranger — need space to happen.",
      },
      {
        heading: "Connect With Local Life",
        body: "Shop where locals shop, take the regional train, book a cooking class with a family. Every small exchange turns a destination into a place you understand.",
      },
      {
        heading: "Travel With Intention",
        body: "Before you go, decide what you want to feel: rested, curious, inspired. Let that guide the pace of your days rather than a list of sights.",
      },
      {
        heading: "Final Thoughts",
        body: "Slow travel is a return to the original idea of a journey: going somewhere and letting it change you a little. Go further by going slower.",
      },
    ],
  },
  {
    id: "post-2",
    slug: "7-places-to-escape-the-ordinary",
    category: "Destinations",
    readTime: "8 MIN READ",
    title: "7 Places to Escape the Ordinary",
    excerpt: "Quiet valleys, coastal towns, and ridges worth taking the long way to find.",
    author: "Chiara Bellini",
    date: "September 11, 2026",
    image:
      "https://framerusercontent.com/images/go51FhHlF0jVzx4d4Bw69P3jtOU.jpg?width=1400&height=933",
    featured: false,
    intro:
      "The map still holds corners that move at the speed of tides and seasons rather than flight schedules.",
    sections: [
      {
        heading: "Look Beyond Primary Gateways",
        body: "Adding two extra hours on a scenic regional road often trades crowds for limestone cliffs, family-run bakeries, and quiet trails.",
      },
      {
        heading: "Shoulder Seasons Are Magic",
        body: "May, September, and October unlock crisp mornings, open tables, and warmer conversations with local hosts.",
      },
    ],
  },
  {
    id: "post-3",
    slug: "how-to-plan-a-more-meaningful-trip",
    category: "Planning",
    readTime: "5 MIN READ",
    title: "How to Plan a More Meaningful Trip",
    excerpt: "Designing an itinerary around curiosity, local hosts, and unhurried days.",
    author: "Elian Vora",
    date: "August 29, 2026",
    image:
      "https://framerusercontent.com/images/93c487IGMPRGNTd35VD0v7xDRLI.jpg?width=1400&height=933",
    featured: false,
    intro:
      "A great itinerary protects open space on the calendar so real connection has room to breathe.",
    sections: [
      {
        heading: "Anchor Each Day Around One Experience",
        body: "Rather than stacking five landmarks between breakfast and dinner, choose one meaningful encounter and let the rest of the day unfold naturally.",
      },
      {
        heading: "Choose Hosts Over Algorithms",
        body: "A trusted local guide opens doors that no top-ten list ever reveals.",
      },
    ],
  },
  {
    id: "post-4",
    slug: "the-new-way-to-explore",
    category: "Philosophy",
    readTime: "4 MIN READ",
    title: "The New Way to Explore",
    excerpt: "Why curious travelers are choosing small-scale, story-driven journeys.",
    author: "ORYVIA Editorial",
    date: "August 14, 2026",
    image:
      "https://framerusercontent.com/images/M0UvkPmUinvkqBJlM8VGuBeoU.jpg?width=1400&height=935",
    featured: false,
    intro:
      "Modern travel isn't measured by how many stamps fill a passport, but how deeply a place stays with you.",
    sections: [
      {
        heading: "Fewer Hotels, Deeper Roots",
        body: "Spending three or four nights in one place lets mornings become familiar and evenings unhurried.",
      },
    ],
  },
];

export const ORYVIA_FAQS: OryviaFaq[] = [
  {
    number: "Q.01",
    question: "How do I book an ORYVIA journey?",
    answer:
      "Choose your preferred journey and send us your travel details. Our team will help you finalize everything.",
  },
  {
    number: "Q.02",
    question: "Can I customize my journey?",
    answer:
      "Absolutely. Private and custom journeys can be tailored around your dates, interests, and travel style.",
  },
  {
    number: "Q.03",
    question: "Are accommodations included?",
    answer:
      "Selected journeys include accommodation, while others allow you to choose from our recommended stays.",
  },
  {
    number: "Q.04",
    question: "Can I travel with children?",
    answer:
      "Yes. We have family-friendly journeys and can adapt experiences depending on your group.",
  },
  {
    number: "Q.05",
    question: "What happens if my plans change?",
    answer:
      "Our team will help you with available changes, rescheduling, and cancellation options.",
  },
  {
    number: "Q.06",
    question: "Do you offer private trips?",
    answer:
      "Yes. Private journeys are available for couples, families, groups, and special occasions.",
  },
];

export const ORYVIA_CTA_BANNER = {
  eyebrow: "START EXPLORING",
  headline: "Your next story is waiting somewhere out there.",
  subtitle:
    "Whether you already know where you want to go or just feel ready for something new, ORYVIA will help you find the right journey.",
  ctaLabel: "Plan Your Journey",
  image:
    "https://framerusercontent.com/images/8Dmlfank0Cs0BblTneJC7QerCI.jpg?width=2400&height=1600",
};

export const ORYVIA_MARQUEE_DESTINATIONS = [
  "Kyoto",
  "Patagonia",
  "Amalfi Coast",
  "Merzouga",
  "Dolomites",
  "Lisbon",
  "Palawan",
  "Julian Alps",
  "Faroe Islands",
  "Oaxaca",
];

export const ORYVIA_GALLERY: OryviaGalleryItem[] = [
  {
    id: "g-1",
    title: "Highland Valley Pass",
    location: "Scottish Highlands",
    category: "Landscapes",
    image:
      "https://framerusercontent.com/images/hBPGmyLWesQelEr2kIekgMKKk4.jpg?width=2400&height=1800",
    aspect: "wide",
  },
  {
    id: "g-2",
    title: "Evening in Kyoto",
    location: "Kyoto, Japan",
    category: "Culture",
    image:
      "https://framerusercontent.com/images/nmO5ot8LIZwbcul0ELKZDfgK2Zo.jpg?width=1400&height=1870",
    aspect: "tall",
  },
  {
    id: "g-3",
    title: "Hidden Waterfall Basin",
    location: "Palawan, Philippines",
    category: "Adventures",
    image:
      "https://framerusercontent.com/images/b9gcnUbmoCeqO1SSUagaOzQORJY.jpg?width=1400&height=2100",
    aspect: "tall",
  },
  {
    id: "g-4",
    title: "Morning Terrace Above the Clouds",
    location: "Northern Highlands",
    category: "Slow Moments",
    image:
      "https://framerusercontent.com/images/LZfW7JN7I8qkKAWZ9NIVbc0s3U.jpg?width=1400&height=2084",
    aspect: "tall",
  },
  {
    id: "g-5",
    title: "Market Host & Morning Smiles",
    location: "Chiang Mai",
    category: "People",
    image:
      "https://framerusercontent.com/images/BoEgc8dwBbUO5JjAfvhgPsVKb4.jpg?width=1400&height=2100",
    aspect: "square",
  },
  {
    id: "g-6",
    title: "Coastal Cliffs & Sea Spray",
    location: "Amalfi Coast, Italy",
    category: "Landscapes",
    image:
      "https://framerusercontent.com/images/b14oNykYhCm73XvLMKhUjywcWA.jpg?width=1400&height=1867",
    aspect: "tall",
  },
  {
    id: "g-7",
    title: "Ridge Line Ascent",
    location: "Dolomites, Italy",
    category: "Adventures",
    image:
      "https://framerusercontent.com/images/vHxrYPqO9H5ojRVUqXDRXxHZT38.jpg?width=1400&height=1867",
    aspect: "tall",
  },
  {
    id: "g-8",
    title: "First Light on Erg Chebbi",
    location: "Merzouga, Morocco",
    category: "Stays",
    image:
      "https://framerusercontent.com/images/TWIzpndjJZv9BbofupkOc0J40.jpg?width=1400&height=1960",
    aspect: "square",
  },
  {
    id: "g-9",
    title: "Tram 28 Through Alfama",
    location: "Lisbon, Portugal",
    category: "Culture",
    image:
      "https://framerusercontent.com/images/bJiLhpojiPMthKyT1KewMP2z9v8.jpg?width=1400&height=2100",
    aspect: "tall",
  },
];
