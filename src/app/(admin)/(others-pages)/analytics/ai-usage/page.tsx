"use client";
import React from "react";

const highlights = [
  { label: "جلسات مساعدة", value: "1,240" },
  { label: "معدل الدقة", value: "92%" },
  { label: "توفير وقت", value: "3.1 ساعة/يوم" },
  { label: "آخر تحديث", value: "قبل 9 دقائق" },
];

const listItems = [
  { title: "أفضل استخدام", detail: "ردود تلقائية في الأسئلة المتكررة." },
  { title: "توسيع الاستخدام", detail: "تفعيل تلخيص المحادثات." },
  { title: "تحسين الدقة", detail: "إضافة بيانات سياقية أكثر." },
];

export default function AnalyticsPage() {
  return (
    <section dir="rtl" className="space-y-4">
      <div>
        <h1 className="text-xl font-bold text-gray-800">استخدام الذكاء الاصطناعي</h1>
        <p className="mt-1 text-sm text-gray-500">مؤشرات الاستفادة من الذكاء الاصطناعي.</p>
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
              <span>مفيد جداً</span>
              <span>74%</span>
            </div>
            <div className="h-2 rounded-full bg-gray-100">
              <div className="h-2 w-3/4 rounded-full bg-brand-500"></div>
            </div>
            <div className="flex items-center justify-between text-sm text-gray-600">
              <span>مفيد</span>
              <span>18%</span>
            </div>
            <div className="h-2 rounded-full bg-gray-100">
              <div className="h-2 w-1/5 rounded-full bg-emerald-400"></div>
            </div>
          </div>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-4">
          <h3 className="text-sm font-semibold text-gray-800">التوصيات</h3>
          <ul className="mt-4 space-y-2 text-sm text-gray-600">
            <li>تحديث بيانات التدريب شهرياً.</li>
            <li>مراجعة السيناريوهات ذات النتائج المنخفضة.</li>
            <li>إتاحة تقارير تفصيلية للفريق.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
