"use client";

import { motion } from "framer-motion";
import { FaLinkedin } from "react-icons/fa";
import DepartmentBadge from "./DepartmentBadge";
import type { TeamMember } from "@/lib/data/team";

interface TeamMemberCardProps {
  member: TeamMember;
  index: number;
}

export default function TeamMemberCard({ member, index }: TeamMemberCardProps) {
  return (
    <motion.div
      className="group relative flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition-shadow duration-300 hover:border-accent/25 hover:shadow-md"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: (index % 8) * 0.05 }}
    >
      <div className="mb-3 flex shrink-0 items-center justify-between gap-2">
        <div
          className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-accent to-violet font-heading text-base font-bold text-white shadow-sm ring-1 ring-black/5"
          aria-hidden
        >
          {member.initials}
        </div>
        <a
          href="#"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-gray-200 bg-gray-50 text-muted transition-colors duration-200 hover:border-accent/30 hover:text-accent"
          aria-label={`${member.name} on LinkedIn`}
        >
          <FaLinkedin size={14} />
        </a>
      </div>

      <div className="flex min-h-[4.25rem] flex-1 flex-col gap-1">
        <h3 className="font-heading text-sm font-semibold leading-snug text-gray-900 line-clamp-2">
          {member.name}
        </h3>
        <p className="text-xs leading-snug text-muted line-clamp-2 font-body">{member.role}</p>
      </div>

      <div className="mt-auto shrink-0 border-t border-gray-100 pt-3">
        <DepartmentBadge dept={member.dept} size="sm" />
      </div>
    </motion.div>
  );
}
