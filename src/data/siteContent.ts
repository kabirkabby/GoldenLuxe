export const BRAND_INFO = {
  name: "Golden Luxe Tours",
  tagline: "Private Journeys & Cultural Concierge • Amritsar",
  title:
    "Golden Luxe Tours | Private Guided Amritsar Tours & Kuch Khaas Experience",
  description:
    "Curated private journeys across Amritsar: Golden Temple, Wagah Border VIP coordination, sacred Gurudwara circuits, rural Punjabi village excursions, and authentic home-cooking with Kuch Khaas.",
  keywords: [
    "Amritsar luxury tours",
    "Golden Temple private guide",
    "Wagah border private tour",
    "Kuch Khaas Indian home cooking",
    "Amritsar chauffeur service",
    "NRI Amritsar tour packages",
    "Gurudwara Tarn Taran Goindwal Khadur Sahib",
    "Amritsar street food walk",
  ],
  locationLine: "Amritsar • Punjab • India",
  assistanceLine: "Fluent English & Punjabi Assistance",
  copyright: "© 2026 Golden Luxe Tours. All rights reserved.",
  whatsappBaseUrl: "https://wa.me/",
  whatsappDefaultInquiry:
    "https://wa.me/?text=Hello%20Golden%20Luxe%20Tours,%20I%20would%20like%20to%20plan%20a%20private%20tour.",
  social: {
    facebook: "https://facebook.com",
    instagram: "https://instagram.com",
  },
  navLinks: [
    { name: "Tours", href: "/tours" },
    { name: "Food Tour", href: "/tours/amritsar-food-craft-old-city-walk" },
    { name: "Private Fleet", href: "/fleet" },
    { name: "Kuch Khaas", href: "/kuch-khaas" },
    { name: "Plan Your Journey", href: "/plan-trip" },
  ],
};

export interface HeroSlideData {
  id: string;
  image: string;
  alt: string;
  tag: string;
}

export const HERO_CONTENT = {
  heading: "Experience Amritsar Like Never Before.",
  subheading:
    "Curated private chauffeur journeys, sacred Golden Temple & Gurudwara darshans, and authentic culinary experiences tailored exclusively for you.",
  verifiedRatingText: "Verified 5-star rating from 200+ guests",
  formEyebrow: "Quick Concierge Request",
  formHeading: "Plan Your Amritsar Trip",
  formSubheading: "Personalized itineraries & transparent chauffeur quotes.",
  interestOptions: [
    "Amritsar Tour with Wagah Border",
    "Golden Temple & Sacred Palki Sahib Night Darshan",
    "Old City Food & Artisan Craft Walk",
    "Kuch Khaas Home Dining & Cooking",
    "Sacred Sikh Gurudwaras Circuit",
    "Punjabi Rural Village Excursion",
    "Custom Bespoke Itinerary",
  ],
  slides: [
    {
      id: "golden-temple",
      image: "/images/hero/golden-temple-sunset-hd.jpg",
      alt: "Sri Harmandir Sahib (Golden Temple) reflecting in the sacred sarovar at sunset",
      tag: "Sri Harmandir Sahib • Amritsar",
    },
    {
      id: "wagah-border",
      image: "/images/hero/wagah-border-soldiers.jpg",
      alt: "Wagah Border Beating Retreat ceremony with marching soldiers",
      tag: "Attari-Wagah Border • VIP Coordination",
    },
    {
      id: "punjabi-feast",
      image: "/images/hero/punjabi-royal-thali.jpg",
      alt: "Authentic Punjabi Royal Thali and Kulcha culinary heritage",
      tag: "Heritage Dining & Culinary Trails",
    },
  ] as HeroSlideData[],
};

