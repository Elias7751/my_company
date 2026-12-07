import React from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft, Truck, AlertCircle } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { formatPrice } from '../utils/formatters';
import { STORE_INFO } from '../data/storeInfo';

export const Cart = () => {
  const { 
    cart, 
    updateQuantity, 
    removeFromCart, 
    clearCart, 
    subtotal, 
    deliveryFee, 
    finalTotal,
    freeDeliveryThreshold 
  } = useCart();

  const isFreeDelivery = subtotal >= freeDeliveryThreshold;
  const remainingForFreeDelivery = Math.max(0, freeDeliveryThreshold - subtotal);
  const freeDeliveryProgress = Math.min(100, Math.round((subtotal / freeDeliveryThreshold) * 100));

  if (cart.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center space-y-6">
        <div className="w-20 h-20 bg-brand-50 text-brand-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
          <ShoppingBag className="w-10 h-10" />
        </div>
        <h2 className="text-2xl sm:text-3xl font-black text-gray-900">سلة التسوق فارغة حالياً</h2>
        <p className="text-xs sm:text-sm text-gray-500 max-w-md mx-auto">
          لم تقم بإضافة أي منتجات بعد. استكشف أقسام متجر باتيك المميزة وأضف أفضل المواد الغذائية ومستلزمات الكيك لسلتك!
        </p>
        <Link
          to="/products"
          className="inline-flex items-center gap-2 bg-brand-700 hover:bg-brand-800 text-white font-bold text-xs sm:text-sm px-7 py-3 rounded-2xl shadow-lg transition-all"
        >
          <span>ابدأ التسوق الآن</span>
          <ArrowLeft className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-8">
      
      <Breadcrumbs items={[{ label: 'سلة المشتريات' }]} />

      <div className="flex items-center justify-between pb-4 border-b border-gray-200">
        <h1 className="text-2xl sm:text-3xl font-black text-gray-900">سلة التسوق</h1>
        <button
          onClick={clearCart}
          className="text-xs font-bold text-rose-600 hover:text-rose-700 hover:underline"
        >
          تفريغ السلة بالكامل
        </button>
      </div>

      {/* شريط تقدم التوصيل المجاني */}
      <div className="bg-brand-50 border border-brand-200 rounded-2xl p-4 space-y-2">
        <div className="flex items-center justify-between text-xs font-bold text-brand-900">
          <div className="flex items-center gap-1.5">
            <Truck className="w-4 h-4 text-brand-700" />
            {isFreeDelivery ? (
              <span>تهانينا! لقد حصلت على توصيل مجاني لطلبك في الحديدة 🎉</span>
            ) : (
              <span>أضف بـ {formatPrice(remainingForFreeDelivery)} إضافية للحصول على توصيل مجاني!</span>
            )}
          </div>
          <span>{freeDeliveryProgress}%</span>
        </div>
        <div className="w-full bg-brand-200 h-2 rounded-full overflow-hidden">
          <div
            className="bg-brand-700 h-full transition-all duration-500 rounded-full"
            style={{ width: `${freeDeliveryProgress}%` }}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* قائمة منتجات السلة */}
        <div className="lg:col-span-8 bg-white rounded-3xl border border-gray-100 shadow-sm p-4 sm:p-6 divide-y divide-gray-100">
          {cart.map((item) => (
            <div key={item.id} className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row items-center justify-between gap-4">
              
              {/* صورة واسم وسعر الصنف */}
              <div className="flex items-center gap-4 w-full sm:w-auto">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-16 sm:w-20 sm:h-20 object-cover rounded-2xl bg-gray-50 border shrink-0"
                />
                <div className="space-y-1">
                  <Link
                    to={`/products/${item.id}`}
                    className="font-bold text-xs sm:text-sm text-gray-800 hover:text-brand-700 line-clamp-1"
                  >
                    {item.name}
                  </Link>
                  <p className="text-xs text-brand-700 font-bold">
                    {formatPrice(item.price)}
                  </p>
                  {item.unit && (
                    <span className="text-[10px] text-gray-400 block">{item.unit}</span>
                  )}
                </div>
              </div>

              {/* أزرار زيادة ونقصان الكمية وحذف المنتج */}
              <div className="flex items-center justify-between w-full sm:w-auto gap-6">
                
                {/* محدد الكمية */}
                <div className="flex items-center border border-gray-200 rounded-xl bg-gray-50 p-1">
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="w-7 h-7 flex items-center justify-center text-gray-600 hover:bg-white rounded-lg transition-colors"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-9 text-center font-bold text-xs text-gray-800">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="w-7 h-7 flex items-center justify-center text-gray-600 hover:bg-white rounded-lg transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* إجمالي الصنف */}
                <div className="text-left font-black text-xs sm:text-sm text-gray-900 min-w-[80px]">
                  {formatPrice(item.price * item.quantity)}
                </div>

                {/* زر الحذف */}
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="p-2 text-gray-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-colors"
                  title="حذف من السلة"
                >
                  <Trash2 className="w-4 h-4" />
                </button>

              </div>

            </div>
          ))}
        </div>

        {/* ملخص الطلب والتحويل للدفع */}
        <div className="lg:col-span-4 bg-white rounded-3xl border border-gray-100 shadow-sm p-6 space-y-6 sticky top-24">
          
          <h3 className="font-black text-lg text-gray-900 border-b border-gray-100 pb-3">
            ملخص الطلب
          </h3>

          <div className="space-y-3 text-xs">
            <div className="flex justify-between text-gray-600">
              <span>المجموع الفرعي ({cart.length} أصناف):</span>
              <span className="font-bold text-gray-900">{formatPrice(subtotal)}</span>
            </div>

            <div className="flex justify-between text-gray-600">
              <span>رسوم التوصيل التقديرية (الحديدة):</span>
              <span className="font-bold text-gray-900">
                {deliveryFee === 0 ? (
                  <span className="text-emerald-600 font-black">مجاناً</span>
                ) : (
                  formatPrice(deliveryFee)
                )}
              </span>
            </div>

            <div className="pt-3 border-t border-gray-100 flex justify-between text-base font-black text-brand-900">
              <span>الإجمالي النهائي:</span>
              <span>{formatPrice(finalTotal)}</span>
            </div>
          </div>

          <div className="space-y-3 pt-2">
            <Link
              to="/checkout"
              className="block w-full py-3.5 bg-brand-700 hover:bg-brand-800 text-white text-center font-black text-xs sm:text-sm rounded-2xl shadow-lg transition-all"
            >
              متابعة إتمام الطلب
            </Link>

            <Link
              to="/products"
              className="block w-full py-2.5 bg-gray-50 hover:bg-gray-100 text-gray-700 text-center font-bold text-xs rounded-2xl transition-colors"
            >
              مواصلة التسوق
            </Link>
          </div>

          <div className="bg-amber-50 rounded-xl p-3 text-[11px] text-amber-800 flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <span>الدفع متوفر عند الاستلام نقداً في كافة أحياء الحديدة بعد معاينة المنتجات.</span>
          </div>

        </div>

      </div>

    </div>
  );
};