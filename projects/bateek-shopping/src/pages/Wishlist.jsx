import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, ArrowLeft, Trash2 } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { formatPrice } from '../utils/formatters';

export const Wishlist = () => {
  const { wishlist, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  if (wishlist.length === 0) {
    return (
      <div className="max-w-md mx-auto px-4 py-16 text-center space-y-4">
        <div className="w-16 h-16 bg-rose-50 text-rose-500 rounded-full flex items-center justify-center mx-auto">
          <Heart className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-black text-gray-900">قائمة المفضلة فارغة</h2>
        <p className="text-xs text-gray-500">
          لم تقم بحفظ أي منتجات في مفضلتك بعد. انقر على رمز القلب على أي منتج لحفظه هنا والرجوع إليه لاحقاً!
        </p>
        <Link
          to="/products"
          className="inline-flex items-center gap-2 bg-brand-700 text-white text-xs font-bold px-6 py-2.5 rounded-xl shadow"
        >
          <span>تصفح المنتجات</span>
          <ArrowLeft className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-8">
      
      <Breadcrumbs items={[{ label: 'قائمة المفضلة' }]} />

      <div className="flex items-center justify-between pb-4 border-b border-gray-200">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-gray-900">قائمة المفضلة</h1>
          <p className="text-xs text-gray-500 mt-1">لديك {wishlist.length} منتجات محفوظة</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {wishlist.map((product) => (
          <div key={product.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="aspect-square rounded-xl overflow-hidden bg-gray-50 relative">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={() => removeFromWishlist(product.id)}
                  className="absolute top-2 left-2 p-1.5 bg-white/90 text-rose-600 rounded-full hover:bg-white shadow"
                  title="حذف من المفضلة"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div>
                <Link
                  to={`/products/${product.id}`}
                  className="font-bold text-xs sm:text-sm text-gray-900 hover:text-brand-700 line-clamp-2"
                >
                  {product.name}
                </Link>
                <div className="text-sm font-black text-brand-800 mt-2">
                  {formatPrice(product.price)}
                </div>
              </div>
            </div>

            <div className="pt-4">
              <button
                onClick={() => {
                  addToCart(product, 1);
                  removeFromWishlist(product.id);
                }}
                className="w-full py-2.5 bg-brand-700 hover:bg-brand-800 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-colors shadow"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>نقل إلى السلة</span>
              </button>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};