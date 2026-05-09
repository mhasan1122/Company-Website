import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Calendar, Users, Layers, ExternalLink, CheckCircle2 } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { getProjectById, projects } from "@/lib/data/projects";
import ImpactMetrics from "@/components/portfolio/ImpactMetrics";
import ArchDiagram from "@/components/portfolio/ArchDiagram";
import ScreenshotGallery from "@/components/portfolio/ScreenshotGallery";
import GlowButton from "@/components/ui/GlowButton";
import ProjectCard from "@/components/portfolio/ProjectCard";

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectById(slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: `${project.title} — Case Study`,
    description: project.description,
  };
}

function generateScreenshots(project: { gradient: string; title: string }) {
  const labels = [
    "Dashboard Overview",
    "Analytics View",
    "User Management",
    "Settings Panel",
    "Mobile View",
    "Reports Module",
  ];
  const gradients = [
    project.gradient,
    "from-slate-800 to-slate-700",
    "from-indigo-900 to-blue-800",
    "from-gray-800 to-gray-700",
    "from-zinc-800 to-zinc-700",
    "from-neutral-800 to-neutral-700",
  ];
  return labels.map((label, i) => ({
    src: "",
    alt: label,
    gradient: gradients[i] || gradients[0],
  }));
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectById(slug);

  if (!project) notFound();

  const relatedProjects = projects
    .filter((p) => p.id !== project.id)
    .slice(0, 3);

  const screenshots = generateScreenshots(project);

  return (
    <>
      {/* Hero */}
      <section className={`relative pt-32 pb-20 overflow-hidden bg-gradient-to-br ${project.gradient}`}>
        <div className="absolute inset-0 bg-black/60" />
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
        <div className="max-w-7xl mx-auto px-6 relative">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 text-white/50 text-sm font-body hover:text-white mb-8 transition-colors"
          >
            <ArrowLeft size={16} /> Back to Portfolio
          </Link>

          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="px-3 py-1 rounded-none bg-white/10 backdrop-blur-sm border border-white/20 text-white/80 text-xs font-body font-medium">
              {project.category}
            </span>
            <span className="text-white/40 text-xs font-body">{project.year}</span>
          </div>

          <h1
            className="font-heading font-bold text-white mb-4 max-w-3xl leading-tight"
            style={{ fontSize: "clamp(2rem, 5vw, 4rem)" }}
          >
            {project.title}
          </h1>
          <p className="text-white/60 text-lg font-body max-w-2xl leading-relaxed mb-8">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-3">
            <GlowButton href="#" variant="primary" size="sm">
              <ExternalLink size={14} /> View Live Demo
            </GlowButton>
            <GlowButton href="#" variant="ghost" size="sm">
              <FaGithub size={14} /> GitHub
            </GlowButton>
          </div>
        </div>
      </section>

      {/* Overview strip */}
      <section className="py-8 border-b border-white/5 bg-surface/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 divide-y sm:divide-y-0 sm:divide-x divide-white/5">
            <div className="flex items-center gap-3 py-4 sm:py-0 sm:px-6 first:pl-0">
              <Calendar size={20} className="text-accent shrink-0" />
              <div>
                <p className="text-white/40 text-xs font-body uppercase tracking-wide">Timeline</p>
                <p className="text-white font-heading font-semibold">{project.timeline ?? "6 months"}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 py-4 sm:py-0 sm:px-6">
              <Users size={20} className="text-accent shrink-0" />
              <div>
                <p className="text-white/40 text-xs font-body uppercase tracking-wide">Team Size</p>
                <p className="text-white font-heading font-semibold">{project.teamSize ?? 4} engineers</p>
              </div>
            </div>
            <div className="flex items-center gap-3 py-4 sm:py-0 sm:px-6">
              <Layers size={20} className="text-accent shrink-0" />
              <div>
                <p className="text-white/40 text-xs font-body uppercase tracking-wide">Client</p>
                <p className="text-white font-heading font-semibold text-sm">{project.client}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 py-16 space-y-16">
        {/* The Challenge */}
        <section>
          <h2 className="font-heading font-bold text-white text-2xl md:text-3xl mb-8">
            The <span className="text-gradient">Challenge</span>
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="p-6 rounded-none border border-white/5 bg-surface/40 shadow-square">
              <p className="text-white/70 font-body leading-relaxed">
                {project.challenge ?? "The client faced a significant technical challenge that required innovative solutions and careful architectural planning. The existing system was unable to scale and lacked the features needed to support their growing business."}
              </p>
            </div>
            <div className="p-6 rounded-none border border-white/5 bg-surface/40 shadow-square">
              <h4 className="text-white/40 text-xs font-heading font-semibold uppercase tracking-widest mb-4">Key Challenges</h4>
              <ul className="space-y-3">
                {["Scalability limitations in existing system", "Complex data management requirements", "Need for real-time processing capabilities", "Integration with multiple third-party services"].map((c, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-none bg-red-400 mt-2 shrink-0" />
                    <span className="text-white/60 text-sm font-body">{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Our Solution */}
        <section>
          <h2 className="font-heading font-bold text-white text-2xl md:text-3xl mb-8">
            Our <span className="text-gradient">Solution</span>
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 p-6 rounded-none border border-white/5 bg-surface/40 shadow-square">
              <p className="text-white/70 font-body leading-relaxed mb-6">
                {project.solution ?? "We designed a comprehensive solution that addressed all the core challenges. Our approach combined modern architecture patterns with proven technologies to deliver a system that not only solved the immediate problem but was built to scale."}
              </p>
              {project.features && (
                <div className="space-y-3">
                  <h4 className="text-white/40 text-xs font-heading font-semibold uppercase tracking-widest mb-3">Key Features Delivered</h4>
                  {project.features.map((feature, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <CheckCircle2 size={16} className="text-accent shrink-0 mt-0.5" />
                      <span className="text-white/70 text-sm font-body">{feature}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div className="space-y-4">
              <div className="p-5 rounded-none border border-white/5 bg-surface/40 shadow-square">
                <h4 className="text-white/40 text-xs font-heading font-semibold uppercase tracking-widest mb-3">Tech Stack</h4>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="px-2.5 py-1 rounded-none bg-accent/10 border border-accent/20 text-accent text-xs font-body">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Architecture */}
        <section>
          <h2 className="font-heading font-bold text-white text-2xl md:text-3xl mb-8">
            Tech <span className="text-gradient">Architecture</span>
          </h2>
          <ArchDiagram />
        </section>

        {/* Impact */}
        <section>
          <h2 className="font-heading font-bold text-white text-2xl md:text-3xl mb-8">
            Key <span className="text-gradient">Results</span>
          </h2>
          <ImpactMetrics impact={project.impact} />
        </section>

        {/* Screenshots */}
        <section>
          <h2 className="font-heading font-bold text-white text-2xl md:text-3xl mb-8">
            Screenshots & <span className="text-gradient">Mockups</span>
          </h2>
          <ScreenshotGallery screenshots={screenshots} />
        </section>

        {/* Related projects */}
        <section>
          <h2 className="font-heading font-bold text-white text-2xl md:text-3xl mb-8">
            Related <span className="text-gradient">Projects</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedProjects.map((p, i) => (
              <ProjectCard key={p.id} project={p} index={i} />
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="py-12 px-8 rounded-none border border-white/5 bg-gradient-to-br from-accent/5 to-violet/5 text-center shadow-square">
          <p className="text-muted text-sm font-body mb-2">Have a similar project in mind?</p>
          <h3 className="font-heading font-bold text-white text-2xl mb-6">
            Let&apos;s <span className="text-gradient">Talk</span>
          </h3>
          <GlowButton href="/contact" variant="primary" size="lg">
            Start Your Project <ArrowRight size={18} />
          </GlowButton>
        </section>
      </div>
    </>
  );
}