export const DISTINCTION_CONTENT = {
  eyebrow: "The Golden Luxe Distinction",
  heading: "Why people travel with Golden Luxe Tours",
  subheading:
    "We replace crowded commercial tours with private comfort, transparent pricing, and respectful access to the spiritual and culinary heart of Punjab.",
  pillars: [
    {
      title: "8+ Years of Experience",
      description:
        "Deep local heritage insight, refined concierge care, and unhurried private journeys across Amritsar and Punjab.",
    },
    {
      title: "Trusted by 500+ Guests Across the Globe",
      description:
        "Trusted by international travelers and NRI families from the UK, USA, Canada, Australia, and India.",
    },
    {
      title: "5-Star Verified Guest Rating",
      description:
        "Pristine private chauffeur fleet, punctual timing, transparent pricing, and 100% peace of mind throughout.",
    },
    {
      title: "Homely Personal Experience",
      description:
        "Warm, attentive personal care from arrival to departure, including our private Kuch Khaas family dining table.",
    },
  ],
  slides: [
    {
      id: "guest-golden-temple-group",
      image: "/images/distinction/guest-golden-temple-group.jpg",
      alt: "Happy international guests visiting Sri Harmandir Sahib (Golden Temple)",
    },
    {
      id: "guest-golden-temple-turban",
      image: "/images/distinction/guest-golden-temple-turban.jpg",
      alt: "Travelers in traditional headwear honoring Golden Temple parikrama",
    },
    {
      id: "guest-heritage-family",
      image: "/images/distinction/guest-heritage-family.jpg",
      alt: "Multi-generation family exploring historical heritage in Amritsar",
    },
    {
      id: "guest-punjabi-village",
      image: "/images/distinction/guest-punjabi-village.jpg",
      alt: "Guests experiencing authentic rural Punjabi cultural traditions",
    },
  ],
};

export const FOOD_TRAIL_CONTENT = {
  eyebrow: "The Iconic Food Trail",
  heading: "Old City Food & Artisan Craft Walk",
  description:
    "Amritsar's culinary soul lives inside its historical walled katras. Our private guided walk navigates ancient heritage lanes where generational halwais and artisans have perfected their recipes for over a century.",
  highlights: [
    {
      number: "01",
      title: "Gian di Lassi",
      description:
        "Thick, velvety sweet lassi crowned with freshly churned malai in traditional earthen kulhads.",
    },
    {
      number: "02",
      title: "Kulwant De Kulche",
      description:
        "Crispy, multi-layered tandoor-baked potato kulchas served with spiced chana & tangy imli pyaz chutney.",
    },
    {
      number: "03",
      title: "Jalebi Chowk & Heritage Halwais",
      description:
        "Piping hot golden jalebis fried in pure desi ghee, paired with authentic pinni and creamy rabri.",
    },
  ],
  slides: [
    {
      id: "lassi",
      image: "/images/food-trail/lassi.jpg",
      tag: "Gian di Lassi • Since 1921",
      title: "Thick Velvety Kulhad Lassi",
      description:
        "Hand-churned rich lassi crowned with a thick layer of fresh malai.",
    },
    {
      id: "kulcha-thali",
      image: "/images/food-trail/kulcha-thali.jpg",
      tag: "Kulwant De Kulche",
      title: "Crisp Tandoor-Baked Kulcha",
      description:
        "Flaky, layered bread baked in clay tandoors topped with homemade butter.",
    },
    {
      id: "kulcha-chole",
      image: "/images/food-trail/kulcha-chole.jpg",
      tag: "Old City Heritage Flavors",
      title: "Amritsari Kulcha & Chana Thali",
      description:
        "Slow-simmered spiced chickpeas, dal makhani, and tangy tamarind-onion chutney.",
    },
    {
      id: "jalebi-chowk",
      image: "/images/food-trail/jalebi-chowk.jpg",
      tag: "Guddasram Jalebiwala • Jalebi Chowk",
      title: "Hot Desi Ghee Golden Jalebis",
      description:
        "Crispy spirals fried to golden perfection in pure desi ghee since decades.",
    },
  ],
};

