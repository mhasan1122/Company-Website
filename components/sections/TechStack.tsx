"use client";

import SectionHeading from "@/components/ui/SectionHeading";
import { techStack } from "@/lib/data/techStack";

export default function TechStack() {
  const row1 = techStack.slice(0, 8);
  const row2 = techStack.slice(8);

  const Row = ({
    items,
    reverse = false,
  }: {
    items: typeof techStack;
    reverse?: boolean;
  }) => {
    const doubled = [...items, ...items, ...items];
    return (
      <div className="overflow-hidden">
        <div
          className={`flex gap-4 ${reverse ? "animate-marquee-reverse" : "animate-marquee"}`}
          style={{ width: "max-content" }}
        >
          {doubled.map((tech, i) => (
            <div
              key={`${tech.name}-${i}`}
              className="flex items-center gap-3 px-5 py-3 rounded-none border border-white/8 bg-surface/60 backdrop-blur-sm hover:border-accent/20 hover:bg-accent/5 shadow-square hover:shadow-square-accent transition-all duration-200 cursor-default shrink-0 group"
            >
              <span className="text-xl">{tech.icon}</span>
              <span className="text-white/60 text-sm font-body font-medium group-hover:text-white transition-colors">
                {tech.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <section className="py-24 md:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-12">
        <SectionHeading
          overline="Technologies We Master"
          title="Our Tech Arsenal"
          description="We stay at the cutting edge of the technology landscape to deliver future-proof solutions."
        />
      </div>

      <div className="space-y-4">
        <Row items={row1} />
        <Row items={row2} reverse />
      </div>
    </section>
  );
}
