"use client";

import { motion } from "framer-motion";
import {
  Monitor, Smartphone, Globe, Brain, Cloud, Briefcase, ArrowRight,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { services } from "@/lib/data/services";
import Link from "next/link";

const iconMap: Record<string, React.ElementType> = {
  Monitor,
  Smartphone,
  Globe,
  Brain,
  Cloud,
  Briefcase,
};

export default function Services() {
  return (
    <section className="py-24 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_100%,rgba(123,47,255,0.05),transparent)]" />
      <div className="max-w-7xl mx-auto px-6 relative">
        <SectionHeading
          overline="What We Build"
          title="End-to-End Software Solutions"
          description="From concept to deployment, we deliver technology that drives real business outcomes."
          className="mb-16"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => {
            const Icon = iconMap[service.icon] ?? Monitor;
            return (
              <motion.div
                key={service.id}
                className={`group relative p-6 rounded-none bg-gradient-to-br ${service.color} border border-white/5 hover:border-accent/20 shadow-square hover:shadow-square-accent transition-all duration-300 cursor-pointer`}
                style={{ boxShadow: "0 0 0 rgba(0,212,255,0)" }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{
                  y: -6,
                  boxShadow: "0 0 30px rgba(0, 212, 255, 0.15)",
                }}
              >
                {/* Glow on hover */}
                <div className="absolute inset-0 rounded-none bg-gradient-to-br from-accent/0 to-accent/0 group-hover:from-accent/3 group-hover:to-transparent transition-all duration-500" />

                <div className="relative">
                  <div className="w-12 h-12 rounded-none bg-white/5 border border-white/10 flex items-center justify-center mb-4 group-hover:border-accent/30 group-hover:bg-accent/10 transition-all duration-300">
                    <Icon size={22} className="text-accent" />
                  </div>

                  <h3 className="font-heading font-semibold text-white text-lg mb-2 group-hover:text-accent transition-colors duration-200">
                    {service.title}
                  </h3>

                  <p className="text-muted text-sm font-body leading-relaxed mb-4">
                    {service.shortDesc}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {service.technologies.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded-none bg-white/5 border border-white/10 text-white/50 text-[10px] font-body"
                      >
                        {tech}
                      </span>
                    ))}
                    {service.technologies.length > 3 && (
                      <span className="px-2 py-0.5 rounded-none bg-white/5 border border-white/10 text-white/30 text-[10px] font-body">
                        +{service.technologies.length - 3} more
                      </span>
                    )}
                  </div>

                  <Link
                    href={`/services#${service.id}`}
                    className="inline-flex items-center gap-1.5 text-accent text-sm font-body font-medium opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300"
                  >
                    Learn More
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
