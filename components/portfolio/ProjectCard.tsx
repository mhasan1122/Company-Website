"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/data/projects";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="group relative rounded-none overflow-hidden border border-white/5 hover:border-white/10 bg-surface/60 shadow-square hover:shadow-square-accent transition-all duration-300"
      whileHover={{ y: -6, boxShadow: "0 0 30px rgba(0,212,255,0.1)" }}
    >
      {/* Thumbnail */}
      <div className={`relative h-52 bg-gradient-to-br ${project.gradient} overflow-hidden`}>
        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
            backgroundSize: "25px 25px",
          }}
        />
        {/* Decorative circles */}
        <div className="absolute -right-8 -top-8 w-32 h-32 rounded-none bg-white/5" />
        <div className="absolute -left-4 -bottom-4 w-20 h-20 rounded-none bg-white/5" />

        {/* Category badge */}
        <div className="absolute top-3 left-3">
          <span className="px-2.5 py-1 rounded-none bg-black/40 backdrop-blur-sm border border-white/20 text-white/80 text-[10px] font-body font-medium">
            {project.category}
          </span>
        </div>

        {/* Year */}
        <div className="absolute top-3 right-3">
          <span className="text-white/40 text-[10px] font-body">{project.year}</span>
        </div>

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
          <Link
            href={project.link}
            className="flex items-center gap-2 text-white font-heading font-semibold text-sm border border-white/30 px-5 py-2.5 rounded-none hover:bg-white/10 hover:border-white/50 transition-all duration-200"
          >
            View Case Study <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="font-heading font-semibold text-white text-base mb-2 group-hover:text-accent transition-colors duration-200 line-clamp-1">
          {project.title}
        </h3>
        <p className="text-muted text-xs font-body leading-relaxed mb-3 line-clamp-2">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-1.5">
          {project.tags.slice(0, 4).map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 rounded-none bg-white/5 border border-white/8 text-white/40 text-[10px] font-body"
            >
              {tag}
            </span>
          ))}
          {project.tags.length > 4 && (
            <span className="px-2 py-0.5 rounded-none bg-white/5 border border-white/8 text-white/30 text-[10px] font-body">
              +{project.tags.length - 4}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}
