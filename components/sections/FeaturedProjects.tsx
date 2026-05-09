"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { getFeaturedProjects } from "@/lib/data/projects";

const featured = getFeaturedProjects();

export default function FeaturedProjects() {
  return (
    <section className="py-24 md:py-32 bg-surface/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-16">
          <SectionHeading
            overline="Our Work Speaks"
            title="Featured Projects"
            align="left"
          />
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 text-accent text-sm font-body font-medium hover:gap-3 transition-all duration-200 shrink-0"
          >
            View All Projects <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featured.map((project, i) => (
            <motion.div
              key={project.id}
              className="group relative rounded-none overflow-hidden border border-white/5 hover:border-white/10 shadow-square hover:shadow-square-accent transition-all duration-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              whileHover={{ y: -6 }}
            >
              {/* Gradient background */}
              <div className={`relative h-56 bg-gradient-to-br ${project.gradient} overflow-hidden`}>
                {/* Grid pattern overlay */}
                <div
                  className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage:
                      "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
                    backgroundSize: "30px 30px",
                  }}
                />
                {/* Category badge */}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-none bg-black/40 backdrop-blur-sm border border-white/20 text-white/80 text-xs font-body font-medium">
                    {project.category}
                  </span>
                </div>
                {/* Year */}
                <div className="absolute top-4 right-4">
                  <span className="text-white/40 text-xs font-body">{project.year}</span>
                </div>
                {/* Hover overlay */}
                <motion.div
                  className="absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                >
                  <Link
                    href={project.link}
                    className="flex items-center gap-2 text-white font-heading font-semibold text-sm border border-white/30 px-4 py-2 rounded-none hover:bg-white/10 transition-colors"
                  >
                    View Case Study <ArrowUpRight size={14} />
                  </Link>
                </motion.div>
              </div>

              {/* Content */}
              <div className="p-6 bg-surface/60 backdrop-blur-sm">
                <h3 className="font-heading font-semibold text-white text-lg mb-2 group-hover:text-accent transition-colors duration-200">
                  {project.title}
                </h3>
                <p className="text-muted text-sm font-body leading-relaxed mb-4 line-clamp-2">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded-none bg-white/5 border border-white/10 text-white/50 text-[10px] font-body"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
