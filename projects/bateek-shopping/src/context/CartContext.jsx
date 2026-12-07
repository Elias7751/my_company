import React, { createContext, useContext, useState, useEffect } from 'react';
import { STORE_INFO } from '../data/storeInfo';
import { useNotification } from './NotificationContext';

const CART_STORAGE_KEY = 'bateek_shopping_cart';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const { addNotification } = useNotification();

  // حفظ التعديلات تلقائياً في LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch (e) {
      console.error('Failed to sync cart to localStorage', e);
    }
  }, [cart]);

  // إضافة منتج للسلة مع فحص المخزون
  const addToCart = (product, quantity = 1) => {
    const qtyToAdd = Math.max(1, Number(quantity));
    const existingItem = cart.find((item) => item.id === product.id);
    const currentQty = existingItem ? existingItem.quantity : 0;
    const newQty = currentQty + qtyToAdd;

    // التحقق من ألا تتجاوز الكمية المخزون المتاح
    if (product.stock && newQty > product.stock) {
      addNotification(`عذراً، أقصى كمية متوفرة في المخزون هي ${product.stock}`, 'warning');
      return;
    }

    if (existingItem) {
      setCart((prevCart) =>
        prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: newQty } : item
        )
      );
      addNotification(`تم تحديث كمية "${product.name}" في السلة (${newQty})`, 'success');
    } else {
      setCart((prevCart) => [...prevCart, { ...product, quantity: qtyToAdd }]);
      addNotification(`تمت إضافة "${product.name}" إلى السلة`, 'success');
    }
  };

  // تحديث كمية منتج
  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(productId);
      return;
    }

    const item = cart.find((p) => p.id === productId);
    if (item && item.stock && newQuantity > item.stock) {
      addNotification(`الحد الأقصى المتوفر بالمخزون هو ${item.stock}`, 'warning');
      return;
    }

    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === productId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  // حذف منتج من السلة
  const removeFromCart = (productId) => {
    const item = cart.find((p) => p.id === productId);
    if (item) {
      addNotification(`تم حذف "${item.name}" من السلة`, 'info');
    }
    setCart((prevCart) => prevCart.filter((p) => p.id !== productId));
  };

  // تفريغ السلة كاملة
  const clearCart = () => {
    setCart([]);
  };

  // الحسابات المالية للسلة
  const totalItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  
  // رسوم التوصيل: مجاني إذا تجاوز الحد الأدنى للتوصيل المجاني
  const deliveryFee = subtotal >= STORE_INFO.freeDeliveryThreshold || subtotal === 0 ? 0 : STORE_INFO.deliveryFee;
  const finalTotal = subtotal + deliveryFee;

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        totalItemsCount,
        subtotal,
        deliveryFee,
        finalTotal,
        freeDeliveryThreshold: STORE_INFO.freeDeliveryThreshold
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);