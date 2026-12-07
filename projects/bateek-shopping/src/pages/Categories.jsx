import React from 'react';
import { CATEGORIES } from '../data/categories';
import { CategoryCard } from '../components/products/CategoryCard';
import { Breadcrumbs } from '../components/common/Breadcrumbs';

export const Categories = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-8">
      
      <Breadcrumbs items={[{ label: 'الأقسام والتصنيفات' }]} />

      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-gray-900">
          أقسام وتصنيفات متجر باتيك
        </h1>
        <p className="text-xs sm:text-sm text-gray-500 mt-1 max-w-2xl">
          تصفح كافة الأقسام الرئيسية والفرعية المتوفرة في سوبر ماركت باتيك بالحديدة، من المواد الغذائية الأساسية وحتى أدوات ومستلزمات الكيك والحلويات.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {CATEGORIES.map((category) => (
          <CategoryCard key={category.id} category={category} />
        ))}
      </div>

    </div>
  );
};