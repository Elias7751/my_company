import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  ShoppingBag, Sparkles, Truck, ShieldCheck, Clock, ArrowLeft, 
  Tag, Cake, Star, ChevronLeft, PhoneCall, MessageCircle, HeartHandshake
} from 'lucide-react';
import { productsService } from '../services/productsService';
import { ProductCard } from '../components/products/ProductCard';
import { CategoryCard } from '../components/products/CategoryCard';
import { STORE_INFO, getWhatsAppLink } from '../data/storeInfo';

export const Home = () => {
  const [categories, setCategories] = useState([]);
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [bestSellers, setBestSellers] = useState([]);
  const [cakeSupplies, setCakeSupplies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadHomeData = async () => {
      try {
        const [catsRes, featRes, bestRes, cakeRes] = await Promise.all([
          productsService.getCategories(),
          productsService.getFeaturedProducts(8),
          productsService.getBestSellers(4),
          productsService.getCakeSupplies(4),
        ]);

        if (catsRes.success) setCategories(catsRes.data);
        if (featRes.success) setFeaturedProducts(featRes.data);
        if (bestRes.success) setBestSellers(bestRes.data);
        if (cakeRes.success) setCakeSupplies(cakeRes.data);
      } catch (err) {
        console.error('Error loading home data', err);
      } finally {
        setLoading(false);
      }
    };

    loadHomeData();
  }, []);

  return (
    <div className="space-y-16 pb-16">
      
      {/* 1. القسم الرئيسي - Hero Section */}
      <section className="relative bg-gradient-to-br from-brand-950 via-brand-900 to-brand-800 text-white rounded-3xl overflow-hidden shadow-2xl mx-4 sm:mx-6 lg:mx-auto max-w-7xl mt-4">
        
        {/* خلفية تجميلية خفيفة */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#22c55e_1px,transparent_1px)] [background-size:16px_16px]" />

        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-6 sm:p-10 lg:p-14">
          
          {/* النصوص والعبارات التسويقية */}
          <div className="lg:col-span-7 space-y-6 text-right">
            
            <div className="inline-flex items-center gap-2 bg-brand-800/80 border border-brand-700/60 text-accent-300 text-xs px-3.5 py-1.5 rounded-full font-bold shadow-sm">
              <Sparkles className="w-4 h-4 text-accent-400" />
              <span>المتجر الرائد للمواد الغذائية ومستلزمات الكيك في الحديدة</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black leading-tight tracking-tight">
              كل احتياجاتك <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-400 to-yellow-300">
                في مكان واحد
              </span>
            </h1>

            <p className="text-gray-200 text-sm sm:text-base leading-relaxed max-w-xl font-normal">
              تسوق أفضل المنتجات التموينية والغذائية الطازجة، والتشكيلة الأكبر لمستلزمات الحلويات وأدوات الكيك الفاخرة بسهولة مع خدمة التوصيل السريع لجميع أحياء ومناطق الحديدة.
            </p>

            {/* أزرار الإجراءات الرئيسية */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                to="/products"
                className="inline-flex items-center gap-2 bg-accent-500 hover:bg-accent-600 text-brand-950 font-black text-sm px-6 py-3.5 rounded-2xl transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>تسوق الآن</span>
              </Link>
              
              <Link
                to="/products?filter=sale"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-bold text-sm px-6 py-3.5 rounded-2xl border border-white/20 transition-all backdrop-blur-sm"
              >
                <Tag className="w-4 h-4 text-accent-400" />
                <span>اكتشف العروض</span>
              </Link>
            </div>

            {/* شارات الموثوقية السريعة */}
            <div className="grid grid-cols-3 gap-2 sm:gap-4 pt-4 border-t border-brand-800/80 text-xs">
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-accent-400 shrink-0" />
                <span className="text-gray-300">توصيل سريع بالحديدة</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-accent-400 shrink-0" />
                <span className="text-gray-300">جودة وتاريخ طازج</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-accent-400 shrink-0" />
                <span className="text-gray-300">طلب فوري ميسر</span>
              </div>
            </div>

          </div>

          {/* صورة الغلاف الرئيسية الاحترافية لسلة التسوق ومستلزمات السوبر ماركت */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md rounded-3xl overflow-hidden shadow-2xl border-4 border-brand-700/50 aspect-[4/3] sm:aspect-square">
              <img
                src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80"
                alt="تسوق سوبر ماركت باتيك"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-950/80 via-transparent to-transparent" />
              
              {/* بطاقة عائمة توضيحية */}
              <div className="absolute bottom-4 inset-x-4 bg-white/95 backdrop-blur-md p-3.5 rounded-2xl text-gray-900 shadow-xl flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-brand-700 font-bold uppercase tracking-wider block">سوبر ماركت باتيك</span>
                  <p className="text-xs font-black">أكثر من 30 صنفاً متاحاً للطلب الفوري</p>
                </div>
                <span className="bg-brand-700 text-white text-xs font-bold px-3 py-1.5 rounded-xl">
                  الحديدة
                </span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 2. أقسام وتصنيفات المتجر (10 أقسام بصرية جذابة) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-end justify-between mb-8">
          <div>
            <span className="text-brand-700 font-bold text-xs uppercase tracking-wider">تصفح حسب التصنيف</span>
            <h2 className="text-2xl sm:text-3xl font-black text-gray-900 mt-1">أقسام المتجر</h2>
          </div>
          <Link
            to="/categories"
            className="flex items-center gap-1 text-sm font-bold text-brand-700 hover:text-brand-900 transition-colors"
          >
            <span>عرض كل الأقسام</span>
            <ArrowLeft className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </section>

      {/* 3. قسم مخصص لمستلزمات الكيك والحلويات والمعجنات (تسليط ضوء مميز) */}
      <section className="bg-gradient-to-r from-rose-950 via-rose-900 to-pink-900 text-white py-12 px-4 sm:px-6 rounded-3xl mx-4 sm:mx-6 lg:mx-auto max-w-7xl shadow-xl relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <div className="inline-flex items-center gap-2 bg-white/10 px-3 py-1 rounded-full text-xs font-bold text-pink-200 mb-2">
                <Cake className="w-4 h-4" />
                <span>ركن صناع الحلويات والكيك في الحديدة</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black">
                مستلزمات وأدوات الكيك الفاخرة
              </h2>
              <p className="text-pink-100 text-xs sm:text-sm mt-1 max-w-xl">
                شوكولاتة خام بلجيكية، كريمة خفق احترافية، عجين السكر، قوالب سيليكون، وأقماع تزيين بجودة عالمية.
              </p>
            </div>
            
            <Link
              to="/products?category=cake-supplies"
              className="inline-flex items-center gap-2 bg-white text-rose-950 hover:bg-pink-100 font-bold text-xs sm:text-sm px-5 py-2.5 rounded-xl transition-all shadow"
            >
              <span>تسوق مستلزمات الكيك</span>
              <ArrowLeft className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {cakeSupplies.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. المنتجات المميزة (Featured Products) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-end justify-between mb-8">
          <div>
            <span className="text-brand-700 font-bold text-xs uppercase tracking-wider">تشكيلة مختارة بعناية</span>
            <h2 className="text-2xl sm:text-3xl font-black text-gray-900 mt-1">المنتجات المميزة</h2>
          </div>
          <Link
            to="/products"
            className="flex items-center gap-1 text-sm font-bold text-brand-700 hover:text-brand-900 transition-colors"
          >
            <span>مشاهدة الكل</span>
            <ArrowLeft className="w-4 h-4" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-gray-100 animate-pulse rounded-2xl aspect-[3/4]" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 sm:gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* 5. بانر عروض التوفير الأسبوعية (Weekly Special Banner) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="bg-gradient-to-r from-accent-500 via-amber-500 to-orange-500 rounded-3xl p-6 sm:p-10 text-gray-950 flex flex-col md:flex-row items-center justify-between gap-6 shadow-lg">
          <div className="space-y-2 text-center md:text-right">
            <span className="bg-brand-950 text-white text-xs font-black px-3 py-1 rounded-full inline-block">
              عروض التوفير الكبرى
            </span>
            <h3 className="text-2xl sm:text-4xl font-black">
              وفر حتى 20% على باقات التموين العائلية
            </h3>
            <p className="text-xs sm:text-sm font-medium text-amber-950 max-w-lg">
              اختر باقات التوفير الجاهزة للمنزل أو ورش صناعة الحلويات ووفر الوقت والمال مع توصيل مباشر لباب منزلك.
            </p>
          </div>
          <Link
            to="/products?filter=sale"
            className="shrink-0 bg-brand-900 hover:bg-brand-950 text-white font-black text-sm px-7 py-3.5 rounded-2xl shadow-xl transition-all"
          >
            تصفح عروض التوفير الآن
          </Link>
        </div>
      </section>

      {/* 6. المنتجات الأكثر مبيعاً (Best Sellers) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-end justify-between mb-8">
          <div>
            <span className="text-brand-700 font-bold text-xs uppercase tracking-wider">طلب متكرر وثقة عالية</span>
            <h2 className="text-2xl sm:text-3xl font-black text-gray-900 mt-1">الأكثر مبيعاً في الحديدة</h2>
          </div>
          <Link
            to="/products?sort=bestseller"
            className="flex items-center gap-1 text-sm font-bold text-brand-700 hover:text-brand-900 transition-colors"
          >
            <span>المزيد</span>
            <ArrowLeft className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 sm:gap-6">
          {bestSellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 7. لماذا تتسوق من باتيك؟ (Why Choose Bateek) */}
      <section className="bg-white py-12 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <span className="text-brand-700 font-bold text-xs uppercase tracking-wider">خدمة متميزة في الحديدة</span>
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900 mt-1 mb-8">لماذا تختار متجر باتيك؟</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-right">
            <div className="p-6 rounded-2xl bg-gray-50 border border-gray-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-brand-100 text-brand-700 flex items-center justify-center mb-4">
                <Truck className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-base text-gray-900 mb-2">توصيل سريع وموثوق</h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                خدمة توصيل تغطي جميع أحياء مدينة الحديدة بأسرع وقت ممكن مع الحفاظ على سلامة المنتجات.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-gray-50 border border-gray-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-pink-100 text-pink-700 flex items-center justify-center mb-4">
                <Cake className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-base text-gray-900 mb-2">تخصص مستلزمات الكيك</h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                نوفر كل ما يحتاجه الخبازون وصانعو الحلويات من خامات فاخرة وأدوات تزيين يصعب إيجادها في مكان واحد.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-gray-50 border border-gray-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-accent-100 text-accent-700 flex items-center justify-center mb-4">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-base text-gray-900 mb-2">جودة وصلاحية مؤكدة</h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                نحرص على انتقاء المواد الغذائية الأصلية وفحص تواريخ الصلاحية لضمان سلامتك وسلامة أسرتك.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-gray-50 border border-gray-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center mb-4">
                <HeartHandshake className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-base text-gray-900 mb-2">سهولة الطلب والتواصل</h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                إمكانية إتمام الطلب مباشرة عبر الموقع أو إرسال السلة عبر الواتساب مع خيارات دفع مرنة عند الاستلام.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. آراء وانطباعات العملاء في الحديدة */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <span className="text-brand-700 font-bold text-xs uppercase tracking-wider">تجارب حقيقية</span>
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900 mt-1">ماذا يقول عملاؤنا في الحديدة؟</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm relative">
            <div className="flex items-center gap-1 text-amber-500 mb-3">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400" />
              ))}
            </div>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-4">
              «أفضل متجر لمستلزمات الكيك في الحديدة! كنت أعاني لأجد كريمة شانتيه ممتازة وشوكولاتة بلجيكية خام للتذويب، لكن في باتيك كل شيء متوفر وبأسعار ممتازة.»
            </p>
            <div className="border-t border-gray-100 pt-3 flex items-center justify-between">
              <div>
                <h4 className="font-bold text-xs text-gray-900">أم أحمد الكندي</h4>
                <span className="text-[10px] text-gray-400">صانعة حلويات منزلية - الحديدة</span>
              </div>
              <span className="text-xs text-brand-600 font-bold">عميل موثوق</span>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm relative">
            <div className="flex items-center gap-1 text-amber-500 mb-3">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400" />
              ))}
            </div>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-4">
              «توصيل سريع جداً وأسعار الأرز والزيوت والمواد التموينية أرخص من كثير من البقالات. والأهم أن الطلب بالواتساب سهل ومريح جداً.»
            </p>
            <div className="border-t border-gray-100 pt-3 flex items-center justify-between">
              <div>
                <h4 className="font-bold text-xs text-gray-900">م. طارق الحكيمي</h4>
                <span className="text-[10px] text-gray-400">حي 7 يوليو - الحديدة</span>
              </div>
              <span className="text-xs text-brand-600 font-bold">عميل موثوق</span>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm relative">
            <div className="flex items-center gap-1 text-amber-500 mb-3">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400" />
              ))}
            </div>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-4">
              «التعامل راقٍ وقمة في الأمانة. قوالب السيليكون وأقماع التزيين جودتها ممتازة وتتحمل حرارة الفرن العالية. أنصح الجميع بالتعامل معهم.»
            </p>
            <div className="border-t border-gray-100 pt-3 flex items-center justify-between">
              <div>
                <h4 className="font-bold text-xs text-gray-900">سارة باجعفر</h4>
                <span className="text-[10px] text-gray-400">شارع جمال - الحديدة</span>
              </div>
              <span className="text-xs text-brand-600 font-bold">عميل موثوق</span>
            </div>
          </div>
        </div>
      </section>

      {/* 9. شريط التواصل السريع المباشر */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="bg-brand-900 text-white rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div>
            <h3 className="text-xl sm:text-2xl font-black">هل لديك طلب خاص أو استفسار؟</h3>
            <p className="text-xs sm:text-sm text-brand-200 mt-1">
              فريق متجر باتيك جاهز للرد على استفساراتكم وتلقي الطلبات يومياً في الحديدة.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`tel:${STORE_INFO.phone}`}
              className="inline-flex items-center gap-2 bg-brand-800 hover:bg-brand-700 text-white font-bold text-xs sm:text-sm px-5 py-3 rounded-xl border border-brand-700 transition-all"
              dir="ltr"
            >
              <PhoneCall className="w-4 h-4 text-accent-400" />
              <span>{STORE_INFO.phone}</span>
            </a>
            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm px-6 py-3 rounded-xl shadow-lg transition-all"
            >
              <MessageCircle className="w-4 h-4" />
              <span>محادثة واتساب مباشرة</span>
            </a>
          </div>
        </div>
      </section>

    </div>
  );
};