import React from 'react';
import { ShoppingBag, MapPin, Award, Users, HeartHandshake, ShieldCheck } from 'lucide-react';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { STORE_INFO } from '../data/storeInfo';

export const About = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-12">
      
      <Breadcrumbs items={[{ label: 'من نحن' }]} />

      {/* قسم المقدمة والهوية */}
      <div className="bg-gradient-to-br from-brand-900 to-brand-800 text-white rounded-3xl p-8 sm:p-14 text-center space-y-4 shadow-xl">
        <div className="w-16 h-16 bg-brand-700 rounded-2xl flex items-center justify-center mx-auto shadow-md">
          <ShoppingBag className="w-8 h-8 text-white" />
        </div>
        <span className="text-accent-400 text-xs font-bold uppercase tracking-wider block">
          سوبر ماركت ومستلزمات منزلية بالحديدة
        </span>
        <h1 className="text-3xl sm:text-5xl font-black">
          عن متجر باتيك للتسوق
        </h1>
        <p className="text-xs sm:text-base text-gray-200 max-w-2xl mx-auto leading-relaxed">
          وجهتكم الأولى في مدينة الحديدة - اليمن للحصول على أجود المواد التموينية والغذائية، وأكبر تشكيلة متخصصة في مستلزمات وأدوات الكيك والحلويات.
        </p>
      </div>

      {/* القصة والرؤية */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div className="space-y-4 text-xs sm:text-sm text-gray-600 leading-relaxed">
          <h2 className="text-2xl font-black text-gray-900">
            قصتنا ورؤيتنا لخدمة المجتمع المحلي
          </h2>
          <p>
            انطلق <strong>متجر باتيك للتسوق</strong> في مدينة الحديدة بهدف تقديم تجربة تسوق حديثة، سلسة وموثوقة لجميع أهالي المدينة. وجدنا أن الكثير من الأسر وصناع الحلويات والخبازين يواجهون صعوبة في إيجاد المواد الغذائية الأصلية ومستلزمات الكيك الاحترافية تحت سقف واحد، فكان باتيك هو الحل الشامل.
          </p>
          <p>
            نعمل على توفير تشكيلة واسعة من البضائع التموينية، منتجات الألبان، المنظفات، ومستلزمات المخابز بأسعار منافسة وعروض توفير مستمرة، مدعومة بخدمة توصيل سريعة تغطي جميع أحياء مدينة الحديدة.
          </p>
        </div>

        <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-lg border border-gray-100">
          <img
            src="https://images.unsplash.com/photo-1578916171728-46686eac8d58?auto=format&fit=crop&w=800&q=80"
            alt="متجر باتيك بالحديدة"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* قيمنا الأساسية */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6">
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
          <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-700 flex items-center justify-center font-bold">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-base text-gray-900">الجودة والالتزام</h3>
          <p className="text-xs text-gray-500 leading-relaxed">
            نلتزم بفحص تواريخ الصلاحية وشروط التخزين الصحية لكافة المواد الغذائية ومستلزمات الحلويات.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
          <div className="w-10 h-10 rounded-xl bg-accent-50 text-accent-700 flex items-center justify-center font-bold">
            <Award className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-base text-gray-900">أسعار عادلة ومنافسة</h3>
          <p className="text-xs text-gray-500 leading-relaxed">
            نحرص على تقديم أسعار تناسب الجميع وباقات توفير شهرية وأسبوعية تدعم الأسرة اليمنية.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-2">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold">
            <HeartHandshake className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-base text-gray-900">خدمة عملاء قريبة</h3>
          <p className="text-xs text-gray-500 leading-relaxed">
            فريق متجاوب متواجد لخدمتكم وتلقي طلباتكم واستفساراتكم طوال أيام الأسبوع في الحديدة.
          </p>
        </div>
      </div>

      {/* موقعنا في الحديدة */}
      <div className="bg-gray-50 p-6 sm:p-8 rounded-3xl border border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <MapPin className="w-6 h-6 text-brand-700 shrink-0" />
          <div>
            <h4 className="font-bold text-sm text-gray-900">موقع المتجر في الحديدة:</h4>
            <p className="text-xs text-gray-600">{STORE_INFO.address}</p>
          </div>
        </div>
        <a
          href={STORE_INFO.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-brand-700 hover:bg-brand-800 text-white text-xs font-bold px-5 py-2.5 rounded-xl transition-colors shadow"
        >
          عرض الموقع على الخريطة
        </a>
      </div>

    </div>
  );
};