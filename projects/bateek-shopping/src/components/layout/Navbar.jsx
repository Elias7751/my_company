import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutGrid, Sparkles, Tag, ShoppingBag, Info, PhoneCall } from 'lucide-react';

export const Navbar = () => {
  const links = [
    { to: '/', label: 'الرئيسية' },
    { to: '/products', label: 'جميع المنتجات', icon: ShoppingBag },
    { to: '/categories', label: 'الأقسام والتصنيفات', icon: LayoutGrid },
    { to: '/products?category=cake-supplies', label: 'مستلزمات الكيك والحلويات', badge: 'رائج' },
    { to: '/products?filter=sale', label: 'العروض والتخفيضات', icon: Tag, isHot: true },
    { to: '/about', label: 'من نحن', icon: Info },
    { to: '/contact', label: 'اتصل بنا', icon: PhoneCall },
  ];

  return (
    <nav className="hidden md:block bg-brand-800 text-white shadow-inner">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between text-sm font-medium">
        <div className="flex items-center gap-1">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `flex items-center gap-1.5 px-3.5 py-2.5 rounded-md transition-colors relative ${
                  isActive
                    ? 'bg-brand-950 text-accent-400 font-bold'
                    : 'text-gray-100 hover:bg-brand-700 hover:text-white'
                }`
              }
            >
              {link.icon && <link.icon className="w-4 h-4" />}
              <span>{link.label}</span>
              {link.badge && (
                <span className="bg-rose-500 text-white text-[10px] px-1.5 py-0.2 rounded-full font-bold">
                  {link.badge}
                </span>
              )}
              {link.isHot && (
                <span className="bg-accent-500 text-brand-950 text-[10px] px-1.5 py-0.2 rounded-full font-bold animate-pulse">
                  خصم
                </span>
              )}
            </NavLink>
          ))}
        </div>

        {/* شارة الضمان والخدمة */}
        <div className="hidden lg:flex items-center gap-1.5 text-xs text-brand-200">
          <Sparkles className="w-3.5 h-3.5 text-accent-400" />
          <span>منتجات طازجة ومضمونة 100% في الحديدة</span>
        </div>
      </div>
    </nav>
  );
};