import React, { createContext, useContext, useState, useEffect } from 'react';
import { useNotification } from './NotificationContext';

const WISHLIST_STORAGE_KEY = 'bateek_shopping_wishlist';

const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem(WISHLIST_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const { addNotification } = useNotification();

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
    } catch (e) {
      console.error('Failed to sync wishlist to localStorage', e);
    }
  }, [wishlist]);

  // فحص هل المنتج في المفضلة
  const isInWishlist = (productId) => {
    return wishlist.some((item) => item.id === productId);
  };

  // التبديل بين إضافة وإزالة من المفضلة
  const toggleWishlist = (product) => {
    const exists = wishlist.some((item) => item.id === product.id);
    if (exists) {
      setWishlist((prev) => prev.filter((item) => item.id !== product.id));
      addNotification(`تمت إزالة "${product.name}" من المفضلة`, 'info');
    } else {
      setWishlist((prev) => [...prev, product]);
      addNotification(`تمت إضافة "${product.name}" إلى المفضلة ❤️`, 'success');
    }
  };

  // إزالة منتج مباشرة
  const removeFromWishlist = (productId) => {
    setWishlist((prev) => prev.filter((item) => item.id !== productId));
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        toggleWishlist,
        removeFromWishlist,
        isInWishlist,
        wishlistCount: wishlist.length
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => useContext(WishlistContext);