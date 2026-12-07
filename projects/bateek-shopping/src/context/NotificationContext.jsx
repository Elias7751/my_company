import React, { createContext, useContext, useState, useCallback } from 'react';

const NotificationContext = createContext();

export const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([]);

  const addNotification = useCallback((message, type = 'success', duration = 3000) => {
    const id = Date.now() + Math.random().toString(36).substring(2, 9);
    setNotifications((prev) => {
      // منع تكرار نفس الرسالة إذا كانت ظاهرة بالفعل
      if (prev.some((n) => n.message === message)) {
        return prev;
      }
      return [...prev, { id, message, type }];
    });

    setTimeout(() => {
      setNotifications((prev) => prev.filter((n) => n.id !== id));
    }, duration);
  }, []);

  const removeNotification = useCallback((id) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  }, []);

  return (
    <NotificationContext.Provider value={{ notifications, addNotification, removeNotification }}>
      {children}
      {/* Toast Notification Container */}
      <div className="fixed bottom-20 left-4 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
        {notifications.map((toast) => (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-center justify-between p-3.5 rounded-xl shadow-lg border text-sm font-medium transition-all transform animate-fade-in ${
              toast.type === 'success'
                ? 'bg-brand-900 border-brand-700 text-white'
                : toast.type === 'error'
                ? 'bg-rose-900 border-rose-700 text-white'
                : toast.type === 'warning'
                ? 'bg-amber-800 border-amber-600 text-white'
                : 'bg-gray-900 border-gray-700 text-white'
            }`}
          >
            <div className="flex items-center gap-2">
              <span className="text-base">
                {toast.type === 'success' ? '✓' : toast.type === 'error' ? '✕' : 'ℹ'}
              </span>
              <span>{toast.message}</span>
            </div>
            <button
              onClick={() => removeNotification(toast.id)}
              className="text-gray-300 hover:text-white mr-2 text-xs"
            >
              ✕
            </button>
          </div>
        ))}
      </div>
    </NotificationContext.Provider>
  );
};

export const useNotification = () => useContext(NotificationContext);