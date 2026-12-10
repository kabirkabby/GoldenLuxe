export interface GoldenLuxeJournalSection {
  heading: string;
  body: string;
}

export interface GoldenLuxeJournalPost {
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
  sections: GoldenLuxeJournalSection[];
}

export const GOLDEN_LUXE_JOURNAL: GoldenLuxeJournalPost[] = [
  {
    id: "gl-post-1",
    slug: "the-art-of-amrit-vela-golden-temple",
    category: "Sacred Heritage",
    readTime: "6 MIN READ",
    title: "The Art of Experiencing the Golden Temple at Amrit Vela",
    excerpt:
      "Why arriving before dawn transforms Sri Harmandir Sahib from a sight into a lifelong memory.",
    author: "Golden Luxe Concierge",
    date: "October 18, 2026",
    image: "/images/hero/golden-temple-arch.jpg",
    featured: true,
    intro:
      "Long before Amritsar's walled lanes stir awake, the white marble parikrama around Sri Harmandir Sahib glows softly in cool morning air. Experiencing Amrit Vela—the sacred pre-dawn hours—is the quietest, most deeply moving window into the spiritual heart of Punjab.",
    sections: [
      {
        heading: "Why Pre-Dawn Hours Feel Different",
        body: "At 4:00 AM, the crowds soften into hushed devotion. Live Gurbani Kirtan drifts across the Amrit Sarovar as the golden sanctum reflects cleanly in still water, allowing families and elderly guests to sit peacefully without rush.",
      },
      {
        heading: "Etiquette & Thoughtful Preparation",
        body: "Carry a light scarf or shawl to cover your head, wear modest comfortable clothing, and remove shoes at the dedicated joda ghar. Our private chauffeur drops you right at the heritage pedestrian approach so you never navigate dark parking lanes alone.",
      },
      {
        heading: "Langar Seva & Unhurried Reflection",
        body: "After darshan, sharing warm kadah prasad and sitting in the community langar hall—where tens of thousands are served daily with humility and equality—offers a perspective no guidebook can fully capture.",
      },
      {
        heading: "Returning for Evening Palki Sahib",
        body: "Pairing a quiet morning visit with the ceremonial evening Palki Sahib procession completes the full circle of devotion, when golden lights illuminate the causeway.",
      },
    ],
  },
  {
    id: "gl-post-2",
    slug: "culinary-walk-amritsar-walled-katras",
    category: "Old City Flavors",
    readTime: "7 MIN READ",
    title: "Beyond the Parikrama: A Culinary Walk Through Walled Katras",
    excerpt:
      "From century-old kulhad lassi makers to tandoor-baked potato kulchas tucked inside narrow heritage lanes.",
    author: "Golden Luxe Concierge",
    date: "October 11, 2026",
    image: "/images/food-trail/kulcha-thali.jpg",
    featured: false,
    intro:
      "Amritsar's finest flavors are rarely found on highway billboards. They live inside centuries-old katras—labyrinthine neighborhoods where fourth-generation halwais still stoke wood-fired ovens at sunrise.",
    sections: [
      {
        heading: "Morning Kulcha & Chana Rituals",
        body: "A true Amritsari kulcha shatters gently at the touch, layered with spiced potatoes, crushed coriander, and pure butter, served alongside slow-simmered chickpeas and tangy tamarind-onion chutney.",
      },
      {
        heading: "Velvety Kulhad Lassi & Desi Ghee Jalebis",
        body: "At Chowk Regent and Jalebi Chowk, hand-churned sweet lassi crowned with thick malai meets piping-hot golden jalebis fried fresh in pure desi ghee.",
      },
      {
        heading: "Hygiene, Pacing & Local Guidance",
        body: "Exploring with a private local specialist means visiting vetted generational kitchens at the exact hour each batch comes off the griddle—without guesswork or tourist traps.",
      },
    ],
  },
  {
    id: "gl-post-3",
    slug: "inside-kuch-khaas-home-dining",
    category: "Kuch Khaas Living",
    readTime: "5 MIN READ",
    title: "Inside Kuch Khaas: Why a Home-Cooked Table Beats Any Buffet",
    excerpt:
      "Stepping inside an Amritsar family kitchen to hand-roll laccha parathas and share stories around the hearth.",
    author: "Kuch Khaas Host Family",
    date: "September 29, 2026",
    image: "/images/kuch-khaas/pav-bhaji-thali.jpg",
    featured: false,
    intro:
      "In Punjabi hospitality, a guest is welcomed as family—not a reservation number. Kuch Khaas was created to offer travelers the warmth of an authentic Indian home kitchen.",
    sections: [
      {
        heading: "Hands-On Spices & Tawa Craft",
        body: "Instead of watching from across a glass counter, guests smell roasted cumin and cardamom from a traditional brass masala daani, fold flaky laccha parathas on a hot tawa, and temper velvety Dal Makhani.",
      },
      {
        heading: "Slow Stories Around One Shared Table",
        body: "Capped at 8 guests per session, every meal unfolds at a human pace—whether you choose the Lunch/Dinner Home Feast or the afternoon Heritage High Tea with kadak masala chai.",
      },
    ],
  },
  {
    id: "gl-post-4",
    slug: "plan-wagah-border-gurudwara-circuit",
    category: "Travel Planning",
    readTime: "5 MIN READ",
    title: "How to Plan a Stress-Free Wagah Border & Gurudwara Circuit",
    excerpt:
      "Smart departure timing, private Innova comfort, and elder-friendly pacing across Amritsar's iconic sites.",
    author: "Golden Luxe Concierge",
    date: "September 14, 2026",
    image: "/images/hero/wagah-border-soldiers.jpg",
    featured: false,
    intro:
      "Traveling with parents, children, or NRI relatives from overseas requires thoughtful logistics—especially for the sunset Attari-Wagah Beating Retreat ceremony.",
    sections: [
      {
        heading: "Beat the Bottleneck With Strategic Timing",
        body: "Leaving Amritsar in an air-conditioned Toyota Innova Crysta 90 minutes earlier than commercial buses avoids peak highway queues and gives your family calm stadium entry.",
      },
      {
        heading: "Combining Sacred Circuits Without Rush",
        body: "Spreading Tarn Taran Sahib, Goindwal Sahib, and Khadur Sahib across a relaxed 3-night itinerary lets elderly travelers rest comfortably between stops.",
      },
    ],
  },
];
