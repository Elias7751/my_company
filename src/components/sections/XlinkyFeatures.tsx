"use client";

import React from "react";
import { Cpu, DollarSign, Layers, Headphones, Sparkles } from "lucide-react";

export const XlinkyFeatures: React.FC = () => {
  const features = [
    {
      number: "01",
      title: "تقنيات مبتكرة خصيصًا لك",
      description:
        "نحن نبتكر حلولًا تقنية مخصصة لك باستخدام أحدث تقنيات البرمجة لتطوير أنظمة تلبي احتياجاتك الفريدة بكفاءة عالية.",
      icon: <Cpu className="w-6 h-6 text-[#0069b0]" />,
      badgeColor: "bg-[#e7f4ff] text-[#0069b0]",
    },
    {
      number: "02",
      title: "حلول مبتكرة بأسعار تنافسية",
      description:
        "نحن نقدم خدمات برمجة عالية الجودة بأسعار تنافسية، مما يضمن لك الحصول على أفضل قيمة مقابل استثمارك وتوسيع أعمالك بثقة.",
      icon: <DollarSign className="w-6 h-6 text-[#422991]" />,
      badgeColor: "bg-[#f0f0ff] text-[#422991]",
    },
    {
      number: "03",
      title: "خطط تقنية مرنة",
      description:
        "خطط تقنية مرنة تتناسب مع احتياجاتك المتغيرة، مما يتيح لك التكيف مع تطورات السوق والتوسع التدريجي باحترافية كاملة.",
      icon: <Layers className="w-6 h-6 text-[#0069b0]" />,
      badgeColor: "bg-[#e7f4ff] text-[#0069b0]",
    },
    {
      number: "04",
      title: "دعم فني 24/7",
      description:
        "فريق دعم فني متواجد على مدار الساعة لضمان استقرار أنظمتك، وحل التحديات التقنية، ومساعدتك في كل خطوة من خطوات مشروعك.",
      icon: <Headphones className="w-6 h-6 text-[#422991]" />,
      badgeColor: "bg-[#f0f0ff] text-[#422991]",
    },
  ];

  return (
    <section id="features" className="py-20 sm:py-28 bg-[#ffffff] border-y border-[#131423]/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#e7f4ff] text-[#0069b0] text-xs font-bold mb-3 shadow-xs">
            <Sparkles className="w-3.5 h-3.5" />
            <span>مميزاتنا</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#131423]">
            لماذا <span className="gradient-text-xlinky">aptdev</span> ؟
          </h2>
          <p className="text-sm sm:text-base text-[#535461] mt-3">
            نجمع بين الهندسة البرمجية المتقدمة والتصميم الإبداعي لنقدم لك تجربة تقنية لا مثيل لها.
          </p>
        </div>

        {/* 4 Cards Grid with Kinetic Hover Feedback */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((item, idx) => (
            <div
              key={idx}
              className="xlinky-card p-8 rounded-3xl flex flex-col justify-between gap-6 group hover:-translate-y-2 hover:shadow-xl transition-all duration-300 text-start cursor-default"
            >
              <div className="flex items-center justify-between">
                <span className={`w-12 h-12 rounded-2xl flex items-center justify-center font-extrabold text-base ${item.badgeColor} shadow-sm group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300`}>
                  {item.number}
                </span>
                <div className="p-2.5 rounded-xl bg-gray-50 border border-gray-100 group-hover:border-[#0069b0]/20 transition-colors">
                  {item.icon}
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <h3 className="text-lg font-bold text-[#131423] group-hover:text-[#0069b0] transition-colors duration-200">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#535461] leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Kinetic Expanding Bottom Line */}
              <div className="w-full h-1 rounded-full bg-gray-100 overflow-hidden">
                <div className="w-0 group-hover:w-full h-full bg-gradient-to-r from-[#0069b0] to-[#422991] transition-all duration-500 ease-out" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
