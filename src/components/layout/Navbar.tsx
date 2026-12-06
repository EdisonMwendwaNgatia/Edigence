"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { COMPANY } from "@/data/company";
import { Menu, X, Box, MessageSquare, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const NAV_LINKS = [
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Projects", href: "/projects" },
  { name: "Contact", href: "/contact" },
];

const WHATSAPP_HREF = `https://wa.me/${COMPANY.whatsappNumber}`;

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  /* ── Condense once the page scrolls ──────────────── */
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  /* ── Lock body scroll while the mobile menu is open ─ */
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  /* ── Close on Escape ─────────────────────────────── */
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === "Escape") setMobileMenuOpen(false);
  }, []);
  useEffect(() => {
    if (!mobileMenuOpen) return;
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen, handleKeyDown]);

  const toggleMenu = () => setMobileMenuOpen((prev) => !prev);
  const closeMenu = () => setMobileMenuOpen(false);

  // Transparent over the hero, then the same near-black as the hero with blur.
  const solid = scrolled || mobileMenuOpen;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-100 border-b transition-[background-color,border-color,backdrop-filter] duration-300 ${
          solid
            ? "border-white/8 bg-[#070707]/80 backdrop-blur-xl"
            : "border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto grid h-16 w-full max-w-7xl grid-cols-[1fr_auto] items-center px-4 sm:px-6 md:grid-cols-[1fr_auto_1fr] lg:px-8">
          {/* Brand */}
          <Link
            href="/"
            onClick={closeMenu}
            aria-label="Edigence Labs, home"
            className="group flex w-fit items-center gap-2.5 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            <Box
              className="h-5 w-5 text-white transition-transform duration-500 group-hover:rotate-12"
              strokeWidth={1.5}
            />
            <span className="text-[17px] leading-none tracking-tight text-white">
              <span className="font-medium">Edigence</span>{" "}
              <span className="font-light text-neutral-500">Labs</span>
            </span>
          </Link>

          {/* Centred links (desktop) */}
          <nav className="hidden items-center gap-8 md:flex lg:gap-10" aria-label="Main navigation">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`rounded-sm text-[13px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${
                    isActive ? "text-white" : "text-neutral-400 hover:text-white"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Right actions (desktop) */}
          <div className="hidden items-center justify-end gap-6 md:flex">
            <a
              href={WHATSAPP_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-sm text-[13px] text-neutral-400 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              WhatsApp
            </a>
            <Link
              href="/contact"
              className="inline-flex h-10 items-center gap-2 rounded-full bg-white px-5 text-[13px] font-medium text-black transition-colors hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Start a project
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Mobile actions */}
          <div className="flex items-center gap-2 md:hidden">
            <a
              href={WHATSAPP_HREF}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-neutral-300 transition-colors active:bg-white/10"
            >
              <MessageSquare className="h-4.5 w-4.5" />
            </a>
            <button
              type="button"
              onClick={toggleMenu}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              className="flex h-10 w-10 touch-manipulation items-center justify-center rounded-full border border-white/10 text-white transition-colors active:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* ── Mobile menu ───────────────────────────────── */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            key="mobile-drawer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 top-16 z-90 flex flex-col justify-between overflow-y-auto bg-[#070707] px-5 pb-8 pt-4 md:hidden"
          >
            <nav aria-label="Mobile navigation">
              <ul className="divide-y divide-white/8">
                {NAV_LINKS.map((link) => {
                  const isActive = pathname === link.href;
                  return (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        onClick={closeMenu}
                        aria-current={isActive ? "page" : undefined}
                        className={`flex min-h-16 items-center justify-between text-2xl font-light tracking-tight transition-colors ${
                          isActive ? "text-white" : "text-neutral-400 active:text-white"
                        }`}
                      >
                        {link.name}
                        <ArrowRight
                          className={`h-5 w-5 ${isActive ? "text-white" : "text-neutral-600"}`}
                          strokeWidth={1.5}
                        />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="mt-8 space-y-4">
              <Link
                href="/contact"
                onClick={closeMenu}
                className="flex min-h-13 w-full items-center justify-center gap-2 rounded-full bg-white text-sm font-medium text-black active:bg-neutral-200"
              >
                Start a project
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={WHATSAPP_HREF}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMenu}
                className="flex min-h-13 w-full items-center justify-center gap-2 rounded-full border border-white/12 text-sm text-neutral-200 active:bg-white/5"
              >
                <MessageSquare className="h-4.5 w-4.5" />
                Chat on WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
