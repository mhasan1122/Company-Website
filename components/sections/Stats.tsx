"use client";

import { motion } from "framer-motion";
import AnimatedCounter from "@/components/ui/AnimatedCounter";

const stats = [
  { value: 50, suffix: "+", label: "Projects Delivered" },
  { value: 20, suffix: "+", label: "Happy Clients" },
  { value: 5, suffix: "+", label: "Countries Served" },
  { value: 4, suffix: "+", label: "Years of Innovation" },
  { value: 100, suffix: "%", label: "Client Satisfaction" },
];

export default function Stats() {
  return (
    <section className="py-8 border-y border-gray-200 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 md:gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="flex flex-col items-center text-center py-4 group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div className="flex items-baseline gap-0.5 mb-1">
                <span className="font-heading font-bold text-3xl md:text-4xl text-gray-900">
                  <AnimatedCounter to={stat.value} suffix={stat.suffix} />
                </span>
              </div>
              <span className="text-muted text-xs md:text-sm font-body">{stat.label}</span>
              <div className="mt-2 w-8 h-0.5 bg-gradient-to-r from-accent to-violet rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
