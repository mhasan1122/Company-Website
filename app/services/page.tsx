import type { Metadata } from "next";
import { Monitor, Smartphone, Globe, Brain, Cloud, Briefcase, ArrowRight } from "lucide-react";
import { services } from "@/lib/data/services";
import SectionHeading from "@/components/ui/SectionHeading";
import GlowButton from "@/components/ui/GlowButton";
import CTABanner from "@/components/sections/CTABanner";
import ServicesPageClient from "./ServicesPageClient";

export const metadata: Metadata = {
  title: "Services — End-to-End Software Solutions",
  description:
    "Explore our full range of software development and IT consulting services: custom software, mobile apps, web development, AI/ML, cloud & DevOps.",
};

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden bg-white">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_-10%,rgba(200,16,46,0.08),transparent)]" />
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "linear-gradient(rgba(200,16,46,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(200,16,46,0.03) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        <div className="max-w-7xl mx-auto px-6 text-center relative">
          <span className="inline-block text-accent text-xs font-heading font-semibold tracking-[0.2em] uppercase mb-4 px-3 py-1 rounded-full border border-accent/20 bg-accent/5">
            What We Offer
          </span>
          <h1
            className="font-heading font-bold text-gray-900 mb-6 leading-tight"
            style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}
          >
            End-to-End{" "}
            <span className="text-gradient">Software Solutions</span>
          </h1>
          <p className="text-muted text-lg max-w-2xl mx-auto font-body leading-relaxed mb-8">
            From ideation to launch and beyond — we cover every stage of your digital journey with world-class expertise.
          </p>
          <GlowButton href="/contact" variant="primary" size="lg">
            Get a Free Consultation <ArrowRight size={18} />
          </GlowButton>
        </div>
      </section>

      {/* Services grid */}
      <ServicesPageClient />

      {/* Process section */}
      <section className="py-24 md:py-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            overline="How We Work"
            title="Our Development Process"
            description="A proven, transparent process that keeps you informed and in control at every stage."
            className="mb-16"
          />

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              { step: "01", title: "Discovery", icon: "🔍", desc: "We deep-dive into your business goals, users, and technical requirements." },
              { step: "02", title: "Design", icon: "🎨", desc: "UX wireframes, system architecture, and design system creation." },
              { step: "03", title: "Development", icon: "💻", desc: "Agile sprints with regular demos. Clean, tested, documented code." },
              { step: "04", title: "Testing", icon: "🧪", desc: "Comprehensive QA: unit, integration, E2E, and performance testing." },
              { step: "05", title: "Launch", icon: "🚀", desc: "Smooth deployment to production with CI/CD and monitoring setup." },
              { step: "06", title: "Support", icon: "🛡️", desc: "Post-launch support, monitoring, and iterative improvements." },
            ].map((phase, i) => (
              <div key={i} className="relative group">
                {i < 5 && (
                  <div className="hidden lg:block absolute top-10 left-full w-full h-px bg-gradient-to-r from-accent/20 to-transparent z-10 -translate-y-0.5" />
                )}
                <div className="p-5 rounded-2xl border border-gray-200 bg-white hover:border-accent/20 transition-all duration-300 hover:shadow-[0_4px_20px_rgba(200,16,46,0.10)] text-center h-full shadow-sm">
                  <div className="text-3xl mb-3">{phase.icon}</div>
                  <div className="text-accent text-xs font-heading font-bold mb-1">{phase.step}</div>
                  <h3 className="font-heading font-semibold text-gray-900 text-sm mb-2">{phase.title}</h3>
                  <p className="text-muted text-xs font-body leading-relaxed">{phase.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
