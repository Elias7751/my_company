import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, SlidersHorizontal, ArrowUpDown, X, Search, RotateCcw } from 'lucide-react';
import { productsService } from '../services/productsService';
import { ProductCard } from '../components/products/ProductCard';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { CATEGORIES } from '../data/categories';

export const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get('category') || 'all';
  const filterParam = searchParams.get('filter'); // e.g. 'sale'

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // حالات الفلترة والترتيب
  const [selectedCategory, setSelectedCategory] = useState(categoryParam);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState(searchParams.get('sort') || 'default');
  const [onSaleOnly, setOnSaleOnly] = useState(filterParam === 'sale');
  const [inStockOnly, setInStockOnly] = useState(false);
  const [priceRange, setPriceRange] = useState(30000);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // تحديث التصنيف إذا تغير الـ URL
  useEffect(() => {
    setSelectedCategory(categoryParam);
    if (filterParam === 'sale') {
      setOnSaleOnly(true);
    }
  }, [categoryParam, filterParam]);

  // جلب المنتجات مع الفلاتر
  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const res = await productsService.getProducts({
          category: selectedCategory,
          search: searchTerm,
          sortBy,
          onSaleOnly,
          inStockOnly,
          maxPrice: priceRange
        });
        if (res.success) {
          setProducts(res.data);
        }
      } catch (err) {
        console.error('Failed to load products', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [selectedCategory, searchTerm, sortBy, onSaleOnly, inStockOnly, priceRange]);

  // إعادة تعيين الفلاتر
  const handleResetFilters = () => {
    setSelectedCategory('all');
    setSearchTerm('');
    setSortBy('default');
    setOnSaleOnly(false);
    setInStockOnly(false);
    setPriceRange(30000);
    setSearchParams({});
  };

  const currentCategoryObj = CATEGORIES.find(c => c.id === selectedCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
      
      {/* مسار التصفح Breadcrumbs */}
      <Breadcrumbs
        items={[
          { label: 'جميع المنتجات', to: '/products' },
          ...(currentCategoryObj ? [{ label: currentCategoryObj.name }] : [])
        ]}
      />

      {/* رأس الصفحة مع عنوان القسم وزر الفلترة للجوال */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-gray-200">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-gray-900">
            {currentCategoryObj ? currentCategoryObj.name : 'جميع منتجات المتجر'}
          </h1>
          <p className="text-xs text-gray-500 mt-1">
            عرض {products.length} منتجاً متاحاً في باتيك للتسوق
          </p>
        </div>

        {/* أزرار التحكم والترتيب */}
        <div className="flex items-center gap-3">
          
          {/* زر فتح فلاتر الجوال */}
          <button
            onClick={() => setMobileFilterOpen(true)}
            className="lg:hidden flex items-center gap-2 bg-white border border-gray-300 px-3.5 py-2 rounded-xl text-xs font-bold text-gray-700 shadow-sm"
          >
            <Filter className="w-4 h-4 text-brand-600" />
            <span>تصفية ({onSaleOnly || inStockOnly || selectedCategory !== 'all' ? 'مفعل' : 'الكل'})</span>
          </button>

          {/* قائمة الترتيب المنسدلة */}
          <div className="flex items-center gap-2 bg-white border border-gray-300 px-3 py-2 rounded-xl text-xs font-bold text-gray-700 shadow-sm">
            <ArrowUpDown className="w-3.5 h-3.5 text-gray-500" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-transparent focus:outline-none cursor-pointer text-xs"
            >
              <option value="default">الترتيب الافتراضي</option>
              <option value="price-low">السعر: من الأقل للأعلى</option>
              <option value="price-high">السعر: من الأعلى للأقل</option>
              <option value="bestseller">الأكثر مبيعاً</option>
              <option value="discount">أعلى نسبة خصم</option>
              <option value="rating">الأعلى تقييماً</option>
            </select>
          </div>

        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* شريط الفلاتر الجانبي للشاشات الكبيرة */}
        <aside className="hidden lg:block lg:col-span-3 bg-white p-5 rounded-2xl border border-gray-200 shadow-sm space-y-6 sticky top-24">
          
          <div className="flex items-center justify-between pb-3 border-b border-gray-100">
            <div className="flex items-center gap-2 font-bold text-gray-900 text-sm">
              <SlidersHorizontal className="w-4 h-4 text-brand-600" />
              <span>تصفية المنتجات</span>
            </div>
            <button
              onClick={handleResetFilters}
              className="text-[11px] text-gray-500 hover:text-rose-600 flex items-center gap-1"
            >
              <RotateCcw className="w-3 h-3" />
              <span>إعادة ضبط</span>
            </button>
          </div>

          {/* البحث الداخلي */}
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-2">البحث بالاسم</label>
            <div className="relative">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="ابحث هنا..."
                className="w-full text-xs p-2.5 pl-8 border border-gray-200 rounded-xl focus:outline-none focus:border-brand-600 bg-gray-50"
              />
              <Search className="w-3.5 h-3.5 text-gray-400 absolute left-2.5 top-3" />
            </div>
          </div>

          {/* قائمة الأقسام */}
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-2">الأقسام والتصنيفات</label>
            <div className="space-y-1 max-h-56 overflow-y-auto pr-1">
              <button
                onClick={() => {
                  setSelectedCategory('all');
                  setSearchParams({});
                }}
                className={`w-full text-right px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  selectedCategory === 'all'
                    ? 'bg-brand-700 text-white font-bold'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                كافة الأقسام
              </button>
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => {
                    setSelectedCategory(cat.id);
                    setSearchParams({ category: cat.id });
                  }}
                  className={`w-full text-right px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                    selectedCategory === cat.id
                      ? 'bg-brand-700 text-white font-bold'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          {/* نطاق السعر Slider */}
          <div>
            <div className="flex justify-between items-center text-xs font-bold text-gray-700 mb-2">
              <span>أقصى سعر:</span>
              <span className="text-brand-700">{priceRange.toLocaleString('ar-YE')} ر.ي</span>
            </div>
            <input
              type="range"
              min="500"
              max="30000"
              step="500"
              value={priceRange}
              onChange={(e) => setPriceRange(Number(e.target.value))}
              className="w-full accent-brand-700 cursor-pointer"
            />
          </div>

          {/* خيارات إضافية (Checkboxes) */}
          <div className="space-y-2 pt-2 border-t border-gray-100">
            <label className="flex items-center gap-2 cursor-pointer text-xs text-gray-700">
              <input
                type="checkbox"
                checked={onSaleOnly}
                onChange={(e) => setOnSaleOnly(e.target.checked)}
                className="rounded text-brand-700 focus:ring-brand-500 w-4 h-4"
              />
              <span className="font-medium">عروض وتخفيضات خاصة فقط</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer text-xs text-gray-700">
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => setInStockOnly(e.target.checked)}
                className="rounded text-brand-700 focus:ring-brand-500 w-4 h-4"
              />
              <span className="font-medium">المتوفر في المخزون فقط</span>
            </label>
          </div>

        </aside>

        {/* شبكة المنتجات الرئيسية */}
        <main className="lg:col-span-9">
          
          {loading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="bg-gray-100 animate-pulse rounded-2xl aspect-[3/4]" />
              ))}
            </div>
          ) : products.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 bg-white rounded-2xl border border-gray-200 p-8 space-y-4">
              <div className="w-16 h-16 rounded-full bg-gray-100 text-gray-400 mx-auto flex items-center justify-center">
                <Search className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-gray-900">لم يتم العثور على منتجات مطابقة</h3>
              <p className="text-xs text-gray-500 max-w-sm mx-auto">
                جرب تغيير خيارات التصفية أو البحث عن كلمة أخرى للحصول على نتائج.
              </p>
              <button
                onClick={handleResetFilters}
                className="bg-brand-700 text-white text-xs font-bold px-5 py-2.5 rounded-xl hover:bg-brand-800 transition-colors"
              >
                عرض كل المنتجات
              </button>
            </div>
          )}

        </main>

      </div>

      {/* لوحة فلاتر الجوال المنبثقة */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-black/60" onClick={() => setMobileFilterOpen(false)} />
          <div className="relative w-4/5 max-w-xs bg-white h-full shadow-2xl p-5 overflow-y-auto z-10 flex flex-col justify-between">
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-3 border-b border-gray-100">
                <span className="font-bold text-base text-gray-900">تصفية المنتجات</span>
                <button onClick={() => setMobileFilterOpen(false)} className="p-1 text-gray-500">
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* اختيار القسم بالجوال */}
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-2">القسم</label>
                <select
                  value={selectedCategory}
                  onChange={(e) => {
                    setSelectedCategory(e.target.value);
                    if (e.target.value === 'all') setSearchParams({});
                    else setSearchParams({ category: e.target.value });
                  }}
                  className="w-full text-xs p-2.5 border border-gray-200 rounded-xl bg-gray-50 font-bold"
                >
                  <option value="all">كافة الأقسام</option>
                  {CATEGORIES.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>

              {/* فلاتر إضافية */}
              <div className="space-y-3">
                <label className="flex items-center gap-2 text-xs">
                  <input
                    type="checkbox"
                    checked={onSaleOnly}
                    onChange={(e) => setOnSaleOnly(e.target.checked)}
                    className="w-4 h-4 text-brand-700 rounded"
                  />
                  <span>عروض التوفير فقط</span>
                </label>
                <label className="flex items-center gap-2 text-xs">
                  <input
                    type="checkbox"
                    checked={inStockOnly}
                    onChange={(e) => setInStockOnly(e.target.checked)}
                    className="w-4 h-4 text-brand-700 rounded"
                  />
                  <span>المتوفر فقط</span>
                </label>
              </div>
            </div>

            <button
              onClick={() => setMobileFilterOpen(false)}
              className="w-full bg-brand-700 text-white font-bold py-3 rounded-xl text-xs mt-6"
            >
              عرض النتائج ({products.length})
            </button>
          </div>
        </div>
      )}

    </div>
  );
};