import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Lock, User, ShoppingBag } from 'lucide-react';
import { Breadcrumbs } from '../components/common/Breadcrumbs';

export const Login = () => {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (!identifier.trim() || !password.trim()) {
      setError('يرجى ملء جميع الحقول المطلوبة.');
      return;
    }
    // محاكاة تسجيل الدخول وحفظ اسم المستخدم التجريبي
    localStorage.setItem('bateek_user', JSON.stringify({ name: identifier }));
    navigate('/');
  };

  return (
    <div className="max-w-md mx-auto px-4 py-12 space-y-6">
      
      <Breadcrumbs items={[{ label: 'تسجيل الدخول' }]} />

      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-md space-y-6">
        
        <div className="text-center space-y-2">
          <div className="w-12 h-12 bg-brand-50 text-brand-700 rounded-2xl flex items-center justify-center mx-auto shadow-sm">
            <ShoppingBag className="w-6 h-6" />
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-gray-900">تسجيل الدخول إلى حسابك</h1>
          <p className="text-xs text-gray-500">مرحباً بك مجدداً في متجر باتيك للتسوق بالحديدة</p>
        </div>

        {error && (
          <div className="p-3 bg-rose-50 border border-rose-200 text-rose-600 rounded-xl text-xs font-bold">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1.5">
              رقم الهاتف أو البريد الإلكتروني
            </label>
            <div className="relative">
              <input
                type="text"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder="مثال: 779318871"
                className="w-full text-xs p-3 pl-10 border border-gray-200 rounded-xl bg-gray-50 focus:outline-none focus:border-brand-600"
              />
              <User className="w-4 h-4 text-gray-400 absolute left-3 top-3.5" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1.5">
              كلمة المرور
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full text-xs p-3 pl-10 border border-gray-200 rounded-xl bg-gray-50 focus:outline-none focus:border-brand-600"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute left-3 top-3.5 text-gray-400 hover:text-gray-600"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 bg-brand-700 hover:bg-brand-800 text-white font-bold text-xs sm:text-sm rounded-xl shadow-lg transition-all"
          >
            دخول إلى حسابي
          </button>
        </form>

        <div className="text-center pt-2 text-xs text-gray-500 border-t border-gray-100">
          ليس لديك حساب بعد؟{' '}
          <Link to="/register" className="font-bold text-brand-700 hover:underline">
            إنشاء حساب جديد
          </Link>
        </div>

        <p className="text-[10px] text-gray-400 text-center bg-gray-50 p-2.5 rounded-xl">
          واجهة مصادقة تجريبية مجهزة للربط مع الـ API والباك إند لاحقاً.
        </p>

      </div>

    </div>
  );
};