export interface Project {
  id: string;
  title: string;
  category: string;
  tags: string[];
  description: string;
  gradient: string;
  featured: boolean;
  year: string;
  client: string;
  impact: string[];
  link: string;
  challenge?: string;
  solution?: string;
  teamSize?: number;
  timeline?: string;
  features?: string[];
}

export const projects: Project[] = [
  {
    id: "erp-platform",
    title: "Enterprise ERP Platform",
    category: "Enterprise",
    tags: ["React", "Node.js", "PostgreSQL", "AWS"],
    description: "A full-suite ERP system for a Dhaka-based manufacturing company managing HR, inventory, and finance.",
    gradient: "from-blue-900 to-cyan-800",
    featured: true,
    year: "2023",
    client: "Confidential – Manufacturing Sector",
    impact: ["40% reduction in manual workflows", "Real-time inventory tracking", "500+ daily active users"],
    link: "/portfolio/erp-platform",
    challenge: "The client was operating with disconnected spreadsheets and legacy systems across HR, inventory, and finance departments. Manual data entry led to costly errors, delayed reporting, and limited visibility into operations.",
    solution: "We designed and built a unified ERP platform with role-based access, real-time dashboards, and automated workflows. The modular architecture allows each department to operate independently while sharing a single source of truth.",
    teamSize: 6,
    timeline: "8 months",
    features: [
      "Role-based access control with 12 permission levels",
      "Real-time inventory tracking with barcode integration",
      "Automated payroll and HR management",
      "Financial reporting and analytics dashboard",
      "Multi-branch support with centralized data",
      "Email/SMS notification system",
    ],
  },
  {
    id: "ecommerce-app",
    title: "Multi-Vendor E-Commerce App",
    category: "E-Commerce",
    tags: ["Next.js", "Laravel", "MySQL", "Stripe"],
    description: "A scalable marketplace platform with vendor dashboards, payment integration, and order tracking.",
    gradient: "from-violet-900 to-purple-700",
    featured: true,
    year: "2023",
    client: "Retail Startup – Southeast Asia",
    impact: ["3,000+ product listings", "Integrated payment gateway", "Multi-language support"],
    link: "/portfolio/ecommerce-app",
    challenge: "The client needed a multi-vendor marketplace that could scale to hundreds of vendors while maintaining performance, supporting multiple payment methods across Southeast Asian markets.",
    solution: "Built a Next.js storefront with a Laravel API backend. Implemented vendor onboarding flows, product management, Stripe + local payment gateway integrations, and an order management system with real-time tracking.",
    teamSize: 5,
    timeline: "6 months",
    features: [
      "Multi-vendor onboarding and dashboard",
      "Stripe + local payment gateway integration",
      "Order tracking with real-time status updates",
      "Multi-language and multi-currency support",
      "Advanced search and filtering",
      "Vendor analytics and revenue dashboard",
    ],
  },
  {
    id: "health-mobile",
    title: "HealthTrack Mobile App",
    category: "Mobile App",
    tags: ["Flutter", "Firebase", "REST API"],
    description: "A cross-platform health monitoring app with appointment booking, vitals tracking, and doctor chat.",
    gradient: "from-emerald-900 to-teal-700",
    featured: true,
    year: "2024",
    client: "Healthcare Startup – Bangladesh",
    impact: ["10,000+ downloads", "4.7★ Play Store rating", "Real-time doctor messaging"],
    link: "/portfolio/health-mobile",
    challenge: "Patients in Bangladesh lacked easy access to healthcare monitoring tools. The client wanted a solution that worked on low-end devices with intermittent connectivity while maintaining HIPAA-compliant data security.",
    solution: "Developed a Flutter app with offline-first architecture using local SQLite caching. Firebase Firestore handles real-time sync, while a custom REST API manages appointments, health records, and doctor communications.",
    teamSize: 4,
    timeline: "5 months",
    features: [
      "Vitals tracking (blood pressure, glucose, heart rate)",
      "Doctor appointment booking and reminders",
      "Real-time in-app messaging with doctors",
      "Health report generation and export",
      "Offline-first with background sync",
      "Push notifications for medication reminders",
    ],
  },
  {
    id: "ai-analytics",
    title: "AI Sales Analytics Dashboard",
    category: "AI / ML",
    tags: ["Python", "FastAPI", "React", "TensorFlow"],
    description: "Predictive sales forecasting tool using ML models trained on 3 years of client transaction data.",
    gradient: "from-orange-900 to-rose-800",
    featured: false,
    year: "2024",
    client: "Fintech Company – Middle East",
    impact: ["92% forecast accuracy", "Reduced reporting time by 70%", "Real-time data pipeline"],
    link: "/portfolio/ai-analytics",
    challenge: "The client's sales team spent hours manually compiling reports and had no ability to predict future revenue. Decisions were reactive rather than data-driven.",
    solution: "Built a machine learning pipeline using TensorFlow for time-series forecasting, with a FastAPI backend and React dashboard. The system ingests transactional data in real-time and provides actionable insights.",
    teamSize: 4,
    timeline: "4 months",
    features: [
      "ML-powered sales forecasting with 92% accuracy",
      "Real-time data ingestion pipeline",
      "Interactive visualization with drill-down charts",
      "Automated weekly report generation",
      "Anomaly detection and alerts",
      "Role-based dashboard access",
    ],
  },
  {
    id: "school-mgmt",
    title: "School Management System",
    category: "Web App",
    tags: ["Laravel", "Vue.js", "MySQL"],
    description: "Complete institution management covering admissions, attendance, exams, and fee collection.",
    gradient: "from-sky-900 to-indigo-800",
    featured: false,
    year: "2022",
    client: "Private School Chain – Dhaka",
    impact: ["5 campuses managed", "2,000+ students onboarded", "Automated fee reminders"],
    link: "/portfolio/school-mgmt",
    challenge: "Managing five school campuses with disparate systems caused data inconsistencies, communication gaps between administration and parents, and slow fee collection processes.",
    solution: "Developed a centralized multi-campus management system with modules for admissions, attendance tracking, examination management, and automated fee collection with SMS reminders.",
    teamSize: 3,
    timeline: "7 months",
    features: [
      "Multi-campus administration panel",
      "Student admissions and enrollment",
      "Automated attendance via QR codes",
      "Exam scheduling and result publication",
      "Online fee collection with SMS reminders",
      "Parent portal for real-time updates",
    ],
  },
  {
    id: "pos-system",
    title: "Retail POS & Inventory System",
    category: "Enterprise",
    tags: ["Electron", "React", "SQLite", "Node.js"],
    description: "Offline-first point-of-sale application for retail chains with barcode scanning and real-time sync.",
    gradient: "from-pink-900 to-fuchsia-800",
    featured: false,
    year: "2023",
    client: "Retail Chain – Bangladesh",
    impact: ["15 outlets deployed", "Offline-first architecture", "99.9% uptime"],
    link: "/portfolio/pos-system",
    challenge: "Retail outlets in rural Bangladesh faced unreliable internet connectivity. Existing cloud POS solutions failed during outages, causing transaction losses and frustrated cashiers.",
    solution: "Built an Electron desktop application with SQLite for local data persistence. Transactions are processed offline and sync to the central server when connectivity is restored, ensuring zero data loss.",
    teamSize: 3,
    timeline: "4 months",
    features: [
      "Offline-first transaction processing",
      "Barcode scanner integration",
      "Real-time inventory sync when online",
      "Multi-outlet centralized reporting",
      "Thermal receipt printing support",
      "End-of-day cash reconciliation",
    ],
  },
];

export const getProjectById = (id: string): Project | undefined =>
  projects.find((p) => p.id === id);

export const getFeaturedProjects = (): Project[] =>
  projects.filter((p) => p.featured);

export const getProjectsByCategory = (category: string): Project[] =>
  category === "All" ? projects : projects.filter((p) => p.category === category);
