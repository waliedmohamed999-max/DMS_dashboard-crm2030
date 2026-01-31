"use client";
import React, { useMemo, useState } from "react";

const rangeOptions = ["آخر أسبوع", "آخر شهر"];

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
  "فشلت",
  "متوقف",
];

const messages = [
  {
    id: 1,
    phone: "966537893133",
    name: "إبراهيم الناشري",
    text: "لمحت عيني يا إبراهيم الناشري 😍 عرفت تختار والله ... بس تركتنا في السلة تنتظرنا!",
    time: "Thu 04.14.35 م",
    status: "قراءة",
    type: "text",
    action: "كمل طلبك",
  },
  {
    id: 2,
    phone: "966508880778",
    name: "عبدالله",
    text: "لمحت عيني يا عبدالله 😍 عرفت تختار والله ... بس تركتنا في السلة تنتظرنا! كمل طلبك.",
    time: "Wed 12.52.16 م",
    status: "قراءة",
    type: "template",
    action: "كمل طلبك",
  },
  {
    id: 3,
    phone: "966502488075",
    name: "فواز كعبي",
    text: "مرحباً فواز كعبي 👋 شكراً لتسوقك من شذى! تم تجهيز طلبك رقم 64038909 ... وسيصل قريباً.",
    time: "Wed 01.30.03 م",
    status: "قراءة",
    type: "image",
    action: "تتبع الطلب",
  },
  {
    id: 4,
    phone: "966545766666",
    name: "خالد القرني",
    text: "لمحت عيني يا خالد القرني 😍 عرفت تختار والله ... بس تركتنا في السلة تنتظرنا!",
    time: "Wed 06.32.34 ص",
    status: "قراءة",
    type: "text",
    action: "كمل طلبك",
  },
];

export default function OutgoingMessagesPage() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [activeStatus, setActiveStatus] = useState("الكل");
  const [range, setRange] = useState("آخر أسبوع");
  const [search, setSearch] = useState("");

  const filteredMessages = useMemo(() => {
    return messages.filter((msg) => {
      const matchType = activeFilter === "all" || msg.type === activeFilter;
      const matchStatus =
        activeStatus === "الكل" ? true : msg.status === activeStatus;
      const matchSearch =
        !search ||
        msg.phone.includes(search) ||
        msg.name.includes(search) ||
        msg.text.includes(search);
      return matchType && matchStatus && matchSearch;
    });
  }, [activeFilter, activeStatus, search]);

  return (
    <section dir="rtl" className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold text-gray-800">سجل الرسائل الصادرة</h1>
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
            <select
              value={range}
              onChange={(event) => setRange(event.target.value)}
              className="h-9 rounded-lg border border-gray-300 bg-transparent px-2 text-sm"
            >
              {rangeOptions.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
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
                  <td className="py-3 text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                      <span className="text-brand-500">✓✓</span>
                      <span className="line-clamp-1">{msg.text}</span>
                    </div>
                  </td>
                  <td className="py-3 text-sm text-gray-500">
                    <button className="rounded border border-gray-300 px-2 py-1 text-xs text-brand-600">
                      {msg.action}
                    </button>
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
                    لا توجد بيانات متاحة للعرض حسب الخيارات أعلاه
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
