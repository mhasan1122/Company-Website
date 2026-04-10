"use client";

import { motion } from "framer-motion";

interface SectionHeadingProps {
  overline?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export default function SectionHeading({
  overline,
  title,
  description,
  align = "center",
  className = "",
}: SectionHeadingProps) {
  return (
    <motion.div
      className={`${align === "center" ? "text-center" : "text-left"} ${className}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      {overline && (
        <span className="inline-block text-accent text-xs font-heading font-semibold tracking-[0.2em] uppercase mb-3 px-3 py-1 rounded-full border border-accent/20 bg-accent/5">
          {overline}
        </span>
      )}
      <h2
        className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-gray-900 leading-tight"
        style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)" }}
      >
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-muted text-base md:text-lg max-w-2xl leading-relaxed font-body mx-auto">
          {description}
        </p>
      )}
    </motion.div>
  );
}
