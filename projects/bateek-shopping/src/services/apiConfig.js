// إعدادات الـ API والخدمات
// هذا الملف مهيأ للتبديل بين البيانات المحلية والمحاكاة أو ربطه بسيرفر خارجي لاحقاً
export const API_CONFIG = {
  USE_MOCK: true, // عند الربط مع Backend حقيقي يتم تغييرها إلى false
  BASE_URL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  TIMEOUT: 8000,
  MOCK_DELAY_MS: 300 // محاكاة تأخير الشبكة لإظهار حالات التحميل Skeleton
};

// محاكاة تأخير الشبكة للعمليات التجريبية
export const simulateNetworkDelay = (ms = API_CONFIG.MOCK_DELAY_MS) => {
  return new Promise((resolve) => setTimeout(resolve, ms));
};