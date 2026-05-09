import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import GlowButton from "@/components/ui/GlowButton";
import LeaderCard from "@/components/team/LeaderCard";
import { leadership } from "@/lib/data/team";
import AboutClient from "./AboutClient";

export const metadata: Metadata = {
  title: "About — Our Story & Mission",
  description:
    "Learn about Kawaii Advanced Technology & Solution Ltd. — our story, mission, values, and the team driving innovation from Dhaka, Bangladesh.",
};

const milestones = [
  {
    year: "2020",
    title: "Founded",
    desc: "Kawaii Advanced Technology & Solution Ltd. was founded in Dhaka, Bangladesh with a vision to deliver world-class software.",
  },
  {
    year: "2021",
    title: "First Major Client",
    desc: "Secured our first enterprise client and delivered a full-stack web platform ahead of schedule.",
  },
  {
    year: "2022",
    title: "Team Expansion",
    desc: "Grew to 10+ engineers, designers, and project managers. Launched our first mobile application.",
  },
  {
    year: "2023",
    title: "International Reach",
    desc: "Expanded to serve clients across 5 countries including UAE, Singapore, and the UK.",
  },
  {
    year: "2024",
    title: "AI & ML Division",
    desc: "Launched dedicated AI/ML practice. Delivered our first predictive analytics platform.",
  },
  {
    year: "2025",
    title: "50+ Projects",
    desc: "Crossed the milestone of 50 successful projects with 100% client satisfaction rate.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_-10%,rgba(0,212,255,0.07),transparent)]" />
        <div className="max-w-7xl mx-auto px-6 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block text-accent text-xs font-heading font-semibold tracking-[0.2em] uppercase mb-4 px-3 py-1 rounded-none border border-accent/20 bg-accent/5">
                Our Story
              </span>
              <h1
                className="font-heading font-bold text-white mb-6 leading-tight"
                style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)" }}
              >
                We Build Software<br />
                <span className="text-gradient">That Matters</span>
              </h1>
              <p className="text-muted text-lg font-body leading-relaxed mb-6">
                Founded in 2020 in Dhaka, Bangladesh, Kawaii Advanced Technology & Solution Ltd. was born from a simple belief: that quality and innovation are not mutually exclusive — they&apos;re inseparable.
              </p>
              <p className="text-muted text-base font-body leading-relaxed mb-8">
                We started as a small team of passionate engineers and have grown into a full-service software development company trusted by clients across 5+ countries. Our tagline — <em className="text-white/80">&quot;Quality Innovation is the Key&quot;</em> — is not just marketing; it&apos;s how we approach every sprint, every decision, and every deployment.
              </p>
              <GlowButton href="/contact" variant="primary">
                Work With Us <ArrowRight size={16} />
              </GlowButton>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { value: "2020", label: "Year Founded", color: "text-accent" },
                { value: "5+", label: "Countries Served", color: "text-violet" },
                { value: "50+", label: "Projects Completed", color: "text-accent" },
                { value: "100%", label: "Client Satisfaction", color: "text-emerald-400" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="p-6 rounded-none border border-white/5 bg-surface/60 text-center shadow-square"
                >
                  <div className={`font-heading font-bold text-3xl mb-1 ${stat.color}`}>
                    {stat.value}
                  </div>
                  <div className="text-muted text-sm font-body">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-16 md:py-24 bg-surface/30">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            overline="Mission & Values"
            title="What Drives Us Every Day"
            className="mb-12"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: "🎯",
                title: "Our Mission",
                desc: "To empower businesses worldwide with reliable, innovative software solutions — built with craftsmanship, delivered with integrity.",
              },
              {
                icon: "👁️",
                title: "Our Vision",
                desc: "To be the most trusted software partner for forward-thinking companies, known for quality, speed, and long-term value creation.",
              },
              {
                icon: "💎",
                title: "Our Values",
                desc: "Quality first. Client success above all. Continuous learning. Radical transparency. Long-term thinking over short-term gains.",
              },
            ].map((item, i) => (
              <div key={i} className="p-6 rounded-none border border-white/5 bg-surface/40 shadow-square">
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="font-heading font-semibold text-white text-lg mb-3">{item.title}</h3>
                <p className="text-muted text-sm font-body leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-6">
          <SectionHeading
            overline="Our Journey"
            title="Milestones That Shaped Us"
            className="mb-16"
          />
          <AboutClient milestones={milestones} />
        </div>
      </section>

      {/* Leadership */}
      <section className="py-16 md:py-24 bg-surface/30">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            overline="Leadership"
            title="Faces Behind the Company"
            className="mb-12"
          />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {leadership.slice(0, 4).map((leader, i) => (
              <LeaderCard key={leader.name} leader={leader} index={i} />
            ))}
          </div>
          <div className="text-center mt-10">
            <GlowButton href="/team" variant="ghost">
              Meet the Full Team <ArrowRight size={16} />
            </GlowButton>
          </div>
        </div>
      </section>

      {/* Sister company */}
      <section className="py-12 bg-surface/50 border-t border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-muted text-sm font-body text-center sm:text-left">
            A proud sister concern of the{" "}
            <span className="text-white font-semibold">Kawaii Group</span> —
            a diversified holding company with interests in technology, media, and education.
          </p>
          <span className="px-4 py-1.5 rounded-none border border-white/10 bg-white/3 text-white/50 text-xs font-body shrink-0">
            Kawaii Group
          </span>
        </div>
      </section>
    </>
  );
}
