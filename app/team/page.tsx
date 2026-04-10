import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { leadership, teamMembers } from "@/lib/data/team";
import SectionHeading from "@/components/ui/SectionHeading";
import GlowButton from "@/components/ui/GlowButton";
import LeaderCard from "@/components/team/LeaderCard";
import TeamMemberCard from "@/components/team/TeamMemberCard";
import CultureCard from "@/components/team/CultureCard";

export const metadata: Metadata = {
  title: "Team — The People Behind the Code",
  description:
    "Meet the passionate engineers, designers, and strategists at Kawaii Tech committed to building world-class software.",
};

const cultureValues = [
  {
    icon: "🚀",
    title: "Innovation First",
    description: "We push boundaries in every sprint, experimenting with new approaches to solve hard problems.",
  },
  {
    icon: "🤝",
    title: "Client Partnership",
    description: "We think of your success as ours. Your goals drive every decision we make.",
  },
  {
    icon: "🌍",
    title: "Global Mindset",
    description: "Built in Bangladesh, delivered worldwide. We bring international standards to every project.",
  },
  {
    icon: "⚡",
    title: "Agile Excellence",
    description: "Fast, iterative, and quality-driven. We ship regularly and improve continuously.",
  },
];

export default function TeamPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden bg-white">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(200,16,46,0.07),transparent)]" />

        {/* Constellation dots — deterministic positions so SSR matches client (no Math.random). */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {Array.from({ length: 40 }).map((_, i) => {
            const left = (i * 47 + (i * i * 13)) % 100;
            const top = (i * 31 + (i * i * 7)) % 100;
            const delay = ((i * 23) % 300) / 100;
            return (
              <div
                key={i}
                className="absolute w-1 h-1 rounded-full bg-white/20"
                style={{
                  left: `${left}%`,
                  top: `${top}%`,
                  animationDelay: `${delay}s`,
                  animation: "pulse 3s ease-in-out infinite",
                }}
              />
            );
          })}
        </div>

        <div className="max-w-7xl mx-auto px-6 text-center relative">
          <span className="inline-block text-accent text-xs font-heading font-semibold tracking-[0.2em] uppercase mb-4 px-3 py-1 rounded-full border border-accent/20 bg-accent/5">
            Our Team
          </span>
          <h1
            className="font-heading font-bold text-gray-900 mb-6 leading-tight"
            style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}
          >
            The People Behind{" "}
            <span className="text-gradient">the Code</span>
          </h1>
          <p className="text-muted text-lg max-w-2xl mx-auto font-body leading-relaxed">
            A passionate team of engineers, designers, and strategists committed to building world-class software.
          </p>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            overline="Leadership"
            title="Guiding the Vision"
            description="Our senior leaders bring decades of combined experience in software, business, and design."
            className="mb-12"
          />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {leadership.map((leader, i) => (
              <LeaderCard key={leader.name} leader={leader} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Core Team */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            overline="Engineering & Design"
            title="The Core Team"
            description="The talented individuals who write the code, design the pixels, and ship the products."
            className="mb-12"
          />
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-5">
            {teamMembers.map((member, i) => (
              <TeamMemberCard key={member.name} member={member} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Culture & Values */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            overline="Culture & Values"
            title="How We Work & Why We're Different"
            className="mb-12"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {cultureValues.map((value, i) => (
              <CultureCard
                key={value.title}
                icon={value.icon}
                title={value.title}
                description={value.description}
                index={i}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Join CTA */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <div className="p-10 rounded-2xl border border-gray-200 bg-white shadow-sm">
            <h2 className="font-heading font-bold text-gray-900 text-2xl md:text-3xl mb-3">
              Want to Work With Us?
            </h2>
            <p className="text-muted font-body mb-8">
              We&apos;re always looking for talented engineers, designers, and problem-solvers who want to build world-class software.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <GlowButton href="/contact" variant="primary">
                See Open Positions
              </GlowButton>
              <GlowButton href="mailto:careers@kawaiibd.com" variant="ghost" external>
                <Mail size={16} />
                Send Your CV
              </GlowButton>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
