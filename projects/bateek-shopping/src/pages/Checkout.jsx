import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  CheckCircle2, ShoppingBag, Truck, CreditCard, MessageCircle, 
  MapPin, Phone, User, AlertCircle, ArrowLeft 
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { ordersService } from '../services/ordersService';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { formatPrice } from '../utils/formatters';
import { STORE_INFO, getOrderWhatsAppMessage } from '../data/storeInfo';

export const Checkout = () => {
  const { cart, subtotal, deliveryFee, finalTotal, clearCart } = useCart();
  const navigate = useNavigate();

  // بيانات النموذج
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    city: 'الحديدة',
    neighborhood: 'شارع المطار',
    addressDetails: '',
    notes: '',
    paymentMethod: 'الدفع عند الاستلام (نقدًا)'
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [completedOrder, setCompletedOrder] = useState(null);

  // إذا كانت السلة فارغة ولم يتم إنشاء طلب بعد
  if (cart.length === 0 && !completedOrder) {
    return (
      <div className="max-w-md mx-auto px-4 py-16 text-center space-y-4">
        <h2 className="text-xl font-bold text-gray-800">سلتك فارغة</h2>
        <p className="text-xs text-gray-500">لا يمكنك إتمام الطلب بدون إضافة منتجات أولاً.</p>
        <Link to="/products" className="inline-block bg-brand-700 text-white text-xs font-bold px-6 py-2.5 rounded-xl">
          العودة للتسوق
        </Link>
      </div>
    );
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) {
      newErrors.fullName = 'يرجى إدخال الاسم بالكامل';
    }
    if (!formData.phone.trim()) {
      newErrors.phone = 'يرجى إدخال رقم الهاتف للتواصل';
    } else if (!/^(7\d{8}|0?967\d{9}|\+967\d{9})$/.test(formData.phone.replace(/\s+/g, ''))) {
      newErrors.phone = 'يرجى إدخال رقم يمني صحيح (مثال: 779318871)';
    }
    if (!formData.addressDetails.trim()) {
      newErrors.addressDetails = 'يرجى إدخال تفاصيل العنوان (الشارع، المعلم القريب)';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    try {
      const orderPayload = {
        customerName: formData.fullName,
        phone: formData.phone,
        city: formData.city,
        neighborhood: formData.neighborhood,
        addressDetails: formData.addressDetails,
        notes: formData.notes,
        paymentMethod: formData.paymentMethod,
        items: cart,
        subtotal,
        deliveryFee,
        total: finalTotal
      };

      const res = await ordersService.createOrder(orderPayload);
      if (res.success) {
        setCompletedOrder({
          ...orderPayload,
          orderId: res.orderId
        });
        clearCart(); // تفريغ السلة بعد إتمام الطلب بنجاح
      }
    } catch (err) {
      console.error('Checkout error', err);
    } finally {
      setSubmitting(false);
    }
  };

  // شاشة النجاح عند إتمام الطلب
  if (completedOrder) {
    const whatsappMsg = getOrderWhatsAppMessage(completedOrder);
    const whatsappUrl = `https://wa.me/${STORE_INFO.rawPhone}?text=${encodeURIComponent(whatsappMsg)}`;

    return (
      <div className="max-w-2xl mx-auto px-4 py-12 text-center space-y-6">
        <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
          <CheckCircle2 className="w-10 h-10" />
        </div>

        <div className="space-y-2">
          <span className="bg-brand-100 text-brand-800 text-xs font-black px-3 py-1 rounded-full">
            طلب تجريبي مسجل محلياً
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-gray-900">
            تم استلام طلبك بنجاح!
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 max-w-md mx-auto">
            شكراً لتسوقك من متجر باتيك. رقم طلبك هو: <strong className="text-brand-800">#{completedOrder.orderId}</strong>
          </p>
        </div>

        {/* تفاصيل سريعة للطلب */}
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm text-right space-y-3 text-xs text-gray-700">
          <div className="flex justify-between border-b pb-2">
            <span className="text-gray-500">اسم العميل:</span>
            <span className="font-bold">{completedOrder.customerName}</span>
          </div>
          <div className="flex justify-between border-b pb-2">
            <span className="text-gray-500">رقم الهاتف:</span>
            <span className="font-bold" dir="ltr">{completedOrder.phone}</span>
          </div>
          <div className="flex justify-between border-b pb-2">
            <span className="text-gray-500">العنوان:</span>
            <span className="font-bold">{completedOrder.city} - {completedOrder.neighborhood}</span>
          </div>
          <div className="flex justify-between border-b pb-2">
            <span className="text-gray-500">طريقة الدفع:</span>
            <span className="font-bold">{completedOrder.paymentMethod}</span>
          </div>
          <div className="flex justify-between pt-1 text-sm font-black text-brand-900">
            <span>الإجمالي المستحق:</span>
            <span>{formatPrice(completedOrder.total)}</span>
          </div>
        </div>

        {/* أزرار الإجراءات بعد الطلب */}
        <div className="space-y-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs sm:text-sm py-3.5 px-6 rounded-2xl shadow-lg transition-all"
          >
            <MessageCircle className="w-5 h-5" />
            <span>إرسال تفاصيل الطلب عبر واتساب (+967 779 318 871)</span>
          </a>

          <Link
            to="/products"
            className="w-full inline-block bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold text-xs py-3 rounded-2xl transition-colors"
          >
            العودة إلى متجر باتيك للتسوق
          </Link>
        </div>

        <p className="text-[11px] text-gray-400 bg-gray-50 p-3 rounded-xl">
          {STORE_INFO.disclaimer}
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-8">
      
      <Breadcrumbs
        items={[
          { label: 'سلة المشتريات', to: '/cart' },
          { label: 'إتمام الطلب' }
        ]}
      />

      <h1 className="text-2xl sm:text-3xl font-black text-gray-900">
        إتمام الطلب وبيانات التوصيل
      </h1>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* بيانات العميل والعنوان */}
        <div className="lg:col-span-8 bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-sm space-y-6">
          
          <div>
            <h2 className="text-base font-black text-gray-900 flex items-center gap-2 mb-4">
              <User className="w-5 h-5 text-brand-700" />
              <span>المعلومات الشخصية</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  الاسم بالكامل <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="مثال: محمد أحمد العبسي"
                  className={`w-full text-xs p-3 rounded-xl border ${
                    errors.fullName ? 'border-rose-500 bg-rose-50' : 'border-gray-200 bg-gray-50'
                  } focus:outline-none focus:border-brand-600`}
                />
                {errors.fullName && <p className="text-[11px] text-rose-500 mt-1">{errors.fullName}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  رقم الهاتف (واتساب / اتصال) <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="مثال: 779318871"
                  dir="ltr"
                  className={`w-full text-xs p-3 rounded-xl border text-right ${
                    errors.phone ? 'border-rose-500 bg-rose-50' : 'border-gray-200 bg-gray-50'
                  } focus:outline-none focus:border-brand-600`}
                />
                {errors.phone && <p className="text-[11px] text-rose-500 mt-1">{errors.phone}</p>}
              </div>
            </div>
          </div>

          {/* تفاصيل عنوان التوصيل في الحديدة */}
          <div className="pt-4 border-t border-gray-100">
            <h2 className="text-base font-black text-gray-900 flex items-center gap-2 mb-4">
              <MapPin className="w-5 h-5 text-brand-700" />
              <span>عنوان التوصيل بالحديدة</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">المدينة</label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  readOnly
                  className="w-full text-xs p-3 rounded-xl border border-gray-200 bg-gray-100 font-bold text-gray-600 cursor-not-allowed"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">الحي / المنطقة</label>
                <select
                  name="neighborhood"
                  value={formData.neighborhood}
                  onChange={handleChange}
                  className="w-full text-xs p-3 rounded-xl border border-gray-200 bg-gray-50 font-bold focus:outline-none focus:border-brand-600 cursor-pointer"
                >
                  <option value="شارع المطار">شارع المطار</option>
                  <option value="الحي التجاري">الحي التجاري</option>
                  <option value="شارع جمال">شارع جمال</option>
                  <option value="حي 7 يوليو">حي 7 يوليو</option>
                  <option value="حي الميناء">حي الميناء</option>
                  <option value="حي الحوك">حي الحوك</option>
                  <option value="حي الحليلة">حي الحليلة</option>
                  <option value="شارع صنعاء">شارع صنعاء</option>
                  <option value="أخرى داخل الحديدة">أخرى داخل الحديدة</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">
                تفاصيل الشارع / المعلم القريب <span className="text-rose-500">*</span>
              </label>
              <textarea
                name="addressDetails"
                rows="2"
                value={formData.addressDetails}
                onChange={handleChange}
                placeholder="مثال: بجوار مدرسة النجاح، عمارة الأمل، الدور الثاني"
                className={`w-full text-xs p-3 rounded-xl border ${
                  errors.addressDetails ? 'border-rose-500 bg-rose-50' : 'border-gray-200 bg-gray-50'
                } focus:outline-none focus:border-brand-600`}
              />
              {errors.addressDetails && <p className="text-[11px] text-rose-500 mt-1">{errors.addressDetails}</p>}
            </div>

            <div className="mt-4">
              <label className="block text-xs font-bold text-gray-700 mb-1.5">ملاحظات إضافية على الطلب (اختياري)</label>
              <input
                type="text"
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                placeholder="أوقات التوصيل المفضلة، تعليمات التغليف..."
                className="w-full text-xs p-3 rounded-xl border border-gray-200 bg-gray-50 focus:outline-none"
              />
            </div>
          </div>

          {/* طريقة الدفع */}
          <div className="pt-4 border-t border-gray-100">
            <h2 className="text-base font-black text-gray-900 flex items-center gap-2 mb-4">
              <CreditCard className="w-5 h-5 text-brand-700" />
              <span>طريقة الدفع</span>
            </h2>

            <div className="space-y-3">
              <label className="flex items-center gap-3 p-3.5 border-2 border-brand-600 bg-brand-50/50 rounded-2xl cursor-pointer">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="الدفع عند الاستلام (نقدًا)"
                  checked={formData.paymentMethod === 'الدفع عند الاستلام (نقدًا)'}
                  onChange={handleChange}
                  className="text-brand-700 focus:ring-brand-500"
                />
                <div>
                  <span className="font-bold text-xs text-gray-900 block">الدفع عند الاستلام (Cash on Delivery)</span>
                  <span className="text-[11px] text-gray-500">ادفع نقداً لمندوب التوصيل بعد استلام ومعاينة المنتجات</span>
                </div>
              </label>

              <label className="flex items-center gap-3 p-3.5 border border-gray-200 rounded-2xl cursor-pointer hover:bg-gray-50">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="حوالة محفظة / صرافة (الكريمي / جيب / ون كاش)"
                  checked={formData.paymentMethod === 'حوالة محفظة / صرافة (الكريمي / جيب / ون كاش)'}
                  onChange={handleChange}
                  className="text-brand-700 focus:ring-brand-500"
                />
                <div>
                  <span className="font-bold text-xs text-gray-900 block">حوالة عبر محفظة أو صرافة (الكريمي / جيب)</span>
                  <span className="text-[11px] text-gray-500">سيتم تزويدك برقم الحساب عبر واتساب لتأكيد الإيداع</span>
                </div>
              </label>
            </div>
          </div>

        </div>

        {/* مراجعة الطلب وزر الإرسال */}
        <div className="lg:col-span-4 bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-6 sticky top-24">
          <h3 className="font-black text-lg text-gray-900 border-b pb-3">
            مراجعة الطلب ({cart.length} أصناف)
          </h3>

          <div className="space-y-3 max-h-56 overflow-y-auto pr-1">
            {cart.map((item) => (
              <div key={item.id} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 bg-gray-100 rounded-md flex items-center justify-center font-bold text-[10px]">
                    {item.quantity}×
                  </span>
                  <span className="text-gray-700 line-clamp-1">{item.name}</span>
                </div>
                <span className="font-bold text-gray-900 shrink-0">
                  {formatPrice(item.price * item.quantity)}
                </span>
              </div>
            ))}
          </div>

          <div className="space-y-2 pt-3 border-t text-xs">
            <div className="flex justify-between text-gray-500">
              <span>المجموع الفرعي:</span>
              <span className="font-bold text-gray-800">{formatPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between text-gray-500">
              <span>التوصيل:</span>
              <span className="font-bold text-gray-800">
                {deliveryFee === 0 ? 'مجاناً' : formatPrice(deliveryFee)}
              </span>
            </div>
            <div className="pt-2 border-t flex justify-between text-base font-black text-brand-900">
              <span>الإجمالي:</span>
              <span>{formatPrice(finalTotal)}</span>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-4 bg-brand-700 hover:bg-brand-800 text-white font-black text-xs sm:text-sm rounded-2xl shadow-xl transition-all disabled:opacity-50"
          >
            {submitting ? 'جاري تأكيد الطلب...' : 'تأكيد وإرسال الطلب'}
          </button>

          <p className="text-[10px] text-gray-400 text-center">
            بالنقر على "تأكيد الطلب"، فإنك توافق على سياسة الطلب والتوصيل لمتجر باتيك بالحديدة.
          </p>
        </div>

      </form>

    </div>
  );
};