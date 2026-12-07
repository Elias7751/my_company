"use client";

import React from "react";
import { ArrowLeft, Sparkles, Code2, ShieldCheck, Zap, Activity, CheckCircle2 } from "lucide-react";

export const XlinkyHero: React.FC = () => {
  return (
    <section
      id="hero"
      className="relative min-h-[92vh] pt-32 sm:pt-40 pb-20 flex flex-col justify-center items-center text-center overflow-hidden bg-[#fcfeff]"
    >
      {/* 64px Grid Lines Background with Radial Fade Mask */}
      <div className="absolute inset-0 bg-grid-pattern mask-radial pointer-events-none opacity-70" />

      {/* Breathing Ambient Glow behind Heading */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[380px] bg-gradient-to-r from-[#0069b0]/20 via-[#168be1]/15 to-[#422991]/20 blur-3xl rounded-full pointer-events-none animate-pulse-ambient" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 flex flex-col items-center gap-6 z-10">
        {/* Floating Identity Pill with Pulsing Signal */}
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#e7f4ff] border border-[#0069b0]/20 text-[#0069b0] text-xs font-bold shadow-sm hover:scale-105 transition-transform cursor-default">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0069b0] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#0069b0]"></span>
          </span>
          <span>منصة aptdev للتحول الرقمي والحلول الذكية</span>
        </div>

        {/* Monumental Dual-Tone Heading */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-[#131423] leading-[1.15] max-w-4xl">
          احصل على أحدث <br />
          <span className="gradient-text-xlinky">الحلول البرمجية مع aptdev</span>
        </h1>

        {/* Narrative Description */}
        <p className="text-base sm:text-lg md:text-xl text-[#535461] max-w-3xl leading-relaxed font-normal">
          تقدم <strong className="text-[#0069b0] font-semibold">aptdev</strong> حلولًا مبتكرة في تطوير مواقع الويب، تطبيقات الجوال، تحليل البيانات، وإنشاء الأنظمة الإدارية والخدمية، بالإضافة إلى خدمات التصميم الجرافيكي والخدمات الرقمية المتكاملة لتطوير أعمالك وتوسيع نطاقها باحترافية كاملة.
        </p>

        {/* Dual Call To Actions with Kinetic Micro-Interactions */}
        <div className="flex flex-wrap items-center justify-center gap-4 mt-2">
          <a
            href="#contact"
            className="group px-8 py-3.5 rounded-full bg-gradient-to-r from-[#0069b0] to-[#422991] text-white text-sm font-bold shadow-lg shadow-[#0069b0]/30 hover:shadow-xl hover:shadow-[#0069b0]/40 hover:scale-105 active:scale-95 transition-all duration-300 flex items-center gap-2"
          >
            <span>ابدأ الآن</span>
            <ArrowLeft className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1.5" />
          </a>

          <a
            href="#services"
            className="px-8 py-3.5 rounded-full bg-white border border-[#131423]/15 text-[#131423] text-sm font-bold hover:bg-[#f8fafc] hover:border-[#0069b0]/40 hover:scale-105 active:scale-95 transition-all duration-300 shadow-sm flex items-center gap-2"
          >
            <span>استكشف خدماتنا</span>
          </a>
        </div>

        {/* Floating Physics Tech Preview Card */}
        <div className="w-full max-w-4xl mt-12 relative animate-float-slow">
          <div className="rounded-3xl p-2 sm:p-3 bg-gradient-to-b from-[#0069b0]/25 via-white/90 to-[#422991]/25 shadow-2xl backdrop-blur-md transition-all duration-500 hover:shadow-[0_25px_50px_-12px_rgba(0,105,176,0.25)]">
            <div className="rounded-2xl bg-white border border-[#131423]/10 overflow-hidden shadow-inner flex flex-col">
              {/* Window Controls Header */}
              <div className="px-5 py-3.5 bg-[#f8fafc] border-b border-gray-100 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-red-400/90" />
                  <span className="w-3 h-3 rounded-full bg-amber-400/90" />
                  <span className="w-3 h-3 rounded-full bg-emerald-400/90" />
                </div>
                <div className="text-[11px] font-mono text-[#535461] bg-white px-3.5 py-1 rounded-md border border-gray-200 shadow-xs">
                  https://aptdev.io/cloud-engine
                </div>
                <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#0069b0] font-semibold">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>ONLINE // 100% UPTIME</span>
                </div>
              </div>

              {/* Card Interactive Content Grid with Spring Physics */}
              <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-3 gap-6 text-start">
                <div className="p-5 rounded-2xl bg-[#e7f4ff]/70 border border-[#0069b0]/15 flex flex-col gap-3 hover:-translate-y-1.5 transition-transform duration-300 group cursor-default">
                  <div className="w-10 h-10 rounded-xl bg-[#0069b0] text-white flex items-center justify-center shadow-md group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
                    <Code2 className="w-5 h-5" />
                  </div>
                  <span className="text-sm font-bold text-[#131423]">تطوير البرمجيات والأنظمة</span>
                  <p className="text-xs text-[#535461] leading-relaxed">
                    هندسة بنية تحتية سحابية متقدمة وتطبيقات فائقة السرعة تلبي أرقى معايير الأمان.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-[#f0f0ff]/70 border border-[#422991]/15 flex flex-col gap-3 hover:-translate-y-1.5 transition-transform duration-300 group cursor-default">
                  <div className="w-10 h-10 rounded-xl bg-[#422991] text-white flex items-center justify-center shadow-md group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
                    <Activity className="w-5 h-5" />
                  </div>
                  <span className="text-sm font-bold text-[#131423]">تحليل البيانات والذكاء الاصطناعي</span>
                  <p className="text-xs text-[#535461] leading-relaxed">
                    تحويل البيانات الضخمة إلى رؤى استراتيجية تدعم اتخاذ القرارات وتضاعف العائد.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-[#f8fafc] border border-gray-200 flex flex-col gap-3 hover:-translate-y-1.5 transition-transform duration-300 group cursor-default">
                  <div className="w-10 h-10 rounded-xl bg-[#131423] text-white flex items-center justify-center shadow-md group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <span className="text-sm font-bold text-[#131423]">حماية واستقرار 24/7</span>
                  <p className="text-xs text-[#535461] leading-relaxed">
                    منظومة مراقبة وتأمين مدارية تضمن استمرارية خدماتك دون أي توقف.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
