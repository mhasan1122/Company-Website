"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const layers = [
  { label: "Frontend", desc: "React / Next.js", color: "border-slate-200 bg-slate-50 text-text" },
  { label: "API Layer", desc: "REST / GraphQL", color: "border-slate-200 bg-slate-50 text-text" },
  { label: "Backend", desc: "Node.js / Python", color: "border-slate-200 bg-slate-50 text-text" },
  { label: "Database", desc: "PostgreSQL / Redis", color: "border-slate-200 bg-slate-50 text-text" },
  { label: "Cloud", desc: "AWS / Azure", color: "border-slate-200 bg-slate-50 text-text" },
];

export default function ArchDiagram() {
  return (
    <div className="p-6 rounded-2xl border border-slate-200 bg-surface">
      <h4 className="text-muted text-xs font-heading font-semibold uppercase tracking-widest mb-6">
        Tech Architecture
      </h4>
      <div className="flex flex-col sm:flex-row items-center gap-2 overflow-x-auto pb-2">
        {layers.map((layer, i) => (
          <div key={layer.label} className="flex items-center gap-2 shrink-0">
            <motion.div
              className={`px-4 py-3 rounded-xl border ${layer.color} text-center min-w-[100px]`}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <div className="font-heading font-semibold text-sm">{layer.label}</div>
              <div className="text-muted text-[10px] font-body mt-0.5">{layer.desc}</div>
            </motion.div>
            {i < layers.length - 1 && (
              <ArrowRight size={16} className="text-slate-300 shrink-0 hidden sm:block" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
