"use client";
import React, { useState } from "react";

const templateOptions = [
  "جميع النماذج (2)",
  "رسالة السلات المتروكة",
  "حالة الطلب جديد",
];

export default function ScheduledMessagesPage() {
  const [selectedTemplate, setSelectedTemplate] = useState(templateOptions[0]);
  const [search, setSearch] = useState("");
  const [range, setRange] = useState("آخر أسبوع");

  return (
    <section dir="rtl" className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold text-gray-800">سجل الرسائل المجدولة</h1>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-white/[0.03]">
        <div className="flex flex-wrap items-center gap-2">
          <button className="rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-600">
            ⬇
          </button>
          <button className="rounded-lg bg-brand-500 px-4 py-2 text-sm text-white">
            بحث
          </button>
          <select
            value={selectedTemplate}
            onChange={(event) => setSelectedTemplate(event.target.value)}
            className="h-10 rounded-lg border border-gray-300 bg-transparent px-3 text-sm"
          >
            {templateOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="h-10 w-64 rounded-lg border border-gray-300 bg-transparent px-3 text-sm"
            placeholder="بحث برقم الجوال"
          />
          <select
            value={range}
            onChange={(event) => setRange(event.target.value)}
            className="h-10 rounded-lg border border-gray-300 bg-transparent px-3 text-sm"
          >
            <option>آخر أسبوع</option>
            <option>آخر شهر</option>
          </select>
        </div>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-white/[0.03]">
        <p className="text-center text-sm text-gray-400">
          لا توجد بيانات متاحة للعرض حسب الخيارات أعلاه.
        </p>
      </div>
    </section>
  );
}
