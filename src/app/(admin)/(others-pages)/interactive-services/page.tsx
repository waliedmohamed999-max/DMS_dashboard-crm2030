"use client";
import React, { useState } from "react";

const rangeOptions = [
  "آخر 6 ساعة",
  "آخر 12 ساعة",
  "آخر 24 ساعة",
  "اليوم",
  "الأمس",
  "آخر أسبوع",
  "آخر شهر",
  "آخر 3 شهور",
  "آخر 6 شهور",
  "آخر سنة",
  "من بداية العام",
  "تخصيص فترة",
];

const rows = [
  {
    id: 1,
    ticket: "26010517",
    name: "ام نوره",
    phone: "966550034464",
    status: "مرسلة",
    updatedAt: "Thu 04.14.35 م",
  },
  {
    id: 2,
    ticket: "26010516",
    name: "ام نوره",
    phone: "966550034464",
    status: "مرسلة",
    updatedAt: "Wed 12.52.16 م",
  },
];

export default function InteractiveServicesPage() {
  const [range, setRange] = useState("آخر شهر");
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState("الكل (2)");

  return (
    <section dir="rtl" className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold text-gray-800">
          الخدمات التفاعلية وسير العمل
        </h1>
        <button className="rounded-lg bg-brand-500 px-4 py-2 text-sm text-white">
          تتبع الطلب
        </button>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-white/[0.03]">
        <div className="flex flex-wrap items-center gap-2">
          <button className="rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-600">
            ⬇
          </button>
          <button className="rounded-lg bg-brand-500 px-4 py-2 text-sm text-white">
            بحث
          </button>
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="h-10 w-72 rounded-lg border border-gray-300 bg-transparent px-3 text-sm"
            placeholder="بحث برقم التذكرة، الاسم او الجوال"
          />
          <select
            value={range}
            onChange={(event) => setRange(event.target.value)}
            className="h-10 rounded-lg border border-gray-300 bg-transparent px-3 text-sm"
          >
            {rangeOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-white/[0.03]">
        <div className="flex items-center gap-2">
          {["الكل (2)", "مرسلة (2)"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`rounded-lg border px-3 py-2 text-sm ${
                activeTab === tab
                  ? "border-brand-500 bg-brand-50 text-brand-600"
                  : "border-gray-200 text-gray-600"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-white/[0.03]">
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead className="border-b border-gray-100">
              <tr>
                <th className="py-3 text-start text-theme-xs font-medium text-gray-500">
                  #
                </th>
                <th className="py-3 text-start text-theme-xs font-medium text-gray-500">
                  رقم التذكرة
                </th>
                <th className="py-3 text-start text-theme-xs font-medium text-gray-500">
                  الاسم
                </th>
                <th className="py-3 text-start text-theme-xs font-medium text-gray-500">
                  رقم الجوال
                </th>
                <th className="py-3 text-start text-theme-xs font-medium text-gray-500">
                  الحالة
                </th>
                <th className="py-3 text-start text-theme-xs font-medium text-gray-500">
                  الإجراءات
                </th>
                <th className="py-3 text-start text-theme-xs font-medium text-gray-500">
                  تحديث
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {rows.map((row) => (
                <tr key={row.id}>
                  <td className="py-3 text-sm text-gray-500">{row.id}</td>
                  <td className="py-3 text-sm text-gray-600">{row.ticket}</td>
                  <td className="py-3 text-sm text-gray-700">{row.name}</td>
                  <td className="py-3 text-sm text-gray-600">{row.phone}</td>
                  <td className="py-3 text-sm text-gray-600">{row.status}</td>
                  <td className="py-3 text-sm text-gray-500">
                    <div className="flex items-center gap-2">
                      <button className="rounded border border-gray-300 px-2 py-1 text-xs">
                        خدمة العملاء
                      </button>
                      <button className="rounded border border-gray-300 px-2 py-1 text-xs">
                        القائمة الرئيسية
                      </button>
                    </div>
                  </td>
                  <td className="py-3 text-sm text-gray-500">
                    {row.updatedAt}
                  </td>
                </tr>
              ))}
              {rows.length === 0 && (
                <tr>
                  <td
                    colSpan={7}
                    className="py-6 text-center text-sm text-gray-400"
                  >
                    لا توجد سجلات لعرضها
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="mt-4 flex items-center justify-end gap-2 text-sm text-gray-500">
          <span>الإجمالي 2</span>
          <div className="flex items-center gap-2">
            <span>العدد بالصفحة</span>
            <select className="h-8 rounded border border-gray-300 bg-transparent px-2 text-sm">
              <option>50</option>
              <option>100</option>
            </select>
            <button className="rounded border border-gray-300 px-2 py-1">
              ◀
            </button>
            <button className="rounded border border-gray-300 px-2 py-1">
              1
            </button>
            <button className="rounded border border-gray-300 px-2 py-1">
              ▶
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
