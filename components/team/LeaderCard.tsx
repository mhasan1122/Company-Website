"use client";

import { motion } from "framer-motion";
import { FaLinkedin, FaGithub } from "react-icons/fa";
import type { Leader } from "@/lib/data/team";

interface LeaderCardProps {
  leader: Leader;
  index: number;
}

export default function LeaderCard({ leader, index }: LeaderCardProps) {
  return (
    <motion.div
      className="group relative p-6 md:p-8 rounded-none border border-white/5 bg-surface/60 hover:border-accent/20 shadow-square hover:shadow-square-accent transition-all duration-300"
      style={{ boxShadow: "0 0 0 rgba(0,212,255,0)" }}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -4, boxShadow: "0 0 40px rgba(0,212,255,0.08)" }}
    >
      <div className="flex flex-col md:flex-row items-start gap-6">
        {/* Avatar */}
        <div className="shrink-0">
          <div
            className={`w-28 h-28 rounded-none bg-gradient-to-br ${leader.gradient} flex items-center justify-center text-white font-heading font-bold text-3xl group-hover:ring-4 group-hover:ring-accent/30 group-hover:ring-offset-2 group-hover:ring-offset-surface transition-all duration-300`}
          >
            {leader.initials}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-3">
            <div>
              <h3 className="font-heading font-bold text-white text-xl md:text-2xl mb-1">
                {leader.name}
              </h3>
              <p className="text-accent text-sm font-body font-medium">{leader.title}</p>
            </div>
            <div className="flex items-center gap-2">
              <a
                href={leader.linkedin}
                className="w-9 h-9 rounded-none bg-white/5 border border-white/10 flex items-center justify-center text-muted hover:text-accent hover:border-accent/30 transition-all duration-200"
                aria-label={`${leader.name} on LinkedIn`}
              >
                <FaLinkedin size={16} />
              </a>
              <a
                href={leader.github}
                className="w-9 h-9 rounded-none bg-white/5 border border-white/10 flex items-center justify-center text-muted hover:text-white hover:border-white/30 transition-all duration-200"
                aria-label={`${leader.name} on GitHub`}
              >
                <FaGithub size={16} />
              </a>
            </div>
          </div>

          <p className="text-white/60 text-sm font-body leading-relaxed mb-4">{leader.bio}</p>

          <div className="flex flex-wrap gap-2">
            {leader.skills.map((skill) => (
              <span
                key={skill}
                className="px-3 py-1 rounded-none bg-accent/5 border border-accent/15 text-accent text-xs font-body"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
