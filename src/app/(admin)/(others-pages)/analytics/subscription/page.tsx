"use client";
import React from "react";

const highlights = [
  { label: "الرصيد المتبقي", value: "92,450" },
  { label: "الاستهلاك اليومي", value: "3,240" },
  { label: "أيام متبقية", value: "29" },
  { label: "آخر تحديث", value: "قبل 14 دقيقة" },
];

const listItems = [
  { title: "باقة أساسية", detail: "نسبة الاستهلاك 62%." },
  { title: "تنبيه اقتراب الحد", detail: "رسائل الدعائية تقترب من السقف." },
  { title: "فرصة ترقية", detail: "يوصى بالترقية قبل نهاية الشهر." },
];

export default function AnalyticsPage() {
  return (
    <section dir="rtl" className="space-y-4">
      <div>
        <h1 className="text-xl font-bold text-gray-800">الاشتراك</h1>
        <p className="mt-1 text-sm text-gray-500">تفاصيل الباقات والاستهلاك.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        {highlights.map((item) => (
          <div key={item.label} className="rounded-2xl border border-gray-200 bg-white p-4">
            <p className="text-xs text-gray-500">{item.label}</p>
            <p className="mt-2 text-lg font-semibold text-gray-800">{item.value}</p>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold text-gray-800">ملخص الأداء</h2>
          <span className="text-xs text-brand-500">عرض التفاصيل</span>
        </div>
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {listItems.map((item) => (
            <div key={item.title} className="rounded-xl bg-gray-50 px-3 py-3">
              <p className="text-sm font-medium text-gray-800">{item.title}</p>
              <p className="mt-1 text-xs text-gray-500">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-gray-200 bg-white p-4">
          <h3 className="text-sm font-semibold text-gray-800">التوزيع العام</h3>
          <div className="mt-4 grid gap-2">
            <div className="flex items-center justify-between text-sm text-gray-600">
              <span>مستخدم</span>
              <span>68%</span>
            </div>
            <div className="h-2 rounded-full bg-gray-100">
              <div className="h-2 w-2/3 rounded-full bg-brand-500"></div>
            </div>
            <div className="flex items-center justify-between text-sm text-gray-600">
              <span>متبقي</span>
              <span>32%</span>
            </div>
            <div className="h-2 rounded-full bg-gray-100">
              <div className="h-2 w-1/3 rounded-full bg-emerald-400"></div>
            </div>
          </div>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-4">
          <h3 className="text-sm font-semibold text-gray-800">التوصيات</h3>
          <ul className="mt-4 space-y-2 text-sm text-gray-600">
            <li>تحديد حدود يومية للاستهلاك.</li>
            <li>تفعيل تقارير أسبوعية للباقات.</li>
            <li>مراجعة الباقة الأنسب للحملات القادمة.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
