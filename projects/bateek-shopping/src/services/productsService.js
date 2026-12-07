import { PRODUCTS } from '../data/products';
import { CATEGORIES } from '../data/categories';
import { API_CONFIG, simulateNetworkDelay } from './apiConfig';

/**
 * خدمة المنتجات والأقسام - productsService
 * مصممة لتكون طبقة وسيطة بحيث يسهل تبديلها بطلبات axios / fetch حقيقية لاحقاً
 */
export const productsService = {
  // جلب كافة المنتجات مع دعم الفلترة والترتيب والبحث
  async getProducts(filters = {}) {
    if (API_CONFIG.USE_MOCK) {
      await simulateNetworkDelay();
      let result = [...PRODUCTS];

      // فلترة بالقسم
      if (filters.category && filters.category !== 'all') {
        result = result.filter(p => p.categoryId === filters.category);
      }

      // فلترة بالبحث النصي
      if (filters.search) {
        const query = filters.search.trim().toLowerCase();
        result = result.filter(p => 
          p.name.toLowerCase().includes(query) || 
          p.description.toLowerCase().includes(query)
        );
      }

      // فلترة بنطاق السعر
      if (filters.minPrice !== undefined) {
        result = result.filter(p => p.price >= Number(filters.minPrice));
      }
      if (filters.maxPrice !== undefined) {
        result = result.filter(p => p.price <= Number(filters.maxPrice));
      }

      // فلترة بالتوفر في المخزون
      if (filters.inStockOnly) {
        result = result.filter(p => p.stock > 0);
      }

      // فلترة بالعروض فقط
      if (filters.onSaleOnly) {
        result = result.filter(p => p.oldPrice && p.oldPrice > p.price);
      }

      // الترتيب
      if (filters.sortBy) {
        switch (filters.sortBy) {
          case 'price-low':
            result.sort((a, b) => a.price - b.price);
            break;
          case 'price-high':
            result.sort((a, b) => b.price - a.price);
            break;
          case 'rating':
            result.sort((a, b) => b.rating - a.rating);
            break;
          case 'bestseller':
            result.sort((a, b) => (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0));
            break;
          case 'discount':
            result.sort((a, b) => (b.discountPercentage || 0) - (a.discountPercentage || 0));
            break;
          default:
            // الافتراضي (الأحدث / المميز أولاً)
            result.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));
            break;
        }
      }

      return {
        data: result,
        total: result.length,
        success: true
      };
    }

    // هنا يتم كتابة كود الـ fetch الفعلي عند توفر الـ Backend
    const response = await fetch(`${API_CONFIG.BASE_URL}/products`);
    return await response.json();
  },

  // جلب تفاصيل منتج محدد عبر الـ ID
  async getProductById(id) {
    if (API_CONFIG.USE_MOCK) {
      await simulateNetworkDelay(200);
      const product = PRODUCTS.find(p => p.id === id || p.slug === id);
      if (!product) {
        return { success: false, error: 'المنتج غير موجود' };
      }
      return { success: true, data: product };
    }

    const response = await fetch(`${API_CONFIG.BASE_URL}/products/${id}`);
    return await response.json();
  },

  // جلب المنتجات المميزة (Hero / Featured Section)
  async getFeaturedProducts(limit = 8) {
    if (API_CONFIG.USE_MOCK) {
      await simulateNetworkDelay(150);
      const featured = PRODUCTS.filter(p => p.isFeatured).slice(0, limit);
      return { success: true, data: featured };
    }
    const response = await fetch(`${API_CONFIG.BASE_URL}/products/featured?limit=${limit}`);
    return await response.json();
  },

  // جلب المنتجات الأكثر مبيعاً
  async getBestSellers(limit = 8) {
    if (API_CONFIG.USE_MOCK) {
      await simulateNetworkDelay(150);
      const bestSellers = PRODUCTS.filter(p => p.isBestSeller).slice(0, limit);
      return { success: true, data: bestSellers };
    }
    const response = await fetch(`${API_CONFIG.BASE_URL}/products/bestsellers?limit=${limit}`);
    return await response.json();
  },

  // جلب منتجات مستلزمات الكيك والمخبوزات
  async getCakeSupplies(limit = 8) {
    if (API_CONFIG.USE_MOCK) {
      await simulateNetworkDelay(150);
      const cakeItems = PRODUCTS.filter(p => p.categoryId === 'cake-supplies' || p.categoryId === 'bakery-tools').slice(0, limit);
      return { success: true, data: cakeItems };
    }
    const response = await fetch(`${API_CONFIG.BASE_URL}/products/cake-supplies?limit=${limit}`);
    return await response.json();
  },

  // جلب منتجات ذات صلة
  async getRelatedProducts(categoryId, currentId, limit = 4) {
    if (API_CONFIG.USE_MOCK) {
      await simulateNetworkDelay(100);
      const related = PRODUCTS
        .filter(p => p.categoryId === categoryId && p.id !== currentId)
        .slice(0, limit);
      return { success: true, data: related };
    }
    const response = await fetch(`${API_CONFIG.BASE_URL}/products/related?categoryId=${categoryId}&exclude=${currentId}`);
    return await response.json();
  },

  // جلب الأقسام
  async getCategories() {
    if (API_CONFIG.USE_MOCK) {
      await simulateNetworkDelay(100);
      return { success: true, data: CATEGORIES };
    }
    const response = await fetch(`${API_CONFIG.BASE_URL}/categories`);
    return await response.json();
  }
};