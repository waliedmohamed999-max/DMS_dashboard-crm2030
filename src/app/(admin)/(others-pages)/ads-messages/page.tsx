"use client";
import React, { useMemo, useState } from "react";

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

const templateOptions = [
  "فلتر نموذج الرسالة",
  "كمل طلبك",
  "حالة الطلب ملغي",
  "حالة الطلب تم التوصيل",
  "رسالة السلات المتروكة",
  "جاري التوصيل",
  "النموذج الرابع 2",
  "النموذج الثالث",
  "اليوم الوطني السعودي",
  "عزنا بطبعات 21",
  "انشاء محادثة",
  "كود خصم إضافي : ( هبة )",
  "شذى VIP طلة تحكى",
  "شذى",
  "هبة2",
];

const rows = [
  {
    id: 1,
    phone: "966537893133",
    name: "إبراهيم الناشري",
    message:
      "لمحت عيني يا إبراهيم الناشري 😍 عرفت تختار والله ... بس تركتنا في السلة تنتظرنا!",
    action: "كمل طلبك",
    status: "قراءة",
    type: "رسالة السلات المتروكة",
    time: "Thu 04.14.35 م",
  },
  {
    id: 2,
    phone: "966508880778",
    name: "عبدالله",
    message:
      "لمحت عيني يا عبدالله 😍 عرفت تختار والله ... بس تركتنا في السلة تنتظرنا! كمل طلبك.",
    action: "كمل طلبك",
    status: "قراءة",
    type: "رسالة السلات المتروكة",
    time: "Wed 12.52.16 م",
  },
  {
    id: 3,
    phone: "966502488075",
    name: "فواز كعبي",
    message:
      "مرحباً فواز كعبي 👋 شكراً لتسوقك من شذى! تم تجهيز طلبك رقم 64038909 ... وسيصل قريباً.",
    action: "تتبع الطلب",
    status: "قراءة",
    type: "حالة الطلب جديد",
    time: "Wed 01.30.03 م",
  },
  {
    id: 4,
    phone: "966545766666",
    name: "خالد القرني",
    message:
      "لمحت عيني يا خالد القرني 😍 عرفت تختار والله ... بس تركتنا في السلة تنتظرنا! كمل.",
    action: "كمل طلبك",
    status: "قراءة",
    type: "رسالة السلات المتروكة",
    time: "Wed 06.32.34 ص",
  },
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

const typeTabs = ["الكل", "رسالة السلات المتروكة", "حالة الطلب جديد"];

export default function AdsMessagesPage() {
  const [range, setRange] = useState("آخر أسبوع");
  const [search, setSearch] = useState("");
  const [activeType, setActiveType] = useState("الكل");
  const [activeStatus, setActiveStatus] = useState("الكل");
  const [templateFilter, setTemplateFilter] = useState("فلتر نموذج الرسالة");

  const filteredRows = useMemo(() => {
    return rows.filter((row) => {
      const matchesSearch =
        !search ||
        row.phone.includes(search) ||
        row.name.includes(search) ||
        row.message.includes(search);
      const matchesType = activeType === "الكل" || row.type === activeType;
      const matchesStatus =
        activeStatus === "الكل" || row.status === activeStatus;
      const matchesTemplate =
        templateFilter === "فلتر نموذج الرسالة" ||
        row.action === templateFilter ||
        row.type === templateFilter;
      return matchesSearch && matchesType && matchesStatus && matchesTemplate;
    });
  }, [activeStatus, activeType, search, templateFilter]);

  return (
    <section dir="rtl" className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold text-gray-800">
          رسائل التنبيهات والدعاية
        </h1>
        <div className="flex items-center gap-2">
          {typeTabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveType(tab)}
              className={`rounded-lg border px-3 py-2 text-sm ${
                activeType === tab
                  ? "border-brand-500 bg-brand-50 text-brand-600"
                  : "border-gray-200 text-gray-600"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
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
            value={templateFilter}
            onChange={(event) => setTemplateFilter(event.target.value)}
            className="h-10 w-72 rounded-lg border border-gray-300 bg-transparent px-3 text-sm"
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
            className="h-10 w-56 rounded-lg border border-gray-300 bg-transparent px-3 text-sm"
            placeholder="بحث برقم الجوال"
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
        <div className="flex flex-wrap items-center gap-2">
          {statusTabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveStatus(tab)}
              className={`rounded-lg border px-3 py-2 text-sm ${
                activeStatus === tab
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
              {filteredRows.map((row) => (
                <tr key={row.id}>
                  <td className="py-3 text-sm text-gray-500">{row.id}</td>
                  <td className="py-3 text-sm text-gray-600">{row.phone}</td>
                  <td className="py-3 text-sm text-gray-700">{row.name}</td>
                  <td className="py-3 text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                      <span className="text-brand-500">✓✓</span>
                      <span className="line-clamp-1">{row.message}</span>
                    </div>
                  </td>
                  <td className="py-3 text-sm text-gray-500">
                    <button className="rounded border border-gray-300 px-2 py-1 text-xs text-brand-600">
                      {row.action}
                    </button>
                  </td>
                  <td className="py-3 text-sm text-gray-500">{row.time}</td>
                </tr>
              ))}
              {filteredRows.length === 0 && (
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
