"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FaLinkedin } from "react-icons/fa";
import SectionHeading from "@/components/ui/SectionHeading";
import { leadership } from "@/lib/data/team";

export default function TeamPreview() {
  const preview = leadership.slice(0, 4);

  return (
    <section className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-16">
          <SectionHeading
            overline="The Team"
            title="Meet the Minds Behind the Magic"
            align="left"
          />
          <Link
            href="/team"
            className="inline-flex items-center gap-2 text-accent text-sm font-body font-medium hover:gap-3 transition-all duration-200 shrink-0"
          >
            Meet the Full Team <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {preview.map((leader, i) => (
            <motion.div
              key={leader.name}
              className="group p-6 rounded-2xl border border-gray-200 bg-white hover:border-accent/30 transition-all duration-300 shadow-sm"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -4, boxShadow: "0 8px 32px rgba(200,16,46,0.10)" }}
            >
              {/* Avatar */}
              <div className="relative mb-4">
                <div
                  className={`w-16 h-16 rounded-full bg-gradient-to-br ${leader.gradient} flex items-center justify-center text-white font-heading font-bold text-xl group-hover:ring-2 group-hover:ring-accent/40 transition-all duration-300`}
                >
                  {leader.initials}
                </div>
              </div>

              <h3 className="font-heading font-semibold text-gray-900 text-base mb-0.5">
                {leader.name}
              </h3>
              <p className="text-muted text-xs font-body mb-4">{leader.title}</p>

              <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                <a
                  href={leader.linkedin}
                  className="inline-flex items-center gap-1.5 text-accent text-xs font-body hover:underline"
                  aria-label={`${leader.name} on LinkedIn`}
                >
                  <FaLinkedin size={14} />
                  LinkedIn
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
