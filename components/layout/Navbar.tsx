"use client";

import { useState, useEffect, useLayoutEffect, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import GlowButton from "@/components/ui/GlowButton";

/** Plain filename avoids edge cases with hashed names + next/image. */
const BRAND_LOGO_SRC = "/kawaii-logo.png";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "About", href: "/about" },
  { label: "Team", href: "/team" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  const syncScroll = useCallback(() => {
    setScrolled(window.scrollY > 20);
  }, []);

  // Before paint: match real scroll (e.g. refresh mid-page) so the bar isn’t stuck transparent.
  useLayoutEffect(() => {
    syncScroll();
  }, [pathname, syncScroll]);

  useEffect(() => {
    window.addEventListener("scroll", syncScroll, { passive: true });
    return () => window.removeEventListener("scroll", syncScroll);
  }, [syncScroll]);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      {/* Plain header (no motion transform) keeps fixed stacking predictable; avoids layoutId bleed with page motion.div trees. */}
      <header
        className={`fixed top-0 left-0 right-0 z-[100] border-b backdrop-blur-md transition-all duration-300 ${
          scrolled
            ? "border-gray-200/80 bg-white/95 shadow-sm"
            : "border-transparent bg-white/85"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-[4.75rem] sm:h-20 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link
            href="/"
            className="flex shrink-0 items-center py-1 transition-opacity hover:opacity-90"
            aria-label="Kawaii Engineering & Constructions Ltd. — Home"
          >
            <img
              src={BRAND_LOGO_SRC}
              alt="Kawaii Engineering & Constructions Ltd."
              width={360}
              height={120}
              className="block h-12 w-auto sm:h-14 md:h-[4.25rem] max-w-[260px] sm:max-w-[340px] md:max-w-[420px] object-contain object-left"
              decoding="async"
              fetchPriority="high"
            />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
            {navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative px-4 py-2 text-sm font-body font-medium rounded-full transition-colors duration-200 ${
                    isActive
                      ? "text-accent"
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  {isActive && (
                    <span
                      className="absolute inset-0 rounded-full bg-accent/8 border border-accent/20 transition-opacity duration-200"
                      aria-hidden
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* CTA */}
          <div className="hidden lg:block">
            <GlowButton href="/contact" variant="primary" size="sm">
              Get a Free Quote
            </GlowButton>
          </div>

          {/* Mobile menu button */}
          <button
            className="lg:hidden p-2 text-gray-600 hover:text-gray-900 transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              className="fixed inset-0 z-[110] bg-gray-900/40 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              className="fixed top-0 right-0 bottom-0 z-[120] w-72 bg-white border-l border-gray-200 flex flex-col p-6 shadow-xl"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
            >
              <div className="flex items-center justify-between gap-3 mb-8">
                <Link href="/" className="shrink-0" onClick={() => setMobileOpen(false)}>
                  <img
                    src={BRAND_LOGO_SRC}
                    alt="Kawaii Engineering & Constructions Ltd."
                    width={320}
                    height={100}
                    className="block h-10 w-auto max-w-[200px] object-contain object-left"
                    decoding="async"
                  />
                </Link>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="p-1 text-gray-500 hover:text-gray-900"
                  aria-label="Close menu"
                >
                  <X size={20} />
                </button>
              </div>

              <nav className="flex flex-col gap-1 flex-1" aria-label="Mobile navigation">
                {navLinks.map((link) => {
                  const isActive =
                    link.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(link.href);
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={`px-4 py-3 rounded-xl text-sm font-body font-medium transition-colors duration-200 ${
                        isActive
                          ? "bg-accent/8 text-accent border border-accent/20"
                          : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                      }`}
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </nav>

              <div className="mt-auto pt-6 border-t border-gray-200">
                <GlowButton href="/contact" variant="primary" className="w-full justify-center">
                  Get a Free Quote
                </GlowButton>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
