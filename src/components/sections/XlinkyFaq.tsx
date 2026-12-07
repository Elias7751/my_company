"use client";

import React, { useState } from "react";
import { ChevronDown, MessageCircle, HelpCircle } from "lucide-react";

export const XlinkyFaq: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      num: "01",
      question: "ما هي الخدمات التي تقدمها aptdev؟",
      answer:
        "نقدم باقة متكاملة من الحلول البرمجية تشمل تصميم وتطوير مواقع الويب وتطبيقات الجوال، تحليل البيانات الضخمة وبناء لوحات التحكم، تطوير الأنظمة الإدارية والمؤسسية (ERP)، التصميم الجرافيكي والمونتاج، والخدمات السحابية المصغرة بكفاءة وأمان عالي.",
    },
    {
      num: "02",
      question: "ما هي خدمات تحليل البيانات التي تقدمها شركتكم؟",
      answer:
        "نقوم بجمع وهيكلة وتنظيف البيانات الخاصة بمشروعك، ثم تحليلها وتصميم لوحات تحكم تفاعلية (Dashboards) تمكّنك من استخراج رؤى استراتيجية تدعم اتخاذ القرارات لزيادة المبيعات وتحسين كفاءة العمليات.",
    },
    {
      num: "03",
      question: "هل تقدمون خدمات تصميم وتطوير المواقع الإلكترونية؟",
      answer:
        "نعم، نقوم بتصميم وبرمجة مواقع مخصصة من الصفر باستخدام أحدث التقنيات لضمان أعلى معايير السرعة والأمان والتوافق مع شاشات الهواتف ومحركات البحث (SEO).",
    },
    {
      num: "04",
      question: "هل توفرون تطوير تطبيقات الجوال؟",
      answer:
        "نعم، نطور تطبيقات أصلية وهجينة لنظامي iOS و Android مع دعم الإشعارات، الدفع الإلكتروني، وتجربة مستخدم سهلة وجذابة تلبي طموحاتك التجارية.",
    },
    {
      num: "05",
      question: "هل تقدمون خدمات تصميم جرافيك؟",
      answer:
        "نعم، يضم فريقنا مصممين محترفين لابتكار الهويات البصرية الكاملة (Branding)، تصميم واجهات وتجربة المستخدم (UI/UX)، وإنتاج موشن جرافيك وفيديوهات تسويقية تعزز حضورك في السوق.",
    },
    {
      num: "06",
      question: "ما هي الخدمات المصغرة التي تقدمها شركتكم؟",
      answer:
        "تشمل الخدمات المصغرة معالجة الأخطاء البرمجية العاجلة، ربط واجهات برمجة التطبيقات (APIs)، تكامل بوابات الدفع، وإعداد الخوادم السحابية بكفاءة وسرعة فائقة.",
    },
    {
      num: "07",
      question: "هل تقدمون حلولًا متكاملة لتطبيقات الجوال؟",
      answer:
        "نعم، نرافقك في كافة مراحل التطبيق: من بلورة الفكرة وتخطيط تجربة المستخدم، مروراً بالبرمجة واختبارات الجودة، وحتى رفع التطبيق على متجري App Store و Google Play مع تقديم الصيانة المستمرة.",
    },
  ];

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 sm:py-28 bg-[#fcfeff] border-b border-[#131423]/5">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#f0f0ff] text-[#422991] text-xs font-bold mb-3">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>الأسئلة الشائعة</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#131423]">
            أكثر الأسئلة التي يطرحها <span className="gradient-text-xlinky">عملاؤنا</span>
          </h2>
          <p className="text-sm sm:text-base text-[#535461] mt-3">
            كل ما تحتاج معرفته قبل بدء مشروعك التقني معنا. لم تجد إجابتك؟ تواصل معنا مباشرة.
          </p>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 mt-5 px-6 py-2.5 rounded-full bg-white border border-[#131423]/10 text-[#0069b0] text-xs font-bold shadow-sm hover:border-[#0069b0]/40 transition-all"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>تواصل مع فريقنا</span>
          </a>
        </div>

        {/* 7 Accordion Items (Exact X-Linky Pattern) */}
        <div className="flex flex-col gap-4 text-start">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;

            return (
              <div
                key={idx}
                className={`rounded-2xl transition-all duration-200 border ${
                  isOpen
                    ? "bg-white border-[#0069b0]/30 shadow-md shadow-[#0069b0]/5"
                    : "bg-white/70 border-[#131423]/10 hover:border-[#131423]/20"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(idx)}
                  className="w-full p-5 sm:p-6 flex items-center justify-between gap-4 text-start focus:outline-none group/faqbtn"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-center gap-3 sm:gap-4">
                    <span
                      className={`font-mono text-xs sm:text-sm font-extrabold px-2.5 py-1 rounded-lg transition-colors duration-200 ${
                        isOpen ? "bg-[#e7f4ff] text-[#0069b0]" : "bg-gray-100 text-[#535461] group-hover/faqbtn:bg-[#e7f4ff]/50"
                      }`}
                    >
                      {faq.num}
                    </span>
                    <span className="text-sm sm:text-base font-bold text-[#131423] group-hover/faqbtn:text-[#0069b0] transition-colors duration-200">
                      {faq.question}
                    </span>
                  </div>

                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                      isOpen ? "rotate-180 bg-[#e7f4ff] text-[#0069b0]" : "text-[#535461] group-hover/faqbtn:bg-gray-100"
                    }`}
                  >
                    <ChevronDown className="w-4 h-4 transition-transform duration-200" />
                  </div>
                </button>

                <div
                  className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-5 sm:px-6 pb-6 pt-1 text-xs sm:text-sm text-[#535461] leading-relaxed border-t border-gray-50 mt-1">
                      <p className="max-w-2xl">{faq.answer}</p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
