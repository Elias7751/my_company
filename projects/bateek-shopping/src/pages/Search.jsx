import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search as SearchIcon, ArrowLeft } from 'lucide-react';
import { productsService } from '../services/productsService';
import { ProductCard } from '../components/products/ProductCard';
import { Breadcrumbs } from '../components/common/Breadcrumbs';

export const Search = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const category = searchParams.get('category') || 'all';

  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const performSearch = async () => {
      setLoading(true);
      try {
        const res = await productsService.getProducts({
          search: query,
          category: category !== 'all' ? category : undefined
        });
        if (res.success) {
          setResults(res.data);
        }
      } catch (err) {
        console.error('Search error', err);
      } finally {
        setLoading(false);
      }
    };

    performSearch();
  }, [query, category]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-8">
      
      <Breadcrumbs items={[{ label: 'نتائج البحث' }]} />

      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-gray-900">
          نتائج البحث {query && <span>عن: "{query}"</span>}
        </h1>
        <p className="text-xs text-gray-500 mt-1">
          تم العثور على {results.length} نتيجة مطابقة
        </p>
      </div>

      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="bg-gray-100 animate-pulse rounded-2xl aspect-[3/4]" />
          ))}
        </div>
      ) : results.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 sm:gap-6">
          {results.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-white rounded-3xl border border-gray-100 p-8 space-y-4">
          <div className="w-16 h-16 bg-gray-50 text-gray-400 rounded-full flex items-center justify-center mx-auto">
            <SearchIcon className="w-8 h-8" />
          </div>
          <h2 className="text-lg font-bold text-gray-900">لا توجد نتائج مطابقة لبحثك</h2>
          <p className="text-xs text-gray-500 max-w-sm mx-auto">
            تأكد من كتابة الكلمات بشكل صحيح أو ابحث بكلمات عامة مثل (كيك، شوكولاتة، أرز، زيت).
          </p>
        </div>
      )}

    </div>
  );
};