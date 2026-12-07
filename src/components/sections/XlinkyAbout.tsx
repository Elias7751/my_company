"use client";

import React, { useState } from "react";
import { Terminal, Check, Target, Compass, Award, Users } from "lucide-react";

export const XlinkyAbout: React.FC = () => {
  const [activeTab, setActiveTab] = useState<number>(0);

  const pillars = [
    {
      id: "vision",
      label: "الرؤية",
      icon: <Target className="w-4 h-4" />,
      title: "رؤيتنا نحو الريادة الرقمية",
      content:
        "أن تكون aptdev الشريك التقني الأول في العالم العربي في قيادة رحلة التحول الرقمي وتمكين الشركات والمؤسسات من تحقيق أقصى إمكاناتها من خلال برمجيات متقدمة وحلول سحابية استثنائية.",
    },
    {
      id: "mission",
      label: "الرسالة",
      icon: <Compass className="w-4 h-4" />,
      title: "رسالتنا الهندسية",
      content:
        "ابتكار وتطوير منظومات برمجية فائقة الجودة تعتمد على أحدث لغات البرمجة، مع تقديم تجربة مستخدم سلسة واستشارات تقنية دقيقة تسهم في نمو واستدامة أعمال شركائنا.",
    },
    {
      id: "values",
      label: "القيم",
      icon: <Award className="w-4 h-4" />,
      title: "قيمنا الجوهرية",
      content:
        "الابتكار المستمر، الشفافية المطلقة، الصرامة الهندسية في الأداء، وحماية وأمان البيانات لضمان الثقة والاطمئنان التام لكل عميل.",
    },
    {
      id: "why",
      label: "لماذا تختارنا؟",
      icon: <Users className="w-4 h-4" />,
      title: "لماذا يثق بنا العملاء؟",
      content:
        "فريق متخصص يجمع بين الخبرة العميقة والسرعة في التنفيذ، دعم فني دائم، وتطوير مستمر يواكب أحدث المتغيرات التكنولوجية العالمية.",
    },
  ];

  return (
    <section id="about" className="py-20 sm:py-28 bg-[#fcfeff] border-b border-[#131423]/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Narrative & Interactive Tabs */}
          <div className="lg:col-span-7 flex flex-col gap-6 text-start">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#f0f0ff] text-[#422991] text-xs font-bold w-fit">
              <span>من نحن</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-extrabold text-[#131423] tracking-tight leading-tight">
              حلول تقنية مبتكرة <br />
              <span className="gradient-text-xlinky">لمستقبل أعمالك مع aptdev</span>
            </h2>

            <p className="text-base sm:text-lg text-[#535461] leading-relaxed font-normal">
              نحن في <strong className="text-[#0069b0] font-semibold">aptdev</strong> نقدم لك حلولًا تقنية متكاملة، نعمل على تزويدك بالأدوات التي تحتاجها لتحسين الأداء الرقمي وتعزيز الابتكار في عملك. مع حلولنا، ستصل إلى مستوى جديد من التميز والكفاءة في عالم الأعمال الرقمي.
            </p>

            {/* Interactive Pillars Tabs with Spring Motion */}
            <div className="mt-4 flex flex-col gap-4">
              <div className="flex flex-wrap gap-2 p-1.5 rounded-2xl bg-white border border-[#131423]/10 shadow-sm w-fit">
                {pillars.map((tab, idx) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(idx)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all duration-300 ${
                      activeTab === idx
                        ? "bg-gradient-to-r from-[#0069b0] to-[#422991] text-white shadow-md scale-105"
                        : "text-[#535461] hover:text-[#0069b0] hover:bg-gray-50"
                    }`}
                  >
                    {tab.icon}
                    <span>{tab.label}</span>
                  </button>
                ))}
              </div>

              {/* Tab Active Content Card with Animated Fade */}
              <div
                key={activeTab}
                className="p-6 sm:p-8 rounded-3xl bg-white border border-[#131423]/10 shadow-sm flex flex-col gap-2 animate-in fade-in zoom-in-95 duration-200"
              >
                <h3 className="text-xl font-bold text-[#131423]">
                  {pillars[activeTab].title}
                </h3>
                <p className="text-sm text-[#535461] leading-relaxed">
                  {pillars[activeTab].content}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Code Terminal Mockup with Animated Blinking Cursor */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-[#131423] text-white p-6 shadow-2xl border border-white/10 flex flex-col gap-4 font-mono text-xs text-start">
              {/* Terminal Header */}
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-rose-500" />
                  <span className="w-3 h-3 rounded-full bg-amber-500" />
                  <span className="w-3 h-3 rounded-full bg-emerald-500" />
                </div>
                <span className="text-[11px] text-gray-400">bash — terminal</span>
                <Terminal className="w-4 h-4 text-gray-400" />
              </div>

              {/* Command Code Lines */}
              <div className="flex flex-col gap-2.5 pt-2">
                <div className="flex items-center gap-2 text-[#69daff]">
                  <span className="text-emerald-400">user@aptdev:~$</span>
                  <span>npm install @aptdev/core-platform</span>
                  <span className="inline-block w-2 h-4 bg-emerald-400 animate-cursor-blink ml-1 align-middle" />
                </div>

                <div className="text-gray-400 pl-4">
                  <span>[1/4] Resolving packages...</span>
                </div>
                <div className="text-gray-400 pl-4">
                  <span>[2/4] Fetching digital transform modules...</span>
                </div>
                <div className="text-emerald-400 flex items-center gap-2 pl-4">
                  <Check className="w-3.5 h-3.5" />
                  <span>Installed 148 enterprise packages</span>
                </div>

                <div className="mt-3 p-3.5 rounded-xl bg-white/5 border border-white/10 flex flex-col gap-1.5 text-[11px]">
                  <span className="text-amber-400 font-bold">● SYSTEM READY:</span>
                  <span className="text-gray-300">Next.js 15 • Fast APIs • Cloud Architecture</span>
                  <span className="text-emerald-400">Deployment Status: Live in Production 🚀</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
