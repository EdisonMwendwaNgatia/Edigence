"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { COMPANY } from "@/data/company";
import { Button } from "@/components/ui/Button";
import { Menu, X, Code2, MessageSquare, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const NAV_LINKS = [
  { name: "Services", href: "/services" },
  { name: "Solutions", href: "/solutions" },
  { name: "Projects", href: "/projects" },
  { name: "About Us", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  /* ── Scroll condensation ─────────────────────────── */
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  /* ── Lock body scroll when mobile menu is open ───── */
  useEffect(() => {
  document.body.style.overflow = mobileMenuOpen ? "hidden" : "";

  return () => {
    document.body.style.overflow = "";
  };
}, [mobileMenuOpen]);

  /* ── Close menu on route change ─────────────────── */

  /* ── Close menu on Escape key ────────────────────── */
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === "Escape") setMobileMenuOpen(false);
  }, []);
  useEffect(() => {
    if (mobileMenuOpen) window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen, handleKeyDown]);

const toggleMenu = () => {
  setMobileMenuOpen((prev) => !prev);
};

  const closeMenu = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header
  className={`fixed top-0 left-0 right-0 z-100 pointer-events-auto transition-all duration-300 ${
          scrolled
            ? "bg-slate-950/95 backdrop-blur-md border-b border-slate-800/80 py-2.5 shadow-xl"
            : "bg-slate-950/80 backdrop-blur-md border-b border-slate-800/40 py-3.5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 group min-h-11"
            aria-label="Edigence Labs — Home"
            onClick={closeMenu}
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-linear-to-tr from-cyan-500 to-teal-400 p-0.5 shadow-lg shadow-cyan-500/20 group-hover:shadow-cyan-500/40 transition-shadow shrink-0">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center text-cyan-400">
                <Code2 className="w-4 h-4 sm:w-5 sm:h-5 group-hover:scale-110 transition-transform" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-base sm:text-lg font-extrabold tracking-tight text-white flex items-center gap-1 font-sans leading-tight">
                Edigence <span className="text-cyan-400">Labs</span>
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
              </span>
              <span className="text-[9px] sm:text-[10px] font-mono text-slate-400 -mt-0.5 tracking-widest uppercase">
                Build • Automate • Grow
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav
            className="hidden md:flex items-center gap-1 bg-slate-900/60 p-1.5 rounded-full border border-slate-800/80 backdrop-blur-md"
            aria-label="Main navigation"
          >
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all min-h-9 inline-flex items-center ${
                    isActive
                      ? "bg-cyan-500/15 text-cyan-300 font-semibold border border-cyan-500/30"
                      : "text-slate-300 hover:text-white hover:bg-slate-800/50"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Right Actions */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href={`https://wa.me/${COMPANY.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="tap-target p-2.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-emerald-500/50 text-emerald-400 hover:bg-emerald-950/30 transition-all"
              title="Chat on WhatsApp"
              aria-label="Chat on WhatsApp"
            >
              <MessageSquare className="w-4 h-4" />
            </a>
            <Button variant="cyan" size="sm" href="/contact">
              Start a Project →
            </Button>
          </div>

          {/* Mobile Actions: Direct WhatsApp Icon + Interactive Hamburger */}
          <div className="md:hidden flex items-center gap-2 relative z-110 pointer-events-auto">
            <a
              href={`https://wa.me/${COMPANY.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-11 h-11 rounded-xl bg-emerald-950/60 border border-emerald-500/40 text-emerald-400 flex items-center justify-center active:scale-95 transition-transform"
              aria-label="Chat on WhatsApp"
            >
              <MessageSquare className="w-5 h-5" />
            </a>

           <button
  type="button"
  onClick={toggleMenu}
  className="relative z-120 w-11 h-11 rounded-xl bg-slate-900 border border-slate-700 text-slate-100 flex items-center justify-center focus:outline-none active:scale-95 transition-transform cursor-pointer touch-manipulation pointer-events-auto"
  aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
  aria-expanded={mobileMenuOpen}
>
  {mobileMenuOpen ? (
    <X className="w-6 h-6 text-cyan-400 pointer-events-none" />
  ) : (
    <Menu className="w-6 h-6 text-slate-100 pointer-events-none" />
  )}
</button>
          </div>
        </div>
      </header>

      {/* ── Mobile Full-Screen Dropdown Overlay ─────────────────────────── */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            key="mobile-drawer"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 top-[60px] z-[90] md:hidden bg-slate-950/98 border-t border-slate-800 backdrop-blur-2xl flex flex-col justify-between p-5 pb-8 overflow-y-auto"
          >
            {/* Nav Links */}
            <div className="space-y-1.5 pt-2">
              <span className="text-[11px] uppercase font-mono tracking-wider text-slate-500 px-3 mb-2 block">
                Navigation
              </span>
              {NAV_LINKS.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={closeMenu}
                    className={`
                      flex items-center justify-between
                      px-4 py-3.5 rounded-xl text-base font-semibold transition-colors min-h-12.5
                      ${isActive
                        ? "bg-cyan-500/15 text-cyan-300 border border-cyan-500/30"
                        : "text-slate-200 hover:bg-slate-900 active:bg-slate-900"
                      }
                    `}
                  >
                    <span>{link.name}</span>
                    {isActive ? (
                      <span className="w-2 h-2 rounded-full bg-cyan-400" />
                    ) : (
                      <ArrowRight className="w-4 h-4 text-slate-600" />
                    )}
                  </Link>
                );
              })}
            </div>

            {/* Bottom Actions */}
            <div className="pt-6 border-t border-slate-800/80 space-y-3 mt-6">
              <Button
                variant="cyan"
                size="lg"
                href="/contact"
                className="w-full justify-center min-h-13"
                onClick={closeMenu}
              >
                Start a Project <ArrowRight className="w-5 h-5 ml-1" />
              </Button>

              <a
                href={`https://wa.me/${COMPANY.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMenu}
                className="
                  w-full min-h-13 px-4 rounded-xl
                  bg-emerald-950/50 border border-emerald-500/40
                  text-emerald-400 text-sm font-semibold
                  flex items-center justify-center gap-2
                  active:bg-emerald-900/60 transition-colors
                "
              >
                <MessageSquare className="w-5 h-5" /> Chat on WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
