"use client";

import { motion } from "framer-motion";

const categories = ["All", "Web App", "Mobile App", "AI / ML", "Enterprise", "E-Commerce"];

interface ProjectFilterProps {
  active: string;
  onChange: (cat: string) => void;
}

export default function ProjectFilter({ active, onChange }: ProjectFilterProps) {
  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide no-scrollbar">
      {categories.map((cat) => {
        const isActive = active === cat;
        return (
          <button
            key={cat}
            onClick={() => onChange(cat)}
            className={`relative shrink-0 px-4 py-2 rounded-full text-sm font-body font-medium transition-all duration-200 ${
              isActive
                ? "text-accent bg-accent/10 border border-accent/30"
                : "text-muted border border-gray-200 hover:text-gray-900 hover:border-gray-300"
            }`}
          >
            {isActive && (
              <motion.span
                layoutId="filter-bg"
                className="absolute inset-0 rounded-full bg-accent/5"
                transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
              />
            )}
            <span className="relative">{cat}</span>
          </button>
        );
      })}
    </div>
  );
}
