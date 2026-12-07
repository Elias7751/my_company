"use client";

import React from "react";
import { siteData } from "@/lib/data";
import { Language } from "@/types";

interface FooterProps {
  lang: Language;
}

export const Footer: React.FC<FooterProps> = ({ lang }) => {
  const t = siteData[lang].footer;

  const directoryColumns = [
    {
      title: lang === "ar" ? "استكشف الأعمال" : "Explore Works",
      links: [
        { label: lang === "ar" ? "نيو-متروبوليس 3D" : "Neo-Metropolis 3D", href: "#works" },
        { label: lang === "ar" ? "نظام إيثر المالي" : "Aether Fintech OS", href: "#works" },
        { label: lang === "ar" ? "أوديسي العلامة الحركية" : "Kinetic Brand Odyssey", href: "#works" },
        { label: lang === "ar" ? "أرشيف المشاريع الكامل" : "Complete Archive", href: "#works" },
      ],
    },
    {
      title: lang === "ar" ? "القدرات والحلول" : "Capabilities",
      links: [
        { label: lang === "ar" ? "التجسيد المعماري CGI" : "Architectural CGI", href: "#capabilities" },
        { label: lang === "ar" ? "منصات الويب و WebGL" : "WebGL & Interactive 3D", href: "#capabilities" },
        { label: lang === "ar" ? "هندسة البرمجيات" : "Software Architecture", href: "#capabilities" },
        { label: lang === "ar" ? "الهوية وأنظمة الحركة" : "Motion Design Systems", href: "#capabilities" },
      ],
    },
    {
      title: lang === "ar" ? "الاستوديو" : "The Studio",
      links: [
        { label: lang === "ar" ? "الميثاق والرؤية" : "Our Doctrine", href: "#manifesto" },
        { label: lang === "ar" ? "منهجية العمل" : "Methodology", href: "#process" },
        { label: lang === "ar" ? "فريق الخبراء" : "Leadership Team", href: "#contact" },
        { label: lang === "ar" ? "التواصل والتعاقد" : "Careers & Inquiries", href: "#contact" },
      ],
    },
    {
      title: lang === "ar" ? "المنصات والتقنيات" : "Platforms & Tech",
      links: [
        { label: "Unreal Engine 5.4", href: "#works" },
        { label: "Next.js 15 App Core", href: "#works" },
        { label: "Three.js & GLSL Shaders", href: "#works" },
        { label: "Houdini Dynamics", href: "#works" },
      ],
    },
    {
      title: lang === "ar" ? "إدارة المحتوى" : "Management",
      links: [
        { label: lang === "ar" ? "لوحة التحكم (CMS)" : "Studio Control Center", href: "/dashboard" },
        { label: lang === "ar" ? "بوابة الإدارة الآمنة" : "Admin Portal", href: "/dashboard" },
      ],
    },
  ];

  return (
    <footer className="w-full bg-[#161617] text-[#86868b] text-[11px] sm:text-xs border-t border-white/[0.08] pt-10 pb-16">
      <div className="max-w-[1024px] mx-auto px-4 flex flex-col gap-8">
        {/* Footnote Disclaimers (Apple Footnotes Style) */}
        <div className="flex flex-col gap-2 pb-6 border-b border-white/[0.08] text-[#6e6e73] leading-relaxed text-[11px] text-start">
          <p>
            1. {lang === "ar"
              ? "جميع نماذج وتجسيدات المشاريع تم بناؤها بمعايير حوسبة عالية الأداء وتصيير فوري بدقة 4K/8K."
              : "All digital twin representations and CGI architectural renderings are engineered with high-performance real-time compute pipelines."}
          </p>
          <p>
            2. {lang === "ar"
              ? "نظام التداول المالي Aether OS مصمم بسرعة زمن انتقال أقل من 1.2 مللي ثانية عبر بروتوكولات WebSocket المؤسسية."
              : "Aether Fintech OS is engineered for ultra-low frame latency (<1.2ms) via institutional WebSocket telemetry."}
          </p>
        </div>

        {/* 5-Column Apple Directory Links */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 text-start">
          {directoryColumns.map((col, idx) => (
            <div key={idx} className="flex flex-col gap-2.5">
              <span className="font-semibold text-[#f5f5f7] tracking-tight text-xs">
                {col.title}
              </span>
              <ul className="flex flex-col gap-2">
                {col.links.map((link, lIdx) => (
                  <li key={lIdx}>
                    <a
                      href={link.href}
                      className="hover:text-[#f5f5f7] hover:underline transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Legal & Copyright Bar */}
        <div className="pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-start">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[#6e6e73]">
            <span>
              Copyright © 2026 {t.brand || "APTDEV Inc."} {lang === "ar" ? "جميع الحقوق محفوظة." : "All rights reserved."}
            </span>
            <div className="flex items-center gap-2">
              <a href="#contact" className="hover:text-[#86868b] hover:underline">
                {lang === "ar" ? "سياسة الخصوصية" : "Privacy Policy"}
              </a>
              <span>|</span>
              <a href="#contact" className="hover:text-[#86868b] hover:underline">
                {lang === "ar" ? "شروط الاستخدام" : "Terms of Use"}
              </a>
              <span>|</span>
              <a href="#contact" className="hover:text-[#86868b] hover:underline">
                {lang === "ar" ? "المبيعات والتعاقد" : "Sales Policy"}
              </a>
              <span>|</span>
              <a href="#contact" className="hover:text-[#86868b] hover:underline">
                {lang === "ar" ? "خريطة الموقع" : "Site Map"}
              </a>
            </div>
          </div>

          <div className="text-[#86868b] font-medium self-start sm:self-auto">
            <span>{lang === "ar" ? "المملكة العربية السعودية // الرياض" : "Saudi Arabia // Riyadh"}</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
