"use client";

import { motion } from "framer-motion";
import { TrendingUp } from "lucide-react";

interface ImpactMetricsProps {
  impact: string[];
}

export default function ImpactMetrics({ impact }: ImpactMetricsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {impact.map((item, i) => (
        <motion.div
          key={i}
          className="p-6 rounded-none border border-accent/20 bg-accent/5 text-center shadow-square"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: i * 0.1 }}
        >
          <TrendingUp size={20} className="text-accent mx-auto mb-3" />
          <p className="text-white font-heading font-semibold text-sm leading-snug">{item}</p>
        </motion.div>
      ))}
    </div>
  );
}
