"use client";

import { motion } from "framer-motion";

interface Milestone {
  year: string;
  title: string;
  desc: string;
}

export default function AboutClient({ milestones }: { milestones: Milestone[] }) {
  return (
    <div className="relative">
      {/* Vertical line */}
      <div className="absolute left-[19px] md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-accent/40 via-violet/20 to-transparent" />

      <div className="space-y-8">
        {milestones.map((m, i) => {
          const isLeft = i % 2 === 0;
          return (
            <motion.div
              key={m.year}
              className={`relative flex items-start gap-6 ${
                isLeft ? "md:flex-row" : "md:flex-row-reverse"
              } flex-row`}
              initial={{ opacity: 0, x: isLeft ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              {/* Dot */}
              <div className="absolute left-0 md:left-1/2 w-10 h-10 rounded-none bg-gradient-to-br from-accent to-violet flex items-center justify-center shrink-0 z-10 -translate-x-0 md:-translate-x-1/2">
                <span className="text-white font-heading font-bold text-[10px]">{m.year.slice(2)}</span>
              </div>

              {/* Content — offset for mobile */}
              <div className={`ml-14 md:ml-0 md:w-[calc(50%-2rem)] ${isLeft ? "md:pr-8 md:text-right" : "md:pl-8"}`}>
                <div className="p-5 rounded-none border border-white/5 bg-surface/60 hover:border-accent/20 shadow-square hover:shadow-square-accent transition-all duration-200">
                  <div className="flex items-center gap-2 mb-2 flex-wrap">
                    <span className="text-accent text-xs font-heading font-bold">{m.year}</span>
                    <h3 className="font-heading font-semibold text-white text-sm">{m.title}</h3>
                  </div>
                  <p className="text-muted text-xs font-body leading-relaxed">{m.desc}</p>
                </div>
              </div>

              {/* Spacer for alternating layout */}
              <div className="hidden md:block md:w-[calc(50%-2rem)]" />
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
