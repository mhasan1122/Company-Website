"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const layers = [
  { label: "Frontend", desc: "React / Next.js", color: "text-cyan-400 border-cyan-700 bg-cyan-900/30" },
  { label: "API Layer", desc: "REST / GraphQL", color: "text-violet-400 border-violet-700 bg-violet-900/30" },
  { label: "Backend", desc: "Node.js / Python", color: "text-emerald-400 border-emerald-700 bg-emerald-900/30" },
  { label: "Database", desc: "PostgreSQL / Redis", color: "text-orange-400 border-orange-700 bg-orange-900/30" },
  { label: "Cloud", desc: "AWS / Azure", color: "text-sky-400 border-sky-700 bg-sky-900/30" },
];

export default function ArchDiagram() {
  return (
    <div className="p-6 rounded-none border border-white/5 bg-surface/60 shadow-square">
      <h4 className="text-white/40 text-xs font-heading font-semibold uppercase tracking-widest mb-6">
        Tech Architecture
      </h4>
      <div className="flex flex-col sm:flex-row items-center gap-2 overflow-x-auto pb-2">
        {layers.map((layer, i) => (
          <div key={layer.label} className="flex items-center gap-2 shrink-0">
            <motion.div
              className={`px-4 py-3 rounded-none border ${layer.color} text-center min-w-[100px]`}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <div className="font-heading font-semibold text-sm">{layer.label}</div>
              <div className="text-white/40 text-[10px] font-body mt-0.5">{layer.desc}</div>
            </motion.div>
            {i < layers.length - 1 && (
              <ArrowRight size={16} className="text-white/20 shrink-0 hidden sm:block" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
