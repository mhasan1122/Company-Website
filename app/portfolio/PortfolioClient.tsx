"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import ProjectCard from "@/components/portfolio/ProjectCard";
import ProjectFilter from "@/components/portfolio/ProjectFilter";
import { projects, getProjectsByCategory } from "@/lib/data/projects";

export default function PortfolioClient() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = getProjectsByCategory(activeCategory);

  return (
    <div>
      {/* Sticky filter bar */}
      <div className="sticky top-16 z-40 bg-white/95 backdrop-blur-md border-b border-gray-200 py-4">
        <div className="max-w-7xl mx-auto px-6">
          <ProjectFilter active={activeCategory} onChange={setActiveCategory} />
        </div>
      </div>

      {/* Project grid */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <motion.p
          className="text-muted text-sm font-body mb-8"
          key={activeCategory}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          Showing <span className="text-gray-900">{filtered.length}</span> projects
          {activeCategory !== "All" && (
            <> in <span className="text-accent">{activeCategory}</span></>
          )}
        </motion.p>

        <AnimatePresence mode="popLayout">
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filtered.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </motion.div>
        </AnimatePresence>

        {filtered.length === 0 && (
          <motion.div
            className="text-center py-24"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <p className="text-muted font-body">No projects found in this category.</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
