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
      className="group relative p-6 md:p-8 rounded-2xl border border-gray-200 bg-white hover:border-accent/30 transition-all duration-300 shadow-sm"
      style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.06), 0 4px 16px rgba(0,0,0,0.04)" }}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -4, boxShadow: "0 8px 32px rgba(200,16,46,0.10)" }}
    >
      <div className="flex flex-col md:flex-row items-start gap-6">
        {/* Avatar */}
        <div className="shrink-0">
          <div
            className={`w-28 h-28 rounded-full bg-gradient-to-br ${leader.gradient} flex items-center justify-center text-white font-heading font-bold text-3xl group-hover:ring-4 group-hover:ring-accent/20 group-hover:ring-offset-2 group-hover:ring-offset-white transition-all duration-300`}
          >
            {leader.initials}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-3">
            <div>
              <h3 className="font-heading font-bold text-gray-900 text-xl md:text-2xl mb-1">
                {leader.name}
              </h3>
              <p className="text-accent text-sm font-body font-medium">{leader.title}</p>
            </div>
            <div className="flex items-center gap-2">
              <a
                href={leader.linkedin}
                className="w-9 h-9 rounded-lg bg-gray-100 border border-gray-200 flex items-center justify-center text-muted hover:text-accent hover:border-accent/30 hover:bg-accent/5 transition-all duration-200"
                aria-label={`${leader.name} on LinkedIn`}
              >
                <FaLinkedin size={16} />
              </a>
              <a
                href={leader.github}
                className="w-9 h-9 rounded-lg bg-gray-100 border border-gray-200 flex items-center justify-center text-muted hover:text-gray-900 hover:border-gray-300 transition-all duration-200"
                aria-label={`${leader.name} on GitHub`}
              >
                <FaGithub size={16} />
              </a>
            </div>
          </div>

          <p className="text-gray-600 text-sm font-body leading-relaxed mb-4">{leader.bio}</p>

          <div className="flex flex-wrap gap-2">
            {leader.skills.map((skill) => (
              <span
                key={skill}
                className="px-3 py-1 rounded-full bg-accent/8 border border-accent/15 text-accent text-xs font-body"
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
