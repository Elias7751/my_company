"use client";

import React from "react";
import Link from "next/link";
import { MapPin, Mail, Phone, Lock, Heart, Terminal, Sparkles, ArrowUpLeft } from "lucide-react";

export const XlinkyFooter: React.FC = () => {
  return (
    <footer id="contact" className="bg-[#131423] text-white pt-16 sm:pt-20 pb-12 border-t border-white/10 relative overflow-hidden">
      {/* Subtle ambient lighting in background */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#0069b0]/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-80 h-80 bg-[#422991]/15 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-12 text-start relative z-10">
        {/* Main 4 Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Col 1: Brand Info (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <div className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#0069b0] to-[#422991] flex items-center justify-center text-white shadow-lg shadow-[#0069b0]/25 group-hover:scale-105 transition-all duration-300">
                <Terminal className="w-5 h-5 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-black tracking-tight text-white flex items-center gap-1">
                  apt<span className="text-[#0069b0]">dev</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#69daff] inline-block animate-ping" />
                </span>
                <span className="text-[10px] text-gray-400 font-medium">
                  للأنظمة والحلول الرقمية المتطورة
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-gray-400 leading-relaxed max-w-sm">
              شريكك التقني المعتمد في بناء المنصات الرقمية السريعة، تطبيقات الجوال المتقدمة، وهندسة الأنظمة المؤسسية بأعلى معايير السرعة، الأمان، والتصميم التفاعلي.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <span className="text-xs text-gray-400">تواصل فوري معنا:</span>
              <a
                href="mailto:contact@aptdev.com"
                className="text-xs font-mono text-[#69daff] hover:text-white transition-colors duration-200 underline-offset-4 hover:underline"
              >
                contact@aptdev.com
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links (2 cols) */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <h4 className="text-sm font-bold text-white tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#0069b0]" />
              <span>روابط سريعة</span>
            </h4>
            <ul className="flex flex-col gap-2.5 text-xs text-gray-400">
              <li>
                <a href="#hero" className="hover:text-white hover:-translate-x-1 transition-all duration-200 inline-flex items-center gap-1 group">
                  <ArrowUpLeft className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <span>الرئيسية</span>
                </a>
              </li>
              <li>
                <a href="#features" className="hover:text-white hover:-translate-x-1 transition-all duration-200 inline-flex items-center gap-1 group">
                  <ArrowUpLeft className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <span>لماذا aptdev</span>
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white hover:-translate-x-1 transition-all duration-200 inline-flex items-center gap-1 group">
                  <ArrowUpLeft className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <span>من نحن</span>
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white hover:-translate-x-1 transition-all duration-200 inline-flex items-center gap-1 group">
                  <ArrowUpLeft className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <span>خدماتنا</span>
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-white hover:-translate-x-1 transition-all duration-200 inline-flex items-center gap-1 group">
                  <ArrowUpLeft className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <span>الأسئلة الشائعة</span>
                </a>
              </li>
              <li className="pt-1">
                <Link href="/dashboard" className="text-[#69daff] hover:text-white flex items-center gap-1.5 transition-colors">
                  <Lock className="w-3 h-3" />
                  <span>لوحة التحكم</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Services (2 cols) */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <h4 className="text-sm font-bold text-white tracking-wider">خدماتنا</h4>
            <ul className="flex flex-col gap-2.5 text-xs text-gray-400">
              <li>
                <a href="#services" className="hover:text-white hover:-translate-x-1 transition-all duration-200 inline-block">
                  تطوير مواقع الويب
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white hover:-translate-x-1 transition-all duration-200 inline-block">
                  تطبيقات الجوال
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white hover:-translate-x-1 transition-all duration-200 inline-block">
                  تحليل البيانات
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white hover:-translate-x-1 transition-all duration-200 inline-block">
                  الأنظمة الإدارية المؤسسية
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white hover:-translate-x-1 transition-all duration-200 inline-block">
                  التصميم والمونتاج
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Company Info (3 cols) */}
          <div className="lg:col-span-3 flex flex-col gap-4">
            <h4 className="text-sm font-bold text-white tracking-wider">تواصل مع aptdev</h4>
            <div className="flex flex-col gap-3.5 text-xs text-gray-400">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#0069b0] shrink-0 mt-0.5" />
                <span>المملكة العربية السعودية / الشرق الأوسط & عالمياً</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#0069b0] shrink-0" />
                <a href="mailto:contact@aptdev.com" className="hover:text-white transition-colors">
                  contact@aptdev.com
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#0069b0] shrink-0" />
                <span dir="ltr" className="font-mono text-gray-300">+966 50 000 0000</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400">
          <p>
            جميع الحقوق محفوظة © {new Date().getFullYear()} <span className="text-white font-bold">aptdev</span> | للأنظمة والحلول الرقمية
          </p>
          <div className="flex items-center gap-1.5 text-[11px] text-gray-400">
            <span>صُنع بشغف وإتقان بواسطة</span>
            <span className="font-bold text-white">فريق aptdev</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-current animate-pulse" />
          </div>
        </div>
      </div>
    </footer>
  );
};
