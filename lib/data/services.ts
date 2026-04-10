export interface Service {
  id: string;
  icon: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  useCases: string[];
  technologies: string[];
  color: string;
}

export const services: Service[] = [
  {
    id: "custom-software",
    icon: "Monitor",
    title: "Custom Software Development",
    shortDesc: "Tailored web and desktop applications built to your exact specifications.",
    fullDesc:
      "We architect and build bespoke software solutions that solve real business problems. From workflow automation tools to complex enterprise platforms, our engineers deliver scalable, maintainable systems using modern technologies and best practices.",
    useCases: [
      "Enterprise resource planning (ERP) systems",
      "Workflow automation platforms",
      "SaaS product development",
      "Internal business tools",
      "Legacy system modernization",
    ],
    technologies: ["React", "Node.js", "Python", "PostgreSQL", "AWS", "Docker"],
    color: "from-cyan-500/10 to-blue-500/10",
  },
  {
    id: "mobile-apps",
    icon: "Smartphone",
    title: "Mobile App Development",
    shortDesc: "iOS & Android native and cross-platform apps that users love.",
    fullDesc:
      "We design and develop high-performance mobile applications that deliver exceptional user experiences. Whether native or cross-platform, our mobile apps are built for speed, reliability, and App Store success.",
    useCases: [
      "Consumer-facing mobile products",
      "Healthcare & fitness apps",
      "E-commerce mobile experiences",
      "Field service applications",
      "IoT-connected mobile apps",
    ],
    technologies: ["Flutter", "React Native", "Swift", "Kotlin", "Firebase", "REST APIs"],
    color: "from-violet-500/10 to-purple-500/10",
  },
  {
    id: "web-development",
    icon: "Globe",
    title: "Web Development",
    shortDesc: "Scalable, high-performance web solutions for modern businesses.",
    fullDesc:
      "From marketing websites to complex web applications, we build fast, accessible, and SEO-optimized web experiences. Our front-end engineers are masters of performance and our back-end teams build APIs that scale.",
    useCases: [
      "Corporate websites and landing pages",
      "Web application portals",
      "E-commerce platforms",
      "Content management systems",
      "Progressive web apps (PWA)",
    ],
    technologies: ["Next.js", "React", "Laravel", "Vue.js", "MySQL", "Redis"],
    color: "from-emerald-500/10 to-teal-500/10",
  },
  {
    id: "ai-ml",
    icon: "Brain",
    title: "AI & Machine Learning",
    shortDesc: "Intelligent automation and data-driven products that give you an edge.",
    fullDesc:
      "We build AI-powered solutions that automate repetitive work, surface hidden insights, and create intelligent user experiences. From predictive analytics to computer vision, our data science team delivers production-ready ML systems.",
    useCases: [
      "Predictive analytics and forecasting",
      "Natural language processing (NLP)",
      "Computer vision and image recognition",
      "Recommendation engines",
      "Intelligent process automation (RPA)",
    ],
    technologies: ["Python", "TensorFlow", "PyTorch", "FastAPI", "scikit-learn", "OpenAI API"],
    color: "from-orange-500/10 to-amber-500/10",
  },
  {
    id: "cloud-devops",
    icon: "Cloud",
    title: "Cloud & DevOps",
    shortDesc: "AWS, Azure, CI/CD pipelines and infrastructure that never sleeps.",
    fullDesc:
      "We help businesses migrate to the cloud, optimize infrastructure costs, and implement DevOps practices that speed up delivery. Our certified cloud engineers design resilient architectures with 99.9% uptime guarantees.",
    useCases: [
      "Cloud migration and modernization",
      "CI/CD pipeline setup",
      "Infrastructure as Code (IaC)",
      "Container orchestration",
      "Monitoring and observability",
    ],
    technologies: ["AWS", "Azure", "GCP", "Docker", "Kubernetes", "Terraform", "GitHub Actions"],
    color: "from-sky-500/10 to-indigo-500/10",
  },
  {
    id: "it-consulting",
    icon: "Briefcase",
    title: "IT Consulting",
    shortDesc: "Strategic digital transformation advisory for forward-thinking companies.",
    fullDesc:
      "Our senior consultants work alongside your leadership team to define technology strategies, evaluate vendor options, and create roadmaps for digital transformation. We bridge the gap between business objectives and technology execution.",
    useCases: [
      "Digital transformation strategy",
      "Technology stack assessment",
      "IT infrastructure audits",
      "Software vendor selection",
      "Agile process coaching",
    ],
    technologies: ["Business Analysis", "System Architecture", "Agile/Scrum", "TOGAF", "ITIL"],
    color: "from-pink-500/10 to-rose-500/10",
  },
];