export const KUCH_KHAAS_EXTRA = {
  homeShowcaseImage: "/images/kuch-khaas/pav-bhaji-thali.jpg",
  philosophyEyebrow: "The Heart of Kuch Khaas",
  philosophyHeading: "Hospitality as Sacred Tradition",
  philosophyParagraphs: [
    "In Punjabi culture, welcoming a guest is considered an honor. Kuch Khaas was born from a simple desire: to offer travelers a genuine, warm, home-cooked experience far removed from industrial hotel buffets.",
    "Here, you don't just watch—you feel the heat of the tawa, learn how to puff phulkas and fold flaky laccha parathas, explore the nuance of whole garam masala, and end the session around a shared table sharing stories of home and heritage.",
  ],
  gallery: [
    {
      id: "home-kitchen",
      image: "/images/kuch-khaas/home-kitchen-interior.jpg",
      title: "Our Home Kitchen & Hearth",
      tag: "The Space",
    },
    {
      id: "dal-makhani",
      image: "/images/kuch-khaas/dal-makhani-kadai.jpg",
      title: "Slow-Simmered Dal Makhani",
      tag: "Signature Feast",
    },
    {
      id: "pav-bhaji",
      image: "/images/kuch-khaas/pav-bhaji-thali.jpg",
      title: "Buttery Toasted Pav & Spiced Bhaji",
      tag: "High Tea",
    },
    {
      id: "chaat-platter",
      image: "/images/kuch-khaas/chaat-platter.jpg",
      title: "Artisanal Aloo Chaat with Chutneys",
      tag: "Street Flavors",
    },
    {
      id: "service-counter",
      image: "/images/kuch-khaas/kitchen-service-counter.jpg",
      title: "Family Table Preparation",
      tag: "Hospitality",
    },
  ],
  whatToExpect: [
    {
      step: "01",
      title: "Warm Welcome & Spice Introduction",
      description:
        "Arrive as guests and be welcomed with fresh ginger-cardamom Masala Chai. Explore the traditional brass masala daani (spice box) and smell roasted cumin, cloves, and mace.",
    },
    {
      step: "02",
      title: "Hands-On Cooking by the Hearth",
      description:
        "Put on your apron! Learn the wrist flick of rolling thin rotis, layering butter for crisp laccha parathas, and tempering the sizzling ghee tadka for dal.",
    },
    {
      step: "03",
      title: "Gathering Around the Table",
      description:
        "Sit down as friends. We feast on everything prepared together, accompanied by fresh cucumber or dates raita, pickles, and sweet halwa.",
    },
  ],
};

export const PLAN_TRIP_OPTIONS = {
  durations: [
    "2 Days / 1 Night (Quick Gateway)",
    "3 Days / 2 Nights (Recommended Classic)",
    "4 Days / 3 Nights (Immersive)",
    "5+ Days (Extended Punjab & Gurudwara Circuit)",
  ],
  partySizes: [
    "1 Adult (Solo Traveler)",
    "2 Adults (Couple)",
    "Family with 1-2 Children",
    "Multi-generation Family (4-6 Pax)",
    "Extended Group (7-15 Pax)",
  ],
  vehicleTiers: [
    "Toyota Innova Crysta (AC)",
    "Executive Luxury Sedan (AC)",
    "Luxury Tempo Traveller (AC)",
  ],
  experienceOptions: [
    { id: "darshan", name: "Golden Temple & Palki Sahib Darshan" },
    { id: "wagah", name: "VIP Wagah Border Ceremony Coordination" },
    { id: "kuchkhaas", name: "Kuch Khaas Home Dining Experience" },
    { id: "foodwalk", name: "Old City Street Food & Artisan Heritage Walk" },
    { id: "village", name: "Rural Punjabi Village & Farmstead Excursion" },
    { id: "partition", name: "Partition Museum & Jallianwala Bagh Archives" },
    {
      id: "gurudwara-circuit",
      name: "Sacred Gurudwara Circuit (Tarn Taran / Goindwal / Khadur Sahib)",
    },
    { id: "shopping", name: "Authentic Phulkari & Jutti Craft Trails" },
    { id: "airport", name: "Seamless ATQ Airport / Railway Transfers" },
  ],
};
