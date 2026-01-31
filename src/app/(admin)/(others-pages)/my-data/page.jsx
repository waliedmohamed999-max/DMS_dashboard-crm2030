"use client";
import React, { useState } from "react";

export default function MyDataPage() {
  const [profile, setProfile] = useState({
    name: "محمد أحمد",
    email: "user@email.com",
    phone: "+96650000000",
    role: "Admin",
    department: "خدمة العملاء",
    timezone: "Riyadh (UTC+03:00)",
    language: "العربية",
  });

  const [security, setSecurity] = useState({
    twoFactor: true,
    alerts: true,
  });

  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    await new Promise((resolve) => setTimeout(resolve, 800));
    setSaving(false);
  };

  return (
    <section dir="rtl" className="space-y-4">
      <div>
        <h1 className="text-xl font-bold text-gray-800">إدارة بياناتي</h1>
        <p className="mt-1 text-sm text-gray-500">تحديث بيانات المستخدم وإعدادات الأمان.</p>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="rounded-2xl border border-gray-200 bg-white p-5">
          <h2 className="text-sm font-semibold text-gray-700">ملخص الحساب</h2>
          <div className="mt-4 space-y-3 text-sm text-gray-600">
            <div className="flex items-center justify-between">
              <span>الدور</span>
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs text-emerald-700">
                {profile.role}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span>القسم</span>
              <span>{profile.department}</span>
            </div>
            <div className="flex items-center justify-between">
              <span>آخر دخول</span>
              <span>31-01-2026 09:40</span>
            </div>
            <div className="flex items-center justify-between">
              <span>الحالة</span>
              <span className="rounded-full bg-blue-50 px-3 py-1 text-xs text-blue-700">نشط</span>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-5 lg:col-span-2">
          <h2 className="text-sm font-semibold text-gray-700">البيانات الأساسية</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-xs text-gray-500">الاسم الكامل</label>
              <input
                className="h-11 w-full rounded-lg border border-gray-300 px-3 text-sm"
                value={profile.name}
                onChange={(e) => setProfile({ ...profile, name: e.target.value })}
              />
            </div>
            <div>
              <label className="mb-2 block text-xs text-gray-500">البريد الإلكتروني</label>
              <input
                className="h-11 w-full rounded-lg border border-gray-300 px-3 text-sm"
                value={profile.email}
                onChange={(e) => setProfile({ ...profile, email: e.target.value })}
              />
            </div>
            <div>
              <label className="mb-2 block text-xs text-gray-500">رقم الجوال</label>
              <input
                className="h-11 w-full rounded-lg border border-gray-300 px-3 text-sm"
                value={profile.phone}
                onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
              />
            </div>
            <div>
              <label className="mb-2 block text-xs text-gray-500">المنطقة الزمنية</label>
              <select
                className="h-11 w-full rounded-lg border border-gray-300 px-3 text-sm"
                value={profile.timezone}
                onChange={(e) => setProfile({ ...profile, timezone: e.target.value })}
              >
                <option>Riyadh (UTC+03:00)</option>
                <option>Cairo (UTC+02:00)</option>
                <option>Dubai (UTC+04:00)</option>
              </select>
            </div>
            <div>
              <label className="mb-2 block text-xs text-gray-500">لغة الواجهة</label>
              <select
                className="h-11 w-full rounded-lg border border-gray-300 px-3 text-sm"
                value={profile.language}
                onChange={(e) => setProfile({ ...profile, language: e.target.value })}
              >
                <option>العربية</option>
                <option>English</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="rounded-2xl border border-gray-200 bg-white p-5 lg:col-span-2">
          <h2 className="text-sm font-semibold text-gray-700">إعدادات الأمان</h2>
          <div className="mt-4 space-y-4 text-sm text-gray-600">
            <div className="flex items-center justify-between rounded-lg border border-gray-100 bg-gray-50 p-3">
              <div>
                <p className="font-medium text-gray-800">التحقق بخطوتين</p>
                <p className="text-xs text-gray-500">تفعيل حماية إضافية عند تسجيل الدخول.</p>
              </div>
              <button
                onClick={() => setSecurity({ ...security, twoFactor: !security.twoFactor })}
                className={`rounded-full px-4 py-1 text-xs ${
                  security.twoFactor ? "bg-emerald-500 text-white" : "bg-gray-200 text-gray-700"
                }`}
              >
                {security.twoFactor ? "مفعل" : "غير مفعل"}
              </button>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-gray-100 bg-gray-50 p-3">
              <div>
                <p className="font-medium text-gray-800">تنبيهات الدخول</p>
                <p className="text-xs text-gray-500">إرسال تنبيه عند تسجيل الدخول من جهاز جديد.</p>
              </div>
              <button
                onClick={() => setSecurity({ ...security, alerts: !security.alerts })}
                className={`rounded-full px-4 py-1 text-xs ${
                  security.alerts ? "bg-blue-500 text-white" : "bg-gray-200 text-gray-700"
                }`}
              >
                {security.alerts ? "مفعل" : "غير مفعل"}
              </button>
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              <input
                className="h-11 w-full rounded-lg border border-gray-300 px-3 text-sm"
                placeholder="كلمة المرور الحالية"
                type="password"
              />
              <input
                className="h-11 w-full rounded-lg border border-gray-300 px-3 text-sm"
                placeholder="كلمة مرور جديدة"
                type="password"
              />
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-5">
          <h2 className="text-sm font-semibold text-gray-700">الجلسات النشطة</h2>
          <div className="mt-4 space-y-3 text-sm text-gray-600">
            <div className="rounded-lg border border-gray-100 p-3">
              <p className="font-medium text-gray-800">Chrome - Windows</p>
              <p className="text-xs text-gray-500">الرياض · قبل 5 دقائق</p>
            </div>
            <div className="rounded-lg border border-gray-100 p-3">
              <p className="font-medium text-gray-800">Safari - iPhone</p>
              <p className="text-xs text-gray-500">جدة · قبل 3 أيام</p>
            </div>
            <button className="w-full rounded-lg border border-gray-200 px-3 py-2 text-xs text-gray-600">
              إنهاء جميع الجلسات
            </button>
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <button
          onClick={handleSave}
          className="rounded-lg bg-brand-500 px-6 py-2 text-sm text-white"
          disabled={saving}
        >
          {saving ? "جارٍ الحفظ..." : "حفظ التغييرات"}
        </button>
      </div>
    </section>
  );
}
