import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export const CategoryCard = ({ category }) => {
  return (
    <Link
      to={`/products?category=${category.id}`}
      className="group relative rounded-2xl overflow-hidden aspect-[4/3] bg-gray-900 shadow-sm hover:shadow-lg transition-all duration-300 block"
    >
      {/* صورة الخلفية */}
      <img
        src={category.image}
        alt={category.name}
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 opacity-80 group-hover:opacity-70"
      />

      {/* التدرج اللوني فوق الصورة */}
      <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/40 to-transparent" />

      {/* شارة مميزة إن وجدت */}
      {category.badge && (
        <span className="absolute top-3 right-3 bg-accent-500 text-gray-950 text-[10px] font-black px-2 py-0.5 rounded-full shadow">
          {category.badge}
        </span>
      )}

      {/* نصوص القسم والأيقونة */}
      <div className="absolute bottom-0 inset-x-0 p-4 text-white">
        <h3 className="font-black text-base sm:text-lg mb-1 group-hover:text-accent-300 transition-colors">
          {category.name}
        </h3>
        <p className="text-xs text-gray-300 line-clamp-1 mb-2 font-normal">
          {category.description}
        </p>
        <div className="flex items-center gap-1 text-[11px] font-bold text-accent-400 group-hover:translate-x-[-4px] transition-transform">
          <span>تسوق القسم</span>
          <ArrowLeft className="w-3.5 h-3.5" />
        </div>
      </div>
    </Link>
  );
};