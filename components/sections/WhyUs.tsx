"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";

const points = [
  {
    title: "Global delivery standards with local expertise",
    desc: "We combine international best practices with deep knowledge of local and regional markets to deliver solutions that work globally.",
  },
  {
    title: "Agile & transparent development process",
    desc: "Regular sprints, daily standups, and weekly demos keep you fully informed at every stage. No surprises — ever.",
  },
  {
    title: "Dedicated teams, on-time delivery",
    desc: "Each project gets a dedicated pod of engineers, designers, and a PM. We have a strong track record of delivering on schedule.",
  },
  {
    title: "Long-term support & maintenance",
    desc: "Our relationship doesn't end at launch. We offer ongoing support, monitoring, and enhancements to keep your product thriving.",
  },
];

export default function WhyUs() {
  return (
    <section className="py-24 md:py-32 relative overflow-hidden bg-gray-50">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_60%_at_0%_50%,rgba(200,16,46,0.04),transparent)]" />
      <div className="max-w-7xl mx-auto px-6 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: content */}
          <div>
            <SectionHeading
              overline="Why Choose Us"
              title="Built for Quality, Designed for Scale"
              align="left"
              className="mb-10"
            />

            <div className="space-y-6">
              {points.map((point, i) => (
                <motion.div
                  key={point.title}
                  className="flex items-start gap-4"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                >
                  <div className="w-6 h-6 shrink-0 mt-0.5">
                    <CheckCircle2 size={22} className="text-accent" />
                  </div>
                  <div>
                    <p className="font-heading font-semibold text-gray-900 text-base mb-1">
                      {point.title}
                    </p>
                    <p className="text-muted text-sm font-body leading-relaxed">
                      {point.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: Abstract code visualization */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="relative rounded-2xl border border-gray-200 bg-gray-900 overflow-hidden p-6 shadow-xl">
              {/* Terminal header */}
              <div className="flex items-center gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
                <span className="ml-2 text-white/30 text-xs font-body">kawaii-build-pipeline.yml</span>
              </div>

              {/* Code lines */}
              <div className="space-y-1.5 font-mono text-xs">
                {[
                  { line: "name: Deploy to Production", color: "text-red-400" },
                  { line: "on: [push, merge_request]", color: "text-gray-400" },
                  { line: "", color: "" },
                  { line: "jobs:", color: "text-accent" },
                  { line: "  build:", color: "text-yellow-400" },
                  { line: "    runs-on: ubuntu-latest", color: "text-gray-400" },
                  { line: "    steps:", color: "text-gray-400" },
                  { line: "      - uses: actions/checkout@v4", color: "text-green-400" },
                  { line: "      - name: Install dependencies", color: "text-gray-400" },
                  { line: "        run: npm ci", color: "text-accent" },
                  { line: "      - name: Run tests", color: "text-gray-400" },
                  { line: "        run: npm run test -- --coverage", color: "text-accent" },
                  { line: "      - name: Build", color: "text-gray-400" },
                  { line: "        run: npm run build", color: "text-accent" },
                  { line: "      - name: Deploy ✓", color: "text-green-400" },
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    className={`${item.color || "text-transparent"}`}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.8 + i * 0.05 }}
                  >
                    {item.line || "\u00A0"}
                  </motion.div>
                ))}
              </div>

              {/* Status bar */}
              <motion.div
                className="mt-6 flex items-center gap-2 px-3 py-2 rounded-lg bg-green-500/10 border border-green-500/20"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 1.8 }}
              >
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-green-400 text-xs font-body">Pipeline passed · Deployed to production</span>
              </motion.div>

              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-tr from-accent/5 to-transparent pointer-events-none rounded-2xl" />
            </div>

            {/* Floating stats */}
            <motion.div
              className="absolute -bottom-4 -right-4 px-4 py-3 rounded-xl bg-white border border-gray-200 shadow-lg"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 1.2 }}
              animate={{ y: [0, -4, 0] }}
            >
              <div className="text-xl font-heading font-bold text-gray-900">99.9%</div>
              <div className="text-xs text-muted font-body">Uptime SLA</div>
            </motion.div>

            <motion.div
              className="absolute -top-4 -left-4 px-4 py-3 rounded-xl bg-white border border-gray-200 shadow-lg"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 1.4 }}
              animate={{ y: [0, 4, 0] }}
            >
              <div className="text-xl font-heading font-bold text-accent">4.9★</div>
              <div className="text-xs text-muted font-body">Client Rating</div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
