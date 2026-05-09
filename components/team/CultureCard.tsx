"use client";

import { motion } from "framer-motion";

interface CultureCardProps {
  icon: string;
  title: string;
  description: string;
  index: number;
}

export default function CultureCard({ icon, title, description, index }: CultureCardProps) {
  return (
    <motion.div
      className="group p-6 rounded-none border border-white/5 bg-surface/60 hover:border-accent/20 shadow-square hover:shadow-square-accent transition-all duration-300 text-center"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -4 }}
    >
      <div className="text-4xl mb-4">{icon}</div>
      <h3 className="font-heading font-semibold text-white text-base mb-2 group-hover:text-accent transition-colors duration-200">
        {title}
      </h3>
      <p className="text-muted text-sm font-body leading-relaxed">{description}</p>
    </motion.div>
  );
}
