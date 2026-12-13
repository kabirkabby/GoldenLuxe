export type GoldenLuxeGalleryCategory =
  | "Sacred Heritage"
  | "Guest Moments"
  | "Kuch Khaas"
  | "Old City Flavors"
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
    title: "Evening Prayers at Sri Harmandir Sahib",
    location: "Golden Temple, Amritsar",
    category: "Guest Moments",
    image: "/images/guests/guests-golden-temple-night.jpg",
    aspect: "square",
  },
  {
    id: "gl-g2",
    title: "Sharing Community Langar Seva",
    location: "Guru Ka Langar, Golden Temple",
    category: "Guest Moments",
    image: "/images/guests/guests-langar-hall.jpg",
    aspect: "wide",
  },
  {
    id: "gl-g3",
    title: "Heritage Walk at Maharaja Ranjit Singh Square",
    location: "Heritage Street, Amritsar",
    category: "Guest Moments",
    image: "/images/guests/guests-heritage-statue.jpg",
    aspect: "tall",
  },
  {
    id: "gl-g4",
    title: "Quiet Reflection by the Amrit Sarovar",
    location: "Golden Temple Parikrama",
    category: "Guest Moments",
    image: "/images/guests/guest-solo-prayer.jpg",
    aspect: "tall",
  },
  {
    id: "gl-g5",
    title: "Traditional Turban & Sacred Darshan",
    location: "Sri Harmandir Sahib, Amritsar",
    category: "Guest Moments",
    image: "/images/guests/guests-couple-turban.jpg",
    aspect: "square",
  },
  {
    id: "gl-g6",
    title: "First-Time Visitors Guided Along the Sarovar",
    location: "Golden Temple, Amritsar",
    category: "Guest Moments",
    image: "/images/guests/guests-trio-day.jpg",
    aspect: "tall",
  },
  {
    id: "gl-g7",
    title: "Warm Welcome at the Sanctum",
    location: "Sri Harmandir Sahib, Amritsar",
    category: "Guest Moments",
    image: "/images/guests/guests-couple-guide.jpg",
    aspect: "square",
  },
  {
    id: "gl-g8",
    title: "Attari-Wagah Retreat Ceremony",
    location: "Wagah Border, Punjab",
    category: "Sacred Heritage",
    image: "/images/hero/wagah-border-soldiers.jpg",
    aspect: "tall",
  },
  {
    id: "gl-g9",
    title: "Crisp Tandoor-Baked Amritsari Kulcha",
    location: "Old City Walled Katras",
    category: "Old City Flavors",
    image: "/images/food-trail/kulcha-thali.jpg",
    aspect: "square",
  },
  {
    id: "gl-g10",
    title: "Slow-Simmered Dal Makhani in Kadai",
    location: "Kuch Khaas Home Kitchen",
    category: "Kuch Khaas",
    image: "/images/kuch-khaas/dal-makhani-kadai.jpg",
    aspect: "wide",
  },
  {
    id: "gl-g11",
    title: "Rural Punjabi Village Excursion",
    location: "Punjab Countryside",
    category: "Rural Punjab",
    image: "/images/distinction/guest-punjabi-village.jpg",
    aspect: "tall",
  },
  {
    id: "gl-g12",
    title: "Golden Desi Ghee Jalebis",
    location: "Jalebi Chowk, Amritsar",
    category: "Old City Flavors",
    image: "/images/food-trail/jalebi-chowk.jpg",
    aspect: "tall",
  },
];
