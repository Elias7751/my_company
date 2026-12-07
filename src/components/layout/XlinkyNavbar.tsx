"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, Menu, X, Lock, Code2 } from "lucide-react";

export const XlinkyNavbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = (window.scrollY / totalHeight) * 100;
        setScrollProgress(progress);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "الرئيسية", href: "#hero" },
    { label: "مميزاتنا", href: "#features" },
    { label: "من نحن", href: "#about" },
    { label: "خدماتنا", href: "#services" },
    { label: "الأسئلة الشائعة", href: "#faq" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#fcfeff]/92 backdrop-blur-xl border-b border-[#131423]/10 shadow-sm py-3"
          : "bg-transparent py-4 sm:py-5"
      }`}
    >
      {/* Scroll Progress Hairline Indicator */}
      <div
        className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-[#0069b0] to-[#422991] transition-all duration-150 ease-out"
        style={{ width: `${scrollProgress}%` }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        {/* Brand Logo (aptdev) */}
        <a href="#hero" className="flex items-center gap-3 group focus:outline-none">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#0069b0] to-[#422991] flex items-center justify-center text-white shadow-md shadow-[#0069b0]/20 group-hover:scale-105 group-hover:rotate-3 transition-transform duration-300">
            <Code2 className="w-5 h-5 text-white" />
          </div>
          <div className="flex flex-col text-start">
            <span className="text-xl font-bold tracking-tight text-[#131423] font-display-hero">
              apt<span className="text-[#0069b0]">dev</span>
            </span>
            <span className="text-[10px] font-medium text-[#535461] -mt-1">
              للأنظمة والحلول الرقمية
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-1 bg-white/80 border border-[#131423]/10 p-1.5 rounded-full backdrop-blur-md shadow-sm">
          {navLinks.map((link, idx) => (
            <a
              key={idx}
              href={link.href}
              className="px-4 py-2 rounded-full text-xs font-semibold text-[#535461] hover:text-[#0069b0] hover:bg-[#e7f4ff] transition-all duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Action Button & Dashboard Portal */}
        <div className="flex items-center gap-3">
          <Link
            href="/dashboard"
            className="p-2.5 rounded-full bg-white border border-[#131423]/10 text-[#535461] hover:text-[#0069b0] hover:border-[#0069b0]/30 transition-all shadow-sm hover:scale-105"
            title="لوحة التحكم (Dashboard)"
          >
            <Lock className="w-4 h-4" />
          </Link>

          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-[#0069b0] to-[#422991] text-white text-xs font-bold shadow-md shadow-[#0069b0]/25 hover:shadow-lg hover:shadow-[#0069b0]/35 hover:scale-105 active:scale-95 transition-all duration-200"
          >
            <span>ابدأ الآن</span>
            <ArrowLeft className="w-3.5 h-3.5" />
          </a>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-xl bg-white border border-[#131423]/10 text-[#131423]"
            aria-label="القائمة"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white/98 backdrop-blur-2xl border-b border-[#131423]/10 px-6 py-6 flex flex-col gap-4 animate-in fade-in slide-in-from-top-4 duration-200 shadow-xl">
          {navLinks.map((link, idx) => (
            <a
              key={idx}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-bold text-[#131423] hover:text-[#0069b0] py-2 border-b border-gray-100"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="w-full py-3 rounded-full bg-gradient-to-r from-[#0069b0] to-[#422991] text-white text-sm font-bold flex items-center justify-center gap-2 mt-2 shadow-md"
          >
            <span>ابدأ الآن</span>
            <ArrowLeft className="w-4 h-4" />
          </a>
        </div>
      )}
    </header>
  );
};
