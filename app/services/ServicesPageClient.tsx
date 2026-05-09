"use client";

import { motion } from "framer-motion";
import { Monitor, Smartphone, Globe, Brain, Cloud, Briefcase } from "lucide-react";
import { services } from "@/lib/data/services";

const iconMap: Record<string, React.ElementType> = {
  Monitor, Smartphone, Globe, Brain, Cloud, Briefcase,
};

export default function ServicesPageClient() {
  return (
    <section className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6 space-y-8">
        {services.map((service, i) => {
          const Icon = iconMap[service.icon] ?? Monitor;
          const isEven = i % 2 === 0;
          return (
            <motion.div
              key={service.id}
              id={service.id}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-8 items-center p-8 rounded-none border border-white/5 bg-surface/40 hover:border-accent/10 shadow-square hover:shadow-square-accent transition-all duration-300`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              {/* Content */}
              <div className={isEven ? "order-1" : "order-1 lg:order-2"}>
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-12 h-12 rounded-none bg-gradient-to-br ${service.color} border border-white/10 flex items-center justify-center`}>
                    <Icon size={22} className="text-accent" />
                  </div>
                  <span className="text-accent text-xs font-heading font-semibold tracking-widest uppercase">
                    Service {String(i + 1).padStart(2, "0")}
                  </span>
                </div>

                <h2 className="font-heading font-bold text-white text-2xl md:text-3xl mb-4">
                  {service.title}
                </h2>
                <p className="text-muted font-body leading-relaxed mb-6">
                  {service.fullDesc}
                </p>

                <div className="flex flex-wrap gap-2">
                  {service.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-none bg-accent/10 border border-accent/20 text-accent text-xs font-body font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Use cases */}
              <div className={isEven ? "order-2" : "order-2 lg:order-1"}>
                <div className="p-6 rounded-none border border-white/5 bg-white/2 shadow-square">
                  <h4 className="font-heading font-semibold text-white text-sm mb-4 uppercase tracking-widest text-white/40">
                    Common Use Cases
                  </h4>
                  <ul className="space-y-3">
                    {service.useCases.map((useCase) => (
                      <li key={useCase} className="flex items-start gap-3">
                        <div className="w-1.5 h-1.5 rounded-none bg-accent mt-2 shrink-0" />
                        <span className="text-white/70 text-sm font-body">{useCase}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
