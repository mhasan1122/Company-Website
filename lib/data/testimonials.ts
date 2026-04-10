export interface Testimonial {
  quote: string;
  name: string;
  company: string;
  role: string;
  country: string;
  flag: string;
  initials: string;
  gradient: string;
}

export const testimonials: Testimonial[] = [
  {
    quote:
      "Kawaii Tech delivered our ERP platform on time and under budget. The team's technical depth and communication throughout the project was exceptional. Highly recommended for enterprise projects.",
    name: "Aminul Haque",
    company: "Dhaka Manufacturing Co.",
    role: "CEO",
    country: "Bangladesh",
    flag: "🇧🇩",
    initials: "AH",
    gradient: "from-cyan-600 to-blue-700",
  },
  {
    quote:
      "The multi-vendor marketplace they built for us handles thousands of transactions daily without a hiccup. Their understanding of Southeast Asian markets made all the difference in the UX decisions.",
    name: "Sarah Lim",
    company: "MarketHub Asia",
    role: "Founder",
    country: "Singapore",
    flag: "🇸🇬",
    initials: "SL",
    gradient: "from-violet-600 to-purple-700",
  },
  {
    quote:
      "The HealthTrack app exceeded our expectations in every way. Users love the clean UI, and we hit 10,000 downloads within 3 months of launch. The Firebase real-time chat works flawlessly.",
    name: "Dr. Nazneen Sultana",
    company: "HealthFirst BD",
    role: "Co-Founder",
    country: "Bangladesh",
    flag: "🇧🇩",
    initials: "NS",
    gradient: "from-emerald-600 to-teal-700",
  },
  {
    quote:
      "Their AI forecasting dashboard transformed how our sales team operates. 92% accuracy on predictions saved us from poor inventory decisions worth hundreds of thousands of dollars.",
    name: "Khalid Al-Rashid",
    company: "GulfTech Finance",
    role: "Head of Analytics",
    country: "UAE",
    flag: "🇦🇪",
    initials: "KA",
    gradient: "from-orange-600 to-amber-700",
  },
  {
    quote:
      "Five campuses, one system. The school management platform Kawaii built simplified our administration enormously. Parents love the portal, and our staff spend 50% less time on paperwork.",
    name: "Mohammad Shakil",
    company: "Green Valley Schools",
    role: "Director",
    country: "Bangladesh",
    flag: "🇧🇩",
    initials: "MS",
    gradient: "from-sky-600 to-indigo-700",
  },
  {
    quote:
      "The offline-first POS system was exactly what our rural outlets needed. Even with unstable internet, transactions process instantly and sync perfectly when connectivity returns.",
    name: "Rezaul Karim",
    company: "BanglaRetail Chain",
    role: "CTO",
    country: "Bangladesh",
    flag: "🇧🇩",
    initials: "RK",
    gradient: "from-pink-600 to-fuchsia-700",
  },
];
