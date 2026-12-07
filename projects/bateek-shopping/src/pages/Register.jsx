import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Phone, Lock, Eye, EyeOff, ShoppingBag } from 'lucide-react';
import { Breadcrumbs } from '../components/common/Breadcrumbs';

export const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    password: '',
    confirmPassword: '',
    agreeTerms: true
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim() || !formData.password.trim()) {
      setError('يرجى ملء جميع الحقول الإلزامية.');
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      setError('كلمة المرور وتأكيدها غير متطابقين.');
      return;
    }
    localStorage.setItem('bateek_user', JSON.stringify({ name: formData.name, phone: formData.phone }));
    navigate('/');
  };

  return (
    <div className="max-w-md mx-auto px-4 py-12 space-y-6">
      
      <Breadcrumbs items={[{ label: 'إنشاء حساب جديد' }]} />

      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-md space-y-6">
        
        <div className="text-center space-y-2">
          <div className="w-12 h-12 bg-brand-50 text-brand-700 rounded-2xl flex items-center justify-center mx-auto shadow-sm">
            <ShoppingBag className="w-6 h-6" />
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-gray-900">إنشاء حساب جديد</h1>
          <p className="text-xs text-gray-500">انضم إلى عملاء متجر باتيك للتسوق في الحديدة</p>
        </div>

        {error && (
          <div className="p-3 bg-rose-50 border border-rose-200 text-rose-600 rounded-xl text-xs font-bold">
            {error}
          </div>
        )}

        <form onSubmit={handleRegister} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">الاسم الكامل *</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="مثال: يحيى مصلح"
              className="w-full text-xs p-3 border border-gray-200 rounded-xl bg-gray-50 focus:outline-none focus:border-brand-600"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">رقم الهاتف (يمني) *</label>
            <input
              type="text"
              required
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              placeholder="779318871"
              dir="ltr"
              className="w-full text-xs p-3 border border-gray-200 rounded-xl bg-gray-50 text-right focus:outline-none focus:border-brand-600"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">البريد الإلكتروني (اختياري)</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="example@gmail.com"
              dir="ltr"
              className="w-full text-xs p-3 border border-gray-200 rounded-xl bg-gray-50 text-right focus:outline-none focus:border-brand-600"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">كلمة المرور *</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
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

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">تأكيد كلمة المرور *</label>
            <input
              type={showPassword ? 'text' : 'password'}
              required
              value={formData.confirmPassword}
              onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
              placeholder="••••••••"
              className="w-full text-xs p-3 border border-gray-200 rounded-xl bg-gray-50 focus:outline-none focus:border-brand-600"
            />
          </div>

          <label className="flex items-center gap-2 cursor-pointer text-xs text-gray-600 pt-1">
            <input
              type="checkbox"
              checked={formData.agreeTerms}
              onChange={(e) => setFormData({ ...formData, agreeTerms: e.target.checked })}
              className="rounded text-brand-700 focus:ring-brand-500 w-4 h-4"
            />
            <span>أوافق على الشروط والأحكام وسياسة الخصوصية لمتجر باتيك</span>
          </label>

          <button
            type="submit"
            className="w-full py-3.5 bg-brand-700 hover:bg-brand-800 text-white font-bold text-xs sm:text-sm rounded-xl shadow-lg transition-all"
          >
            تسجيل الحساب
          </button>
        </form>

        <div className="text-center pt-2 text-xs text-gray-500 border-t border-gray-100">
          لديك حساب بالفعل؟{' '}
          <Link to="/login" className="font-bold text-brand-700 hover:underline">
            تسجيل الدخول
          </Link>
        </div>

      </div>

    </div>
  );
};