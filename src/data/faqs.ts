export interface FAQItem {
  question: string;
  answer: string;
}

export const FAQ_SECTION_META = {
  eyebrow: "Clear & Transparent Answers",
  heading: "Frequently Asked Questions",
  subtitle:
    "Everything you need to know about private chauffeur travel, Gurudwara etiquette, Wagah Border timing, and family pacing in Amritsar.",
  conciergePrompt: "Have a custom question about your dates or group?",
  conciergeDescription:
    "Our private concierge is available on WhatsApp to answer specific questions regarding vehicle sizes, timing, and custom circuits.",
  conciergeWhatsAppUrl:
    "https://wa.me/?text=Hello%20Golden%20Luxe%20Tours,%20I%20have%20a%20question%20about%20planning%20a%20tour%20in%20Amritsar.",
};

export const FAQ_DATA: FAQItem[] = [
  {
    question: "What is included in the private chauffeur service?",
    answer:
      "Every tour includes a dedicated, climate-controlled vehicle (Toyota Innova Crysta or executive sedan) exclusively for your party. It covers fuel, highway tolls, dedicated parking fees, chilled bottled water, phone chargers, and a verified, polite chauffeur who knows Amritsar's routes and Gurudwara drop-off points.",
  },
  {
    question: "What should we wear and what etiquette is required at the Golden Temple?",
    answer:
      "All visitors must cover their heads (scarves are provided complimentary at entrances or you may bring your own) and remove footwear before stepping through the sanitizing footbaths. Modest clothing covering shoulders and knees is strictly required. Tobacco, alcohol, and leather items are prohibited inside the complex.",
  },
  {
    question: "How is the Wagah Border Beating Retreat ceremony coordinated?",
    answer:
      "The ceremony takes place daily at sunset at the Attari-Wagah border (~32 km from Amritsar). Your private chauffeur coordinates optimal afternoon departure timing so you avoid heavy traffic bottlenecks, navigate stadium security smoothly, and secure comfortable stadium seats before the military drills begin.",
  },
  {
    question: "Are hotel pickups and airport transfers included?",
    answer:
      "Yes, your chauffeur will greet you directly at your Amritsar hotel lobby at the scheduled morning time. We can also coordinate direct pickup or drop-off at Sri Guru Ram Dass Jee International Airport (ATQ) or Amritsar Railway Station upon request.",
  },
  {
    question: "Can the itinerary pacing be adjusted for elderly parents or children?",
    answer:
      "Yes, absolutely. Because all Golden Luxe Tours are 100% private, you set the pace. If elderly family members need extra time resting around the sacred sarovar, or wish to return to the hotel during peak afternoon heat, your chauffeur adapts the schedule effortlessly without any rush.",
  },
  {
    question: "What is the Kuch Khaas dining experience and can dietary preferences be accommodated?",
    answer:
      "Kuch Khaas is an intimate home dining immersion hosted inside a private Punjabi family residence. Meals are 100% vegetarian, prepared fresh with pure desi ghee and hand-ground spices. We happily accommodate allergies, Jain dietary rules, or mild spice levels for children and international guests.",
  },
];
