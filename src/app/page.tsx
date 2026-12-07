"use client";

import React, { useEffect } from "react";
import { XlinkyNavbar } from "@/components/layout/XlinkyNavbar";
import { XlinkyHero } from "@/components/sections/XlinkyHero";
import { XlinkyFeatures } from "@/components/sections/XlinkyFeatures";
import { XlinkyAbout } from "@/components/sections/XlinkyAbout";
import { XlinkyServices } from "@/components/sections/XlinkyServices";
import { XlinkyFaq } from "@/components/sections/XlinkyFaq";
import { XlinkyFooter } from "@/components/layout/XlinkyFooter";

export default function Home() {
  useEffect(() => {
    document.documentElement.lang = "ar";
    document.documentElement.dir = "rtl";
  }, []);

  return (
    <div
      className="relative min-h-screen bg-[#fcfeff] text-[#131423] overflow-x-hidden selection:bg-[#0069b0] selection:text-white"
      dir="rtl"
    >
      {/* 1. Floating Header Navigation */}
      <XlinkyNavbar />

      {/* Main Content Sections (Exact X-Linky Sequence) */}
      <main className="w-full flex flex-col">
        {/* 2. Hero Section */}
        <XlinkyHero />

        {/* 3. Features Section (لماذا XLinkY ؟) */}
        <XlinkyFeatures />

        {/* 4. About Us Section (من نحن + Bash Terminal) */}
        <XlinkyAbout />

        {/* 5. Services Section (خدمات XLinkY التقنية المتكاملة) */}
        <XlinkyServices />

        {/* 6. FAQ Section (أكثر الأسئلة التي يطرحها عملاؤنا) */}
        <XlinkyFaq />
      </main>

      {/* 7. Official XLinkY Footer */}
      <XlinkyFooter />
    </div>
  );
}
