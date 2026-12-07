import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingCart, Star, Check } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { formatPrice } from '../../utils/formatters';

export const ProductCard = ({ product }) => {
  const { addToCart, cart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const isFavorite = isInWishlist(product.id);
  const cartItem = cart.find((item) => item.id === product.id);
  const inCartQty = cartItem ? cartItem.quantity : 0;

  const isOutOfStock = product.stock <= 0;

  return (
    <div className="group bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col overflow-hidden relative">
      
      {/* صورة المنتج والشارات وزر المفضلة */}
      <div className="relative aspect-square overflow-hidden bg-gray-50">
        <Link to={`/products/${product.id}`} className="block w-full h-full">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
            onError={(e) => {
              // بديل عند فشل تحميل الصورة
              e.target.src = 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=600&q=80';
            }}
          />
        </Link>

        {/* شارة الخصم أو المميز */}
        <div className="absolute top-2.5 right-2.5 flex flex-col gap-1 z-10 pointer-events-none">
          {product.discountPercentage > 0 && (
            <span className="bg-rose-600 text-white text-[10px] font-black px-2 py-0.5 rounded-full shadow-sm">
              خصم {product.discountPercentage}%
            </span>
          )}
          {product.isBestSeller && (
            <span className="bg-amber-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm">
              الأكثر مبيعاً
            </span>
          )}
        </div>

        {/* زر المفضلة العائم على الصورة */}
        <button
          onClick={(e) => {
            e.preventDefault();
            toggleWishlist(product);
          }}
          aria-label="إضافة للمفضلة"
          className={`absolute top-2.5 left-2.5 w-8 h-8 rounded-full flex items-center justify-center transition-all z-10 shadow-sm ${
            isFavorite
              ? 'bg-rose-50 text-rose-600'
              : 'bg-white/90 text-gray-400 hover:text-rose-500 hover:bg-white'
          }`}
        >
          <Heart className={`w-4 h-4 ${isFavorite ? 'fill-rose-500' : ''}`} />
        </button>

        {/* شارة نفاد الكمية */}
        {isOutOfStock && (
          <div className="absolute inset-0 bg-black/50 backdrop-blur-[1px] flex items-center justify-center z-10">
            <span className="bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full">
              نفدت الكمية
            </span>
          </div>
        )}
      </div>

      {/* تفاصيل المنتج */}
      <div className="p-4 flex flex-col flex-1 justify-between gap-3">
        
        <div>
          {/* تقييم النجوم والوحدة */}
          <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
            <div className="flex items-center gap-1 text-amber-500 font-semibold">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span>{product.rating || '4.8'}</span>
              <span className="text-gray-400 text-[10px]">({product.reviewsCount || 20})</span>
            </div>
            {product.unit && (
              <span className="text-[11px] bg-gray-100 text-gray-600 px-2 py-0.5 rounded-md font-medium">
                {product.unit}
              </span>
            )}
          </div>

          {/* اسم المنتج */}
          <Link
            to={`/products/${product.id}`}
            className="block text-sm font-bold text-gray-800 hover:text-brand-700 transition-colors line-clamp-2 leading-snug"
            title={product.name}
          >
            {product.name}
          </Link>
        </div>

        {/* السعر وزر الإضافة للسلة */}
        <div>
          <div className="flex items-baseline gap-2 mb-3">
            <span className="text-base font-black text-brand-800">
              {formatPrice(product.price)}
            </span>
            {product.oldPrice && product.oldPrice > product.price && (
              <span className="text-xs text-gray-400 line-through">
                {formatPrice(product.oldPrice)}
              </span>
            )}
          </div>

          {/* زر إضافة للسلة */}
          <button
            onClick={() => addToCart(product, 1)}
            disabled={isOutOfStock}
            className={`w-full py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all ${
              isOutOfStock
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : inCartQty > 0
                ? 'bg-brand-100 text-brand-800 hover:bg-brand-200 border border-brand-300'
                : 'bg-brand-700 hover:bg-brand-800 text-white shadow-sm hover:shadow'
            }`}
          >
            {inCartQty > 0 ? (
              <>
                <Check className="w-4 h-4 text-brand-700" />
                <span>في السلة ({inCartQty}) • إضافة المزيد</span>
              </>
            ) : (
              <>
                <ShoppingCart className="w-4 h-4" />
                <span>أضف للسلة</span>
              </>
            )}
          </button>
        </div>

      </div>
    </div>
  );
};