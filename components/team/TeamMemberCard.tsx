"use client";

import { motion } from "framer-motion";
import { FaLinkedin } from "react-icons/fa";
import DepartmentBadge from "./DepartmentBadge";
import type { TeamMember } from "@/lib/data/team";

const avatarGradients = [
  "from-cyan-600 to-blue-700",
  "from-violet-600 to-purple-700",
  "from-emerald-600 to-teal-700",
  "from-orange-600 to-amber-700",
  "from-pink-600 to-rose-700",
  "from-sky-600 to-indigo-700",
];

interface TeamMemberCardProps {
  member: TeamMember;
  index: number;
}

export default function TeamMemberCard({ member, index }: TeamMemberCardProps) {
  const gradient = avatarGradients[index % avatarGradients.length];

  return (
    <motion.div
      className="group relative p-5 rounded-none border border-white/5 bg-surface/60 hover:border-white/10 hover:bg-surface/80 shadow-square hover:shadow-square-accent transition-all duration-300"
      style={{ boxShadow: "0 0 0 rgba(0,212,255,0)" }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: (index % 8) * 0.05 }}
      whileHover={{ y: -4, boxShadow: "0 0 20px rgba(0,212,255,0.08)" }}
    >
      {/* LinkedIn hover button */}
      <a
        href="#"
        className="absolute top-4 right-4 w-8 h-8 rounded-none bg-white/5 border border-white/10 flex items-center justify-center text-muted hover:text-accent hover:border-accent/30 opacity-0 group-hover:opacity-100 transition-all duration-200"
        aria-label={`${member.name} on LinkedIn`}
      >
        <FaLinkedin size={14} />
      </a>

      <div
        className={`w-14 h-14 rounded-none bg-gradient-to-br ${gradient} flex items-center justify-center text-white font-heading font-bold text-base mb-3 group-hover:ring-2 group-hover:ring-accent/30 transition-all duration-300`}
      >
        {member.initials}
      </div>

      <h3 className="font-heading font-semibold text-white text-sm mb-0.5 pr-10">
        {member.name}
      </h3>
      <p className="text-muted text-xs font-body mb-3">{member.role}</p>

      <DepartmentBadge dept={member.dept} size="sm" />
    </motion.div>
  );
}
