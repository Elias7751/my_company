"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { siteData } from "@/lib/data";
import { Language } from "@/types";
import { Menu, X, Lock } from "lucide-react";

interface NavbarProps {
  lang: Language;
  onLanguageChange: (lang: Language) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ lang, onLanguageChange }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  const t = siteData[lang].nav;

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["hero", "works", "capabilities", "manifesto", "process", "contact"];
      const scrollPosition = window.scrollY + 150;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { id: "hero", label: lang === "ar" ? "الرئيسية" : "Overview" },
    { id: "works", label: t.work },
    { id: "capabilities", label: t.capabilities || (lang === "ar" ? "القدرات" : "Capabilities") },
    { id: "manifesto", label: t.manifesto },
    { id: "contact", label: t.contact },
  ];

  return (
    <>
      {/* Apple 44px Translucent Ribbon */}
      <header className="fixed top-0 left-0 w-full h-11 z-50 bg-[#000000]/80 backdrop-blur-xl border-b border-white/[0.08] transition-colors">
        <div className="h-full max-w-[1024px] mx-auto px-4 flex items-center justify-between">
          {/* Studio Monogram (Apple-Style Mark) */}
          <a
            href="#hero"
            className="flex items-center gap-2 text-white/90 hover:text-white transition-opacity group focus-visible:outline-none"
          >
            <span className="font-display-hero text-sm font-bold tracking-tight text-white">
              APTDEV
            </span>
          </a>

          {/* Desktop Nav Links (Apple SF Pro Style) */}
          <nav className="hidden md:flex items-center gap-7" aria-label="Main Navigation">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`text-xs tracking-tight transition-colors duration-200 ${
                  activeSection === link.id
                    ? "text-white font-medium"
                    : "text-[#86868b] hover:text-[#f5f5f7]"
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Action Icons: Language Toggle & Admin Dashboard */}
          <div className="flex items-center gap-3">
            {/* Minimal Language Switcher */}
            <button
              onClick={() => onLanguageChange(lang === "en" ? "ar" : "en")}
              className="px-2.5 py-0.5 rounded-full border border-white/[0.12] text-[11px] font-mono text-[#f5f5f7] hover:bg-white/10 transition-all"
              title={lang === "en" ? "تبديل إلى العربية" : "Switch to English"}
            >
              {lang === "en" ? "العربية" : "EN"}
            </button>

            {/* Dashboard Shortcut */}
            <Link
              href="/dashboard"
              className="p-1 rounded-full text-[#86868b] hover:text-white transition-colors"
              title="لوحة التحكم (Dashboard)"
            >
              <Lock className="w-3.5 h-3.5" />
            </Link>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-1 text-[#86868b] hover:text-white transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Apple Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 top-11 z-40 bg-[#000000]/95 backdrop-blur-2xl flex flex-col p-6 animate-fadeIn md:hidden">
          <nav className="flex flex-col gap-4 mt-4 text-start">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setMobileMenuOpen(false)}
                className="text-2xl font-bold tracking-tight text-[#f5f5f7] hover:text-[#2997ff] border-b border-white/[0.08] pb-3 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <Link
              href="/dashboard"
              onClick={() => setMobileMenuOpen(false)}
              className="text-lg font-mono text-secondary pt-2 flex items-center gap-2"
            >
              <Lock className="w-4 h-4" />
              <span>لوحة التحكم (CMS)</span>
            </Link>
          </nav>
        </div>
      )}
    </>
  );
};
