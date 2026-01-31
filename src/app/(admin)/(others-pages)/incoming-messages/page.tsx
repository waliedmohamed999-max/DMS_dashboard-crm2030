"use client";
import React, { useState } from "react";

const messages = [
  {
    id: 1,
    phone: "966537893133",
    name: "ابراهيم الناشري",
    text: "عبرت تختار والله... بس تركتها في السلة تنتظرك",
    time: "Thu 04.14.35 م",
    status: "قراءة",
    type: "text",
  },
  {
    id: 2,
    phone: "966505532063",
    name: "Abubakr Dani",
    text: "نحن هنا لخدمتك الرجاء كتابة استفسارك",
    time: "Thu 02.33.09 م",
    status: "مستلمة",
    type: "template",
  },
  {
    id: 3,
    phone: "33751479078",
    name: "A.L",
    text: "تم تجهيز طلبك رقم 64038909",
    time: "Wed 01.30.03 ص",
    status: "جديد",
    type: "image",
  },
];

const filterTabs = [
  { key: "all", label: "الكل" },
  { key: "template", label: "نموذج" },
  { key: "text", label: "نص" },
  { key: "image", label: "صورة" },
  { key: "audio", label: "صوت" },
  { key: "video", label: "فيديو" },
  { key: "doc", label: "مستند" },
  { key: "location", label: "موقع" },
  { key: "link", label: "رابط" },
  { key: "contact", label: "رقم تواصل" },
];

const statusTabs = [
  "الكل",
  "جديد",
  "مجدولة",
  "قيد الاستلام",
  "مستلمة",
  "قراءة",
  "فشل",
  "متوقف",
];

export default function IncomingMessagesPage() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [activeStatus, setActiveStatus] = useState("الكل");

  const filteredMessages = messages.filter((msg) => {
    const matchType = activeFilter === "all" ? true : msg.type === activeFilter;
    const matchStatus =
      activeStatus === "الكل" ? true : msg.status === activeStatus;
    return matchType && matchStatus;
  });

  return (
    <section dir="rtl" className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold text-gray-800">سجل الرسائل الواردة</h1>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-3 dark:border-gray-800 dark:bg-white/[0.03]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
          {filterTabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveFilter(tab.key)}
              className={`rounded-lg border px-3 py-2 text-sm ${
                activeFilter === tab.key
                  ? "border-brand-500 bg-brand-50 text-brand-600"
                  : "border-gray-200 text-gray-600"
              }`}
            >
              {tab.label}
            </button>
          ))}
          </div>

          <div className="flex items-center gap-2">
            <select className="h-9 rounded-lg border border-gray-300 bg-transparent px-2 text-sm">
              <option>آخر أسبوع</option>
              <option>آخر شهر</option>
            </select>
            <input
              className="h-9 w-56 rounded-lg border border-gray-300 bg-transparent px-3 text-sm"
              placeholder="بحث برقم الجوال"
            />
            <button className="rounded-lg bg-brand-500 px-4 py-2 text-sm text-white">
              بحث
            </button>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-3 dark:border-gray-800 dark:bg-white/[0.03]">
        <div className="flex flex-wrap items-center gap-2">
          {statusTabs.map((status) => (
            <button
              key={status}
              onClick={() => setActiveStatus(status)}
              className={`rounded-lg border px-3 py-2 text-sm ${
                activeStatus === status
                  ? "border-brand-500 bg-brand-50 text-brand-600"
                  : "border-gray-200 text-gray-600"
              }`}
            >
              {status}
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
                  جوال العميل
                </th>
                <th className="py-3 text-start text-theme-xs font-medium text-gray-500">
                  اسم العميل
                </th>
                <th className="py-3 text-start text-theme-xs font-medium text-gray-500">
                  الرسالة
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
              {filteredMessages.map((msg) => (
                <tr key={msg.id}>
                  <td className="py-3 text-sm text-gray-500">{msg.id}</td>
                  <td className="py-3 text-sm text-gray-600">{msg.phone}</td>
                  <td className="py-3 text-sm text-gray-700">{msg.name}</td>
                  <td className="py-3 text-sm text-gray-600">{msg.text}</td>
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
                  <td className="py-3 text-sm text-gray-500">{msg.time}</td>
                </tr>
              ))}
              {filteredMessages.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="py-6 text-center text-sm text-gray-400"
                  >
                    لا توجد بيانات متاحة للعرض حسب الخيارات أعلاه.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
