"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Terminal } from "lucide-react";
import GlowButton from "@/components/ui/GlowButton";

const codeLines = [
  { text: "// Searching for page...", color: "text-muted" },
  { text: "const page = await fetch(url);", color: "text-red-400" },
  { text: "// ERROR: 404 Not Found", color: "text-red-400" },
  { text: "if (page === null) {", color: "text-white/60" },
  { text: '  throw new Error("Lost in Code");', color: "text-red-400" },
  { text: "}", color: "text-white/60" },
  { text: "// Tip: Use the navbar above", color: "text-emerald-400" },
];

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center pt-16 px-6 bg-white">
      <div className="max-w-2xl w-full text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* 404 number */}
          <div className="relative mb-8">
            <div
              className="font-heading font-bold text-center select-none pointer-events-none"
              style={{
                fontSize: "clamp(6rem, 20vw, 12rem)",
                color: "transparent",
                WebkitTextStroke: "2px rgba(200, 16, 46, 0.15)",
                lineHeight: 1,
              }}
            >
              404
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <Terminal size={40} className="text-accent mx-auto mb-2" />
                <p className="text-accent text-sm font-heading font-semibold">Lost in Code</p>
              </div>
            </div>
          </div>

          {/* Code block */}
          <div className="p-6 rounded-2xl border border-gray-200 bg-gray-900 text-left mb-8 font-mono text-sm shadow-md">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
              <span className="ml-2 text-white/30 text-xs font-body">error.log</span>
            </div>
            {codeLines.map((line, i) => (
              <motion.div
                key={i}
                className={`${line.color} leading-relaxed`}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + i * 0.08 }}
              >
                {line.text}
              </motion.div>
            ))}
            <motion.div
              className="w-2 h-4 bg-accent inline-block mt-1"
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 0.8, repeat: Infinity }}
            />
          </div>

          <h1 className="font-heading font-bold text-gray-900 text-2xl mb-3">
            This page doesn&apos;t exist
          </h1>
          <p className="text-muted text-base font-body mb-8 max-w-md mx-auto">
            The page you&apos;re looking for has been moved, deleted, or never existed. Let&apos;s get you back on track.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <GlowButton href="/" variant="primary">
              <ArrowLeft size={16} />
              Back to Home
            </GlowButton>
            <GlowButton href="/contact" variant="ghost">
              Contact Us
            </GlowButton>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
