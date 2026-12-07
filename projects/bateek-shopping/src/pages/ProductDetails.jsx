import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  Heart, ShoppingCart, Star, ShieldCheck, Truck, RotateCcw, 
  Check, Plus, Minus, Share2, MessageCircle 
} from 'lucide-react';
import { productsService } from '../services/productsService';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { ProductCard } from '../components/products/ProductCard';
import { formatPrice } from '../utils/formatters';
import { STORE_INFO, getWhatsAppLink } from '../data/storeInfo';
import { CATEGORIES } from '../data/categories';

export const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);

  const { addToCart, cart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  useEffect(() => {
    const loadProduct = async () => {
      setLoading(true);
      try {
        const res = await productsService.getProductById(id);
        if (res.success) {
          setProduct(res.data);
          // جلب منتجات ذات صلة
          const relRes = await productsService.getRelatedProducts(res.data.categoryId, res.data.id, 4);
          if (relRes.success) setRelated(relRes.data);
        }
      } catch (err) {
        console.error('Error fetching product', err);
      } finally {
        setLoading(false);
      }
    };

    loadProduct();
    setQuantity(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12 text-center">
        <div className="w-10 h-10 border-4 border-brand-700 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-sm text-gray-500 font-bold">جاري تحميل تفاصيل المنتج...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-black text-gray-900 mb-2">عذراً، هذا المنتج غير متوفر</h2>
        <p className="text-xs text-gray-500 mb-6">ربما تم حذف المنتج أو أن الرابط غير صحيح.</p>
        <Link to="/products" className="bg-brand-700 text-white px-6 py-2.5 rounded-xl text-xs font-bold">
          العودة للمنتجات
        </Link>
      </div>
    );
  }

  const categoryObj = CATEGORIES.find(c => c.id === product.categoryId);
  const isFavorite = isInWishlist(product.id);
  const cartItem = cart.find(item => item.id === product.id);
  const inCartQty = cartItem ? cartItem.quantity : 0;

  const handleAddToCart = () => {
    addToCart(product, quantity);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-12">
      
      {/* مسار الصفحة */}
      <Breadcrumbs
        items={[
          { label: 'جميع المنتجات', to: '/products' },
          ...(categoryObj ? [{ label: categoryObj.name, to: `/products?category=${categoryObj.id}` }] : []),
          { label: product.name }
        ]}
      />

      {/* تفاصيل المنتج الأساسية */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-sm">
        
        {/* صورة المنتج */}
        <div className="lg:col-span-5 relative">
          <div className="aspect-square rounded-2xl overflow-hidden bg-gray-50 border border-gray-100 relative shadow-inner">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover object-center"
            />
            {product.discountPercentage > 0 && (
              <span className="absolute top-4 right-4 bg-rose-600 text-white text-xs font-black px-3 py-1 rounded-full shadow">
                خصم {product.discountPercentage}%
              </span>
            )}
          </div>
        </div>

        {/* معلومات ومواصفات المنتج وإجراء الشراء */}
        <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
          
          <div className="space-y-3">
            
            <div className="flex items-center justify-between">
              {categoryObj && (
                <Link
                  to={`/products?category=${categoryObj.id}`}
                  className="text-xs font-bold text-brand-700 bg-brand-50 hover:bg-brand-100 px-3 py-1 rounded-lg transition-colors"
                >
                  {categoryObj.name}
                </Link>
              )}

              {/* زر المفضلة */}
              <button
                onClick={() => toggleWishlist(product)}
                className={`flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-xl border transition-colors ${
                  isFavorite
                    ? 'border-rose-200 bg-rose-50 text-rose-600'
                    : 'border-gray-200 text-gray-500 hover:text-rose-500 hover:bg-gray-50'
                }`}
              >
                <Heart className={`w-4 h-4 ${isFavorite ? 'fill-rose-500' : ''}`} />
                <span>{isFavorite ? 'في المفضلة' : 'إضافة للمفضلة'}</span>
              </button>
            </div>

            <h1 className="text-xl sm:text-3xl font-black text-gray-900 leading-snug">
              {product.name}
            </h1>

            {/* التقييم ورقم المنتج */}
            <div className="flex items-center gap-4 text-xs text-gray-500">
              <div className="flex items-center gap-1 text-amber-500 font-bold">
                <Star className="w-4 h-4 fill-amber-400" />
                <span>{product.rating || '4.8'}</span>
                <span className="text-gray-400">({product.reviewsCount || 25} تقييماً)</span>
              </div>
              <span>•</span>
              <span className="text-gray-400">كود الصنف: {product.id}</span>
              <span>•</span>
              <span className="text-emerald-700 font-bold">متوفر في مستودع الحديدة</span>
            </div>

            {/* السعر والخصم */}
            <div className="pt-2 flex items-baseline gap-3">
              <span className="text-2xl sm:text-3xl font-black text-brand-800">
                {formatPrice(product.price)}
              </span>
              {product.oldPrice && product.oldPrice > product.price && (
                <>
                  <span className="text-sm sm:text-base text-gray-400 line-through">
                    {formatPrice(product.oldPrice)}
                  </span>
                  <span className="text-xs font-bold text-rose-600 bg-rose-50 px-2 py-0.5 rounded-md">
                    وفر {formatPrice(product.oldPrice - product.price)}
                  </span>
                </>
              )}
            </div>

            {/* الوحدة */}
            {product.unit && (
              <p className="text-xs text-gray-500">
                <span className="font-bold text-gray-700">سعة العبوة / الوحدة: </span>
                {product.unit}
              </p>
            )}

            {/* الوصف */}
            <p className="text-sm text-gray-600 leading-relaxed pt-2">
              {product.description}
            </p>

          </div>

          {/* عداد الكمية وأزرار إضافة للسلة والواتساب */}
          <div className="space-y-4 pt-4 border-t border-gray-100">
            
            <div className="flex flex-wrap items-center gap-4">
              
              {/* محدد الكمية */}
              <div className="flex items-center border border-gray-200 rounded-xl bg-gray-50 p-1">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-8 h-8 flex items-center justify-center text-gray-600 hover:bg-white rounded-lg transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-12 text-center font-bold text-sm text-gray-800">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity((q) => Math.min(product.stock || 50, q + 1))}
                  className="w-8 h-8 flex items-center justify-center text-gray-600 hover:bg-white rounded-lg transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              {/* زر إضافة للسلة */}
              <button
                onClick={handleAddToCart}
                disabled={product.stock <= 0}
                className="flex-1 min-w-[200px] bg-brand-700 hover:bg-brand-800 text-white font-black py-3 px-6 rounded-2xl flex items-center justify-center gap-2 shadow-lg transition-all"
              >
                <ShoppingCart className="w-5 h-5" />
                <span>إضافة إلى السلة ({formatPrice(product.price * quantity)})</span>
              </button>

              {/* زر الطلب المباشر عبر واتساب لهذا الصنف */}
              <a
                href={getWhatsAppLink(`مرحباً باتيك، أود طلب المنتج: "${product.name}" - الكمية: ${quantity}`)}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold p-3 rounded-2xl flex items-center justify-center gap-2 text-xs shadow"
                title="طلب عبر واتساب"
              >
                <MessageCircle className="w-5 h-5" />
                <span className="hidden sm:inline">طلب واتساب</span>
              </a>

            </div>

            {inCartQty > 0 && (
              <p className="text-xs font-bold text-brand-700 bg-brand-50 p-2.5 rounded-xl flex items-center gap-2">
                <Check className="w-4 h-4" />
                <span>لديك حالياً {inCartQty} من هذا المنتج في سلة التسوق.</span>
              </p>
            )}

            {/* مميزات التوصيل والضمان */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 text-xs text-gray-600">
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-gray-50">
                <Truck className="w-4 h-4 text-brand-600 shrink-0" />
                <span>توصيل فوري داخل الحديدة</span>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-gray-50">
                <ShieldCheck className="w-4 h-4 text-brand-600 shrink-0" />
                <span>منتج أصلي ومضمون 100%</span>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-gray-50">
                <RotateCcw className="w-4 h-4 text-brand-600 shrink-0" />
                <span>دفع آمن عند الاستلام</span>
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* منتجات ذات صلة من نفس القسم */}
      {related.length > 0 && (
        <section className="space-y-6">
          <h2 className="text-xl sm:text-2xl font-black text-gray-900">
            منتجات ذات صلة قد تعجبك
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
            {related.map((relProduct) => (
              <ProductCard key={relProduct.id} product={relProduct} />
            ))}
          </div>
        </section>
      )}

    </div>
  );
};