import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ShoppingCart, Heart, User, Menu, X, ShoppingBag } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { CATEGORIES } from '../../data/categories';
import { formatPrice } from '../../utils/formatters';

export const Header = ({ onToggleMobileMenu }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const { totalItemsCount, subtotal } = useCart();
  const { wishlistCount } = useWishlist();
  const navigate = useNavigate();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (!searchQuery.trim() && selectedCategory === 'all') return;
    
    const params = new URLSearchParams();
    if (searchQuery.trim()) params.append('q', searchQuery.trim());
    if (selectedCategory !== 'all') params.append('category', selectedCategory);
    
    navigate(`/search?${params.toString()}`);
  };

  return (
    <header className="bg-white border-b border-gray-100 shadow-sm sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 py-3.5 flex items-center justify-between gap-4">
        
        {/* زر القائمة للشاشات الصغيرة وشعار باتيك */}
        <div className="flex items-center gap-3">
          <button
            onClick={onToggleMobileMenu}
            className="md:hidden p-2 rounded-lg text-gray-600 hover:text-brand-700 hover:bg-gray-100 focus:outline-none"
            aria-label="القائمة الرئيسية"
          >
            <Menu className="w-6 h-6" />
          </button>

          {/* شعار باتيك للتسوق */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-xl bg-brand-700 text-white flex items-center justify-center shadow-md group-hover:bg-brand-800 transition-colors">
              <ShoppingBag className="w-6 h-6" />
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-black tracking-tight text-brand-900 group-hover:text-brand-700 transition-colors">
                بَاتِيك
              </span>
              <span className="text-[10px] text-gray-500 font-semibold tracking-wider">
                للتسوق • الحديدة
              </span>
            </div>
          </Link>
        </div>

        {/* شريط البحث المطور مع اختيار القسم */}
        <form
          onSubmit={handleSearchSubmit}
          className="hidden md:flex flex-1 max-w-2xl items-center border-2 border-brand-700/80 rounded-full overflow-hidden bg-gray-50 focus-within:bg-white focus-within:border-brand-600 transition-all shadow-sm"
        >
          {/* اختيار التصنيف من داخل شريط البحث */}
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="bg-transparent text-gray-700 text-xs font-semibold px-3 py-2.5 border-l border-gray-200 focus:outline-none cursor-pointer"
          >
            <option value="all">كافة الأقسام</option>
            {CATEGORIES.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>

          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="ابحث عن منتج، مستلزمات كيك، شاي، شوكولاتة..."
            className="w-full px-4 py-2 text-sm bg-transparent focus:outline-none text-gray-800 placeholder-gray-400"
          />

          <button
            type="submit"
            className="bg-brand-700 hover:bg-brand-800 text-white px-5 py-2.5 flex items-center justify-center transition-colors font-medium text-sm"
            aria-label="بحث"
          >
            <Search className="w-4 h-4" />
          </button>
        </form>

        {/* أيقونات الإجراءات (حسابي، المفضلة، سلة التسوق) */}
        <div className="flex items-center gap-2 sm:gap-4">
          
          {/* الحساب */}
          <Link
            to="/login"
            className="flex items-center gap-1.5 p-2 rounded-xl text-gray-700 hover:text-brand-700 hover:bg-brand-50 transition-colors"
            title="تسجيل الدخول / حسابي"
          >
            <User className="w-5 h-5" />
            <span className="hidden lg:inline text-xs font-bold">حسابي</span>
          </Link>

          {/* المفضلة مع شارة العداد */}
          <Link
            to="/wishlist"
            className="relative p-2 rounded-xl text-gray-700 hover:text-rose-600 hover:bg-rose-50 transition-colors"
            title="قائمة المفضلة"
          >
            <Heart className="w-5 h-5" />
            {wishlistCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-rose-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center shadow">
                {wishlistCount}
              </span>
            )}
          </Link>

          {/* سلة التسوق مع العداد وإجمالي السعر */}
          <Link
            to="/cart"
            className="flex items-center gap-2.5 bg-brand-50 hover:bg-brand-100 text-brand-900 px-3 py-2 rounded-xl border border-brand-200 transition-all shadow-sm"
            title="سلة التسوق"
          >
            <div className="relative">
              <ShoppingCart className="w-5 h-5 text-brand-700" />
              {totalItemsCount > 0 && (
                <span className="absolute -top-2 -right-2 w-5 h-5 bg-accent-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center shadow">
                  {totalItemsCount}
                </span>
              )}
            </div>
            <div className="hidden sm:flex flex-col text-right">
              <span className="text-[10px] text-gray-500 font-medium">سلة المشتريات</span>
              <span className="text-xs font-bold text-brand-900">{formatPrice(subtotal)}</span>
            </div>
          </Link>

        </div>
      </div>

      {/* شريط البحث للجوال أسفل الهيدر مباشرة */}
      <div className="md:hidden px-4 pb-3">
        <form onSubmit={handleSearchSubmit} className="flex items-center border border-gray-300 rounded-full bg-gray-50 overflow-hidden">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="ابحث عن منتج أو مستلزمات كيك..."
            className="w-full px-4 py-2 text-xs bg-transparent focus:outline-none"
          />
          <button type="submit" className="bg-brand-700 text-white px-4 py-2 text-xs font-medium">
            <Search className="w-4 h-4" />
          </button>
        </form>
      </div>
    </header>
  );
};