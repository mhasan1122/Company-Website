"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { testimonials } from "@/lib/data/testimonials";

export default function Testimonials() {
  const duplicated = [...testimonials, ...testimonials];

  return (
    <section className="py-24 md:py-32 bg-surface/30 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-12">
        <SectionHeading
          overline="Client Love"
          title="What Our Clients Say"
          description="Real words from real clients who've trusted us with their most important projects."
        />
      </div>

      {/* Marquee container with fade edges */}
      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-primary to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-primary to-transparent z-10 pointer-events-none" />

        <div className="flex gap-6 animate-marquee" style={{ width: "max-content" }}>
          {duplicated.map((t, i) => (
            <div
              key={i}
              className="w-80 shrink-0 p-6 rounded-none border border-white/5 bg-surface/60 backdrop-blur-sm relative shadow-square"
            >
              <Quote size={24} className="text-accent/30 mb-3" />
              <p className="text-white/70 text-sm font-body leading-relaxed mb-4 line-clamp-4">
                &quot;{t.quote}&quot;
              </p>
              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-none bg-gradient-to-br ${t.gradient} flex items-center justify-center text-white font-heading font-bold text-sm shrink-0`}
                >
                  {t.initials}
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <p className="text-white text-sm font-heading font-semibold">{t.name}</p>
                    <span className="text-base">{t.flag}</span>
                  </div>
                  <p className="text-muted text-xs font-body">
                    {t.role}, {t.company}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
