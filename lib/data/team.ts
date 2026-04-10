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

/** Single light-theme badge style for all departments (cards sit on white/gray-50). */
export const deptBadgeClass =
  "bg-accent/10 text-accent border-accent/25";

export const deptColors: Record<DeptType, string> = {
  Engineering: deptBadgeClass,
  Design: deptBadgeClass,
  DevOps: deptBadgeClass,
  QA: deptBadgeClass,
  Mobile: deptBadgeClass,
  Management: deptBadgeClass,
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
    gradient: "from-red-500 to-red-700",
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
    gradient: "from-rose-600 to-red-700",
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
    gradient: "from-red-700 to-zinc-700",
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
    gradient: "from-red-600 to-rose-700",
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
