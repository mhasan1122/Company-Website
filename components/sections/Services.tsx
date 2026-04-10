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
    <section className="py-24 md:py-32 relative overflow-hidden bg-white">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_100%,rgba(200,16,46,0.04),transparent)]" />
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
                className="group relative p-6 rounded-2xl bg-white border border-gray-200 shadow-[0_1px_3px_rgba(0,0,0,0.06),0_4px_16px_rgba(0,0,0,0.04)] transition-all duration-300 hover:-translate-y-1.5 hover:border-accent/30 hover:shadow-[0_8px_32px_rgba(200,16,46,0.12)] cursor-pointer"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                {/* Glow on hover */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-accent/0 to-accent/0 group-hover:from-accent/3 group-hover:to-transparent transition-all duration-500" />

                <div className="relative">
                  <div className="w-12 h-12 rounded-xl bg-accent/8 border border-accent/15 flex items-center justify-center mb-4 group-hover:border-accent/30 group-hover:bg-accent/12 transition-all duration-300">
                    <Icon size={22} className="text-accent" />
                  </div>

                  <h3 className="font-heading font-semibold text-gray-900 text-lg mb-2 group-hover:text-accent transition-colors duration-200">
                    {service.title}
                  </h3>

                  <p className="text-muted text-sm font-body leading-relaxed mb-4">
                    {service.shortDesc}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {service.technologies.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded-full bg-gray-100 border border-gray-200 text-gray-500 text-[10px] font-body"
                      >
                        {tech}
                      </span>
                    ))}
                    {service.technologies.length > 3 && (
                      <span className="px-2 py-0.5 rounded-full bg-gray-100 border border-gray-200 text-gray-400 text-[10px] font-body">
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
