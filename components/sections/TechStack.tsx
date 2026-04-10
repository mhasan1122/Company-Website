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
              className="flex items-center gap-3 px-5 py-3 rounded-xl border border-gray-200 bg-white hover:border-accent/30 hover:bg-accent/5 transition-all duration-200 cursor-default shrink-0 group shadow-sm"
            >
              <span className="text-xl">{tech.icon}</span>
              <span className="text-gray-500 text-sm font-body font-medium group-hover:text-gray-900 transition-colors">
                {tech.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <section className="py-24 md:py-32 overflow-hidden bg-gray-50">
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
