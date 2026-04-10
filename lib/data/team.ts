export interface Leader {
  name: string;
  title: string;
  bio: string;
  skills: string[];
  linkedin: string;
  github: string;
  avatar: string;
  initials: string;
  gradient: string;
}

export interface TeamMember {
  name: string;
  role: string;
  dept: DeptType;
  skills: string[];
  initials: string;
}

export type DeptType =
  | "Engineering"
  | "Design"
  | "DevOps"
  | "QA"
  | "Mobile"
  | "Management";

export const deptColors: Record<DeptType, string> = {
  Engineering: "bg-cyan-900/50 text-cyan-300 border-cyan-700",
  Design: "bg-violet-900/50 text-violet-300 border-violet-700",
  DevOps: "bg-orange-900/50 text-orange-300 border-orange-700",
  QA: "bg-emerald-900/50 text-emerald-300 border-emerald-700",
  Mobile: "bg-pink-900/50 text-pink-300 border-pink-700",
  Management: "bg-sky-900/50 text-sky-300 border-sky-700",
};

export const leadership: Leader[] = [
  {
    name: "Md. Rakibul Islam",
    title: "Chief Executive Officer",
    bio: "Visionary leader with 10+ years in software and business development. Drives company strategy, partnerships, and global expansion.",
    skills: ["Leadership", "Strategy", "Business Development", "Partnerships"],
    linkedin: "#",
    github: "#",
    avatar: "/images/team/ceo.jpg",
    initials: "RI",
    gradient: "from-cyan-500 to-blue-600",
  },
  {
    name: "Fatema Akter",
    title: "Chief Technology Officer",
    bio: "Full-stack architect with deep expertise in cloud-native systems, microservices, and AI integration. Leads all engineering decisions.",
    skills: ["System Architecture", "Cloud", "AI/ML", "Node.js", "Python"],
    linkedin: "#",
    github: "#",
    avatar: "/images/team/cto.jpg",
    initials: "FA",
    gradient: "from-violet-500 to-purple-600",
  },
  {
    name: "Tanvir Ahmed",
    title: "Head of Product & Design",
    bio: "UX strategist and product thinker who bridges business goals with delightful user experiences. Led design for 20+ shipped products.",
    skills: ["Product Strategy", "UI/UX", "Figma", "User Research"],
    linkedin: "#",
    github: "#",
    avatar: "/images/team/head-design.jpg",
    initials: "TA",
    gradient: "from-emerald-500 to-teal-600",
  },
  {
    name: "Nusrat Jahan",
    title: "Head of Client Success",
    bio: "Relationship-first leader ensuring every client gets outstanding service from kickoff to delivery. Manages global client accounts.",
    skills: ["Client Relations", "Project Management", "Agile", "Communication"],
    linkedin: "#",
    github: "#",
    avatar: "/images/team/head-client.jpg",
    initials: "NJ",
    gradient: "from-orange-500 to-pink-600",
  },
];

export const teamMembers: TeamMember[] = [
  {
    name: "Sabbir Hossain",
    role: "Senior Full-Stack Developer",
    dept: "Engineering",
    skills: ["React", "Node.js", "MongoDB"],
    initials: "SH",
  },
  {
    name: "Mim Akter",
    role: "UI/UX Designer",
    dept: "Design",
    skills: ["Figma", "Framer", "Illustrator"],
    initials: "MA",
  },
  {
    name: "Rafi Islam",
    role: "Mobile Developer",
    dept: "Mobile",
    skills: ["Flutter", "React Native", "Firebase"],
    initials: "RI",
  },
  {
    name: "Sumaiya Khatun",
    role: "Backend Engineer",
    dept: "Engineering",
    skills: ["Python", "Django", "PostgreSQL"],
    initials: "SK",
  },
  {
    name: "Mehedi Hasan",
    role: "DevOps Engineer",
    dept: "DevOps",
    skills: ["Docker", "AWS", "CI/CD", "Kubernetes"],
    initials: "MH",
  },
  {
    name: "Lamiya Binte",
    role: "QA Engineer",
    dept: "QA",
    skills: ["Selenium", "Postman", "Jest"],
    initials: "LB",
  },
  {
    name: "Nayeem Chowdhury",
    role: "Frontend Developer",
    dept: "Engineering",
    skills: ["Next.js", "TypeScript", "Tailwind"],
    initials: "NC",
  },
  {
    name: "Taslima Begum",
    role: "Project Manager",
    dept: "Management",
    skills: ["Jira", "Agile", "Scrum"],
    initials: "TB",
  },
  {
    name: "Ariful Islam",
    role: "AI/ML Engineer",
    dept: "Engineering",
    skills: ["Python", "TensorFlow", "Pandas"],
    initials: "AI",
  },
  {
    name: "Tasnia Alam",
    role: "Graphic Designer",
    dept: "Design",
    skills: ["Photoshop", "After Effects", "Canva"],
    initials: "TA",
  },
  {
    name: "Shahriar Kabir",
    role: "Database Administrator",
    dept: "Engineering",
    skills: ["MySQL", "PostgreSQL", "Redis"],
    initials: "SK",
  },
  {
    name: "Nafisa Rahman",
    role: "Business Analyst",
    dept: "Management",
    skills: ["Requirement Analysis", "Documentation", "Stakeholder Mgmt"],
    initials: "NR",
  },
];
