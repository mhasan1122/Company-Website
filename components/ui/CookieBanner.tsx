"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Cookie, X } from "lucide-react";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const accepted = localStorage.getItem("cookie-consent");
    if (!accepted) {
      const timer = setTimeout(() => setVisible(true), 3000);
      return () => clearTimeout(timer);
    }
  }, []);

  const accept = () => {
    localStorage.setItem("cookie-consent", "accepted");
    setVisible(false);
  };

  const dismiss = () => {
    localStorage.setItem("cookie-consent", "dismissed");
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed bottom-24 left-4 right-4 sm:left-auto sm:right-6 sm:max-w-sm z-40"
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
        >
          <div className="bg-surface border border-white/10 rounded-none p-4 shadow-square-lg">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-none bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0">
                <Cookie size={18} className="text-accent" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-white text-sm font-heading font-semibold mb-1">
                  We use cookies
                </p>
                <p className="text-muted text-xs font-body leading-relaxed">
                  We use cookies to enhance your browsing experience and analyze our traffic. By accepting, you consent to our use of cookies.
                </p>
              </div>
              <button
                onClick={dismiss}
                className="text-muted hover:text-white transition-colors shrink-0"
                aria-label="Dismiss"
              >
                <X size={16} />
              </button>
            </div>
            <div className="flex items-center gap-2 mt-3">
              <button
                onClick={accept}
                className="flex-1 py-2 rounded-none bg-accent text-primary text-xs font-heading font-semibold hover:bg-accent/90 transition-colors"
              >
                Accept All
              </button>
              <button
                onClick={dismiss}
                className="flex-1 py-2 rounded-none border border-white/10 text-white/60 text-xs font-heading hover:text-white hover:border-white/20 transition-colors"
              >
                Decline
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
