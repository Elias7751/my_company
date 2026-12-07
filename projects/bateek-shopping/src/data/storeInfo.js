// بيانات المتجر الأساسية - باتيك للتسوق
export const STORE_INFO = {
  name: "باتيك للتسوق",
  nameEn: "Bateek Shopping",
  tagline: "كل احتياجاتك ومستلزمات الكيك والحلويات في مكان واحد",
  city: "الحديدة",
  country: "اليمن",
  address: "الحديدة، اليمن - شارع المطار / تقاطع التجاري",
  phone: "+967 779 318 871",
  rawPhone: "967779318871",
  email: "info@bateek-shopping.ye",
  workingHours: "يومياً من 8:00 صباحاً حتى 11:30 مساءً",
  deliveryFee: 1000, // ر.ي رسوم تقديرية
  freeDeliveryThreshold: 20000, // توصيل مجاني للطلبات فوق 20,000 ر.ي
  currency: "ر.ي",
  disclaimer: "ملاحظة: هذا المتجر هو نموذج واجهة تفاعلي (Demo) للطلب والتسوق، والأسعار والمنتجات المعروضة هي بيانات توضيحية.",
  googleMapsUrl: "https://www.google.com/maps/search/الحديدة+اليمن"
};

// إنشاء رابط واتساب دولي سليم مع نص رسالة جاهز
export const getWhatsAppLink = (message = "") => {
  const cleanPhone = STORE_INFO.rawPhone;
  const encodedMsg = encodeURIComponent(message || `مرحباً متجر باتيك، أود الاستفسار عن المنتجات وخدمة التوصيل في الحديدة.`);
  return `https://wa.me/${cleanPhone}?text=${encodedMsg}`;
};

// إنشاء رسالة طلب مخصصة للواتساب
export const getOrderWhatsAppMessage = (orderData) => {
  let msg = `🛒 *طلب جديد من متجر باتيك للتسوق*\n`;
  msg += `---------------------------\n`;
  msg += `🔢 *رقم الطلب:* #${orderData.orderId}\n`;
  msg += `👤 *الاسم:* ${orderData.customerName}\n`;
  msg += `📱 *الهاتف:* ${orderData.phone}\n`;
  msg += `📍 *العنوان:* ${orderData.city} - ${orderData.neighborhood} (${orderData.addressDetails})\n`;
  msg += `💳 *طريقة الدفع:* ${orderData.paymentMethod}\n`;
  msg += `---------------------------\n`;
  msg += `📦 *المنتجات المطلوبة:*\n`;
  
  orderData.items.forEach((item, index) => {
    msg += `${index + 1}. ${item.name} (${item.quantity} × ${item.price} ر.ي) = ${item.quantity * item.price} ر.ي\n`;
  });

  msg += `---------------------------\n`;
  msg += `💵 *المجموع الفرعي:* ${orderData.subtotal} ر.ي\n`;
  msg += `🚚 *رسوم التوصيل:* ${orderData.deliveryFee} ر.ي\n`;
  msg += `💰 *الإجمالي النهائي:* ${orderData.total} ر.ي\n`;
  if (orderData.notes) {
    msg += `📝 *ملاحظات:* ${orderData.notes}\n`;
  }
  msg += `\n*يرجى تأكيد استلام الطلب وتحديد موعد التوصيل.*`;
  
  return msg;
};