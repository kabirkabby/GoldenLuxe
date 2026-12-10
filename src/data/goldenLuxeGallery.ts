export type GoldenLuxeGalleryCategory =
  | "Sacred Heritage"
  | "Kuch Khaas"
  | "Old City Flavors"
  | "Guest Moments"
  | "Rural Punjab";

export interface GoldenLuxeGalleryItem {
  id: string;
  title: string;
  location: string;
  category: GoldenLuxeGalleryCategory;
  image: string;
  aspect: "tall" | "square" | "wide";
}

export const GOLDEN_LUXE_GALLERY: GoldenLuxeGalleryItem[] = [
  {
    id: "gl-g1",
    title: "Golden Temple Through Heritage Arch",
    location: "Sri Harmandir Sahib, Amritsar",
    category: "Sacred Heritage",
    image: "/images/hero/golden-temple-arch.jpg",
    aspect: "wide",
  },
  {
    id: "gl-g2",
    title: "Evening Palki Sahib Reflections",
    location: "Amrit Sarovar, Amritsar",
    category: "Sacred Heritage",
    image: "/images/tours/itinerary-02.jpg",
    aspect: "tall",
  },
  {
    id: "gl-g3",
    title: "Kuch Khaas Family Feast Spread",
    location: "Kuch Khaas Home Kitchen",
    category: "Kuch Khaas",
    image: "/images/kuch-khaas/pav-bhaji-thali.jpg",
    aspect: "square",
  },
  {
    id: "gl-g4",
    title: "Attari-Wagah Retreat Ceremony",
    location: "Wagah Border, Punjab",
    category: "Sacred Heritage",
    image: "/images/hero/wagah-border-soldiers.jpg",
    aspect: "tall",
  },
  {
    id: "gl-g5",
    title: "International Guests at Golden Temple",
    location: "Sri Harmandir Sahib, Amritsar",
    category: "Guest Moments",
    image: "/images/distinction/guest-golden-temple-group.jpg",
    aspect: "tall",
  },
  {
    id: "gl-g6",
    title: "Crisp Tandoor-Baked Amritsari Kulcha",
    location: "Old City Walled Katras",
    category: "Old City Flavors",
    image: "/images/food-trail/kulcha-thali.jpg",
    aspect: "square",
  },
  {
    id: "gl-g7",
    title: "Slow-Simmered Dal Makhani in Kadai",
    location: "Kuch Khaas Home Kitchen",
    category: "Kuch Khaas",
    image: "/images/kuch-khaas/dal-makhani-kadai.jpg",
    aspect: "wide",
  },
  {
    id: "gl-g8",
    title: "Rural Punjabi Village Excursion",
    location: "Punjab Countryside",
    category: "Rural Punjab",
    image: "/images/distinction/guest-punjabi-village.jpg",
    aspect: "tall",
  },
  {
    id: "gl-g9",
    title: "Golden Desi Ghee Jalebis",
    location: "Jalebi Chowk, Amritsar",
    category: "Old City Flavors",
    image: "/images/food-trail/jalebi-chowk.jpg",
    aspect: "tall",
  },
  {
    id: "gl-g10",
    title: "Multi-Generation Family Heritage Walk",
    location: "Amritsar Old City",
    category: "Guest Moments",
    image: "/images/distinction/guest-heritage-family.jpg",
    aspect: "square",
  },
  {
    id: "gl-g11",
    title: "Our Welcoming Home Kitchen",
    location: "Kuch Khaas, Amritsar",
    category: "Kuch Khaas",
    image: "/images/kuch-khaas/home-kitchen-interior.jpg",
    aspect: "tall",
  },
  {
    id: "gl-g12",
    title: "Velvety Kulhad Sweet Lassi",
    location: "Gian di Lassi, Amritsar",
    category: "Old City Flavors",
    image: "/images/food-trail/lassi.jpg",
    aspect: "square",
  },
];
