import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { X, ShoppingBag, LayoutGrid, Tag, Info, PhoneCall, Heart, User, ExternalLink, MapPin } from 'lucide-react';
import { STORE_INFO, getWhatsAppLink } from '../../data/storeInfo';
import { CATEGORIES } from '../../data/categories';

export const MobileMenu = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 md:hidden flex">
      {/* خلفية معتمة */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* لوحة القائمة الجانبية */}
      <div className="relative w-4/5 max-w-xs bg-white h-full shadow-2xl flex flex-col z-10 overflow-y-auto">
        
        {/* رأس القائمة */}
        <div className="bg-brand-900 text-white p-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-brand-700 flex items-center justify-center">
              <ShoppingBag className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-lg">باتيك للتسوق</span>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-gray-300 hover:text-white hover:bg-brand-800"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* روابط التنقل الرئيسية */}
        <div className="p-4 border-b border-gray-100 space-y-1 text-sm font-medium">
          <NavLink
            to="/"
            onClick={onClose}
            className={({ isActive }) =>
              `flex items-center gap-3 p-2.5 rounded-xl ${
                isActive ? 'bg-brand-50 text-brand-800 font-bold' : 'text-gray-700 hover:bg-gray-50'
              }`
            }
          >
            <span>الرئيسية</span>
          </NavLink>

          <NavLink
            to="/products"
            onClick={onClose}
            className={({ isActive }) =>
              `flex items-center gap-3 p-2.5 rounded-xl ${
                isActive ? 'bg-brand-50 text-brand-800 font-bold' : 'text-gray-700 hover:bg-gray-50'
              }`
            }
          >
            <ShoppingBag className="w-4 h-4 text-brand-600" />
            <span>جميع المنتجات</span>
          </NavLink>

          <NavLink
            to="/categories"
            onClick={onClose}
            className={({ isActive }) =>
              `flex items-center gap-3 p-2.5 rounded-xl ${
                isActive ? 'bg-brand-50 text-brand-800 font-bold' : 'text-gray-700 hover:bg-gray-50'
              }`
            }
          >
            <LayoutGrid className="w-4 h-4 text-brand-600" />
            <span>الأقسام والتصنيفات</span>
          </NavLink>

          <NavLink
            to="/products?category=cake-supplies"
            onClick={onClose}
            className="flex items-center justify-between p-2.5 rounded-xl text-gray-700 hover:bg-gray-50"
          >
            <span className="text-rose-700 font-bold">مستلزمات الكيك والحلويات</span>
            <span className="bg-rose-100 text-rose-700 text-[10px] px-2 py-0.5 rounded-full font-bold">
              مميز
            </span>
          </NavLink>

          <NavLink
            to="/products?filter=sale"
            onClick={onClose}
            className="flex items-center justify-between p-2.5 rounded-xl text-gray-700 hover:bg-gray-50"
          >
            <div className="flex items-center gap-3">
              <Tag className="w-4 h-4 text-accent-600" />
              <span>عروض التوفير</span>
            </div>
            <span className="bg-accent-100 text-accent-800 text-[10px] px-2 py-0.5 rounded-full font-bold">
              تخفيضات
            </span>
          </NavLink>

          <NavLink
            to="/wishlist"
            onClick={onClose}
            className="flex items-center gap-3 p-2.5 rounded-xl text-gray-700 hover:bg-gray-50"
          >
            <Heart className="w-4 h-4 text-rose-500" />
            <span>قائمة المفضلة</span>
          </NavLink>

          <NavLink
            to="/login"
            onClick={onClose}
            className="flex items-center gap-3 p-2.5 rounded-xl text-gray-700 hover:bg-gray-50"
          >
            <User className="w-4 h-4 text-blue-500" />
            <span>تسجيل الدخول / حسابي</span>
          </NavLink>
        </div>

        {/* قائمة الأقسام المختصرة */}
        <div className="p-4 border-b border-gray-100">
          <p className="text-xs font-bold text-gray-400 mb-2 uppercase tracking-wider">
            أبرز الأقسام
          </p>
          <div className="space-y-1">
            {CATEGORIES.slice(0, 5).map((cat) => (
              <Link
                key={cat.id}
                to={`/products?category=${cat.id}`}
                onClick={onClose}
                className="block py-1.5 px-2 text-xs text-gray-600 hover:text-brand-700"
              >
                {cat.name}
              </Link>
            ))}
          </div>
        </div>

        {/* تذييل القائمة */}
        <div className="mt-auto p-4 bg-gray-50 space-y-3 text-xs">
          <div className="flex items-center gap-2 text-gray-500">
            <MapPin className="w-3.5 h-3.5 text-brand-600" />
            <span>{STORE_INFO.address}</span>
          </div>
          <a
            href={getWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full py-2 bg-emerald-600 text-white rounded-xl font-bold"
          >
            <span>محادثة واتساب سريعة</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

      </div>
    </div>
  );
};