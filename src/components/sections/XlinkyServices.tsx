"use client";

import React from "react";
import { Globe, Smartphone, BarChart3, Database, Palette, Cloud, ArrowLeft } from "lucide-react";

export const XlinkyServices: React.FC = () => {
  const services = [
    {
      id: "web",
      title: "تطوير مواقع الويب",
      description:
        "تصميم وبرمجة مواقع ويب عصرية وسريعة متوافقة بالكامل مع مختلف الشاشات، مبنية بأحدث أطر العمل العالمية مع تهيئة محركات البحث (SEO).",
      icon: <Globe className="w-6 h-6 text-[#0069b0]" />,
      tags: ["Next.js 15", "React", "TypeScript", "Tailwind CSS"],
      badge: "ويب تفاعلي",
    },
    {
      id: "mobile",
      title: "تطبيقات الجوال",
      description:
        "تطوير تطبيقات هواتف ذكية لنظامي iOS و Android بأداء استثنائي وتجربة مستخدم ممتعة وسلسة تلبي متطلبات المستخدمين وتزيد من تفاعلهم.",
      icon: <Smartphone className="w-6 h-6 text-[#422991]" />,
      tags: ["Flutter", "React Native", "Swift", "Kotlin"],
      badge: "تطبيقات ذكية",
    },
    {
      id: "data",
      title: "تحليل البيانات وذكاء الأعمال",
      description:
        "تحويل البيانات المعقدة إلى لوحات تحكم تفاعلية ورؤى بصرية واضحة تساعد الإدارة على اتخاذ قرارات استراتيجية دقيقة ومدروسة.",
      icon: <BarChart3 className="w-6 h-6 text-[#0069b0]" />,
      tags: ["Power BI", "Data Analytics", "SQL", "Python"],
      badge: "ذكاء أعمال",
    },
    {
      id: "erp",
      title: "الأنظمة الإدارية والمؤسسية",
      description:
        "بناء أنظمة متكاملة لإدارة الموارد والمخزون، نقاط البيع، الفواتير الإلكترونية، والمحاسبة لتنظيم العمليات الداخلية ورفع كفاءة المنشأة.",
      icon: <Database className="w-6 h-6 text-[#422991]" />,
      tags: ["ERP Systems", "CRM", "Cloud Architecture", "APIs"],
      badge: "أنظمة مؤسسية",
    },
    {
      id: "design",
      title: "التصميم الجرافيكي والمونتاج",
      description:
        "ابتكار هوية بصرية متميزة للشركات، وتصميم واجهات المستخدم (UI/UX) بأعلى المعايير، بالإضافة إلى مونتاج وإنتاج الفيديوهات التسويقية.",
      icon: <Palette className="w-6 h-6 text-[#0069b0]" />,
      tags: ["UI/UX", "Figma", "Branding", "Motion Video"],
      badge: "تصميم وإعلام",
    },
    {
      id: "cloud",
      title: "الخدمات الرقمية المصغرة",
      description:
        "حلول برمجية سريعة، ربط بوابات الدفع الإلكتروني، تهيئة الخوادم السحابية، وتقديم استشارات فنية متخصصة تضمن تسريع وتيرة أعمالك.",
      icon: <Cloud className="w-6 h-6 text-[#422991]" />,
      tags: ["Cloud Ops", "Payment Gateways", "REST APIs", "Security"],
      badge: "خدمات مصغرة",
    },
  ];

  return (
    <section id="services" className="py-20 sm:py-28 bg-[#ffffff] border-b border-[#131423]/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#e7f4ff] text-[#0069b0] text-xs font-bold mb-3 shadow-xs">
            <span>خدماتنا</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#131423]">
            خدمات <span className="gradient-text-xlinky">aptdev</span> التقنية المتكاملة
          </h2>
          <p className="text-sm sm:text-base text-[#535461] mt-3 leading-relaxed">
            نقدم لك مجموعة من الخدمات التقنية والبرمجية المتطورة التي تساعدك في تطوير أعمالك وتحسين كفاءة مشاريعك الرقمية، من خلال حلول مبتكرة تعتمد على أحدث التقنيات لضمان أعلى مستويات الجودة والأداء.
          </p>
        </div>

        {/* 6 Services Grid with Kinetic Hover Motion */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              className="xlinky-card p-8 rounded-3xl flex flex-col justify-between gap-6 group hover:-translate-y-2 hover:shadow-xl transition-all duration-300 text-start cursor-default"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-[#f8fafc] border border-gray-100 flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300 shadow-xs">
                    {service.icon}
                  </div>
                  <span className="text-[11px] font-semibold text-[#535461] bg-[#f1f5f9] px-3 py-1 rounded-full">
                    {service.badge}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-[#131423] group-hover:text-[#0069b0] transition-colors duration-200 mb-3">
                  {service.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#535461] leading-relaxed mb-6">
                  {service.description}
                </p>
              </div>

              <div>
                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-gray-100 mb-4">
                  {service.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-lg bg-[#f8fafc] text-[10px] font-mono text-[#535461]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0069b0] hover:text-[#422991] transition-colors group/link"
                >
                  <span>طلب الخدمة</span>
                  <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-200 group-hover/link:-translate-x-1" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
