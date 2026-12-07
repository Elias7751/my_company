import { API_CONFIG, simulateNetworkDelay } from './apiConfig';

const ORDERS_STORAGE_KEY = 'bateek_orders_history';

/**
 * خدمة الطلبات - ordersService
 * تدير إنشاء الطلبات وحفظها محلياً في LocalStorage مع أرقام طلبات واقعية
 */
export const ordersService = {
  // إنشاء طلب جديد تجريبي
  async createOrder(orderPayload) {
    if (API_CONFIG.USE_MOCK) {
      await simulateNetworkDelay(600);

      // توليد رقم طلب عشوائي يبدأ بـ BTK-
      const orderId = `BTK-${Math.floor(100000 + Math.random() * 900000)}`;
      const createdAt = new Date().toISOString();

      const newOrder = {
        orderId,
        createdAt,
        status: 'قيد المراجعة والتجهيز',
        ...orderPayload
      };

      // حفظ الطلب في السجل المحلي
      try {
        const existing = JSON.parse(localStorage.getItem(ORDERS_STORAGE_KEY) || '[]');
        existing.unshift(newOrder);
        localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(existing));
      } catch (e) {
        console.error('Failed to save order to localStorage', e);
      }

      return {
        success: true,
        orderId,
        data: newOrder,
        message: 'تم تسجيل طلبك التجريبي بنجاح لدى متجر باتيك!'
      };
    }

    const response = await fetch(`${API_CONFIG.BASE_URL}/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(orderPayload)
    });
    return await response.json();
  },

  // استرجاع سجل الطلبات المخزنة محلياً
  getOrdersHistory() {
    try {
      return JSON.parse(localStorage.getItem(ORDERS_STORAGE_KEY) || '[]');
    } catch {
      return [];
    }
  }
};