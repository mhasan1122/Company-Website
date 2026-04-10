"use client";

import { useState, useEffect, useLayoutEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const SESSION_KEY = "kawaii-intro-seen";

export default function LoadingScreen() {
  const [visible, setVisible] = useState(true);

  // Before paint: skip splash if this tab already completed it this session (no flash on refresh).
  useLayoutEffect(() => {
    try {
      if (sessionStorage.getItem(SESSION_KEY) === "1") {
        setVisible(false);
      }
    } catch {
      /* private mode / storage blocked — show splash once */
    }
  }, []);

  useEffect(() => {
    if (!visible) return;
    const timer = setTimeout(() => {
      try {
        sessionStorage.setItem(SESSION_KEY, "1");
      } catch {
        /* ignore */
      }
      setVisible(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[200] flex items-center justify-center bg-white"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
        >
          <motion.div
            className="flex flex-col items-center gap-4"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            <div className="relative w-16 h-16">
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-accent to-violet rounded-2xl"
                animate={{ rotate: [0, 90, 180, 270, 360] }}
                transition={{ duration: 1.2, ease: "easeInOut" }}
              />
              <div className="absolute inset-1 bg-white rounded-xl flex items-center justify-center">
                <span className="text-accent font-heading font-bold text-2xl">K</span>
              </div>
            </div>
            <motion.div
              className="flex items-center gap-1"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <span className="text-gray-900 font-heading font-semibold text-lg">Kawaii</span>
              <span className="text-accent font-heading font-semibold text-lg">.</span>
            </motion.div>
            <div className="flex gap-1 mt-2">
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  className="w-1.5 h-1.5 rounded-full bg-accent"
                  animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.2, 0.8] }}
                  transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.15 }}
                />
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
