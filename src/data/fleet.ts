export interface FleetVehicle {
  name: string;
  tagline: string;
  capacity: string;
  luggage: string;
  image: string;
  features: string[];
}

export interface ChauffeurStandard {
  code: string;
  title: string;
  description: string;
}

export const FLEET_HERO = {
  eyebrow: "Private Chauffeur Service",
  title: "Executive Fleet & Chauffeur Standards",
  subtitle:
    "We never outsource your journeys to random taxi aggregators. Every Golden Luxe vehicle is impeccably maintained, fully air-conditioned, and captained by an experienced, courteous local chauffeur.",
};

export const CHAUFFEUR_STANDARDS: ChauffeurStandard[] = [
  {
    code: "01",
    title: "Verified & Respectful",
    description:
      "Background-checked, non-smoking, polite professionals trained in Sikh religious customs and multi-generation family etiquette.",
  },
  {
    code: "02",
    title: "100% Punctual Arrival",
    description:
      "Your chauffeur monitors flight and train timings in real time, standing ready with your personalized name placard at ATQ airport.",
  },
  {
    code: "03",
    title: "Old City Route Mastery",
    description:
      "Skilled in navigating heritage checkpoints, temple drop-off points, and traffic bypasses without wasted transit time.",
  },
  {
    code: "04",
    title: "Zero Tourist Traps",
    description:
      "Strictly no unscheduled commission stops at high-pressure souvenir emporiums. Your route is purely dedicated to your itinerary.",
  },
];

export const FLEET_VEHICLES: FleetVehicle[] = [
  {
    name: "Toyota Innova Crysta (Signature)",
    tagline: "The Gold Standard of Long-Distance & City Comfort",
    capacity: "Up to 5 Passengers • Executive Captain Seats",
    luggage: "3 Large + 2 Medium Bags",
    image:
      "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1200&q=80",
    features: [
      "Plush captain leather seats with individual recline",
      "Triple-zone climate control AC (essential for Punjab summers)",
      "Complimentary chilled mineral water, facial tissues & mints",
      "Multiple high-speed USB phone charging points",
      "Spacious boot for heavy suitcases and shopping bags",
      "Smoothest suspension for rural roads and highway transit",
    ],
  },
  {
    name: "Toyota Urban Cruiser / Premium Sedan",
    tagline: "Ideal for Solo Travelers, Couples & Quick Transfers",
    capacity: "Up to 3 Passengers • Quiet & Nimble",
    luggage: "2 Large Suitcases",
    image:
      "https://images.unsplash.com/photo-1550355291-bbee04a92027?auto=format&fit=crop&w=1200&q=80",
    features: [
      "Quiet, refined cabin for couples or business travelers",
      "Excellent maneuverability through narrow Amritsar streets",
      "Chilled AC, phone chargers, and quiet ride",
      "Punctual airport & railway station transfers",
      "Non-smoking, disciplined executive chauffeur",
    ],
  },
  {
    name: "Luxury Mini Coach (Force Urbania / Tempo)",
    tagline: "Crafted for Large Families & Multi-Gen Groups",
    capacity: "Up to 10–12 Passengers • Full Standing Height",
    luggage: "10+ Large Suitcases",
    image:
      "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=1200&q=80",
    features: [
      "Ergonomic individual high-back reclining bucket seats",
      "Powerful dual AC blowers for every passenger row",
      "Extra-large separate luggage hold in the rear",
      "Gentle step entry ideal for grandparents and young kids",
      "Equipped with public address mic for guided heritage stories",
    ],
  },
];
