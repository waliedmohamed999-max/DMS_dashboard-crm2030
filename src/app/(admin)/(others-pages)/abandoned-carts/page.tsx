"use client";
import React from "react";

const abandonedCarts = [
  {
    id: 1,
    group: "سلات",
    cartsCount: 1,
    productsCount: 1,
    cartValue: 249,
    createdAt: "2026-01-29",
  },
  {
    id: 2,
    group: "سلات",
    cartsCount: 2,
    productsCount: 2,
    cartValue: 498,
    createdAt: "2026-01-27",
  },
];

export default function AbandonedCartsPage() {
  return (
    <section dir="rtl" className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-gray-800">السلات المتروكة</h1>
          <p className="mt-1 text-sm text-gray-500">
            متابعة السلات المتروكة واستهداف العملاء.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button className="inline-flex items-center rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm text-gray-700 shadow-theme-xs hover:bg-gray-50">
            الرسائل التفاعلية
          </button>
          <button className="inline-flex items-center rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm text-gray-700 shadow-theme-xs hover:bg-gray-50">
            تقارير السلات المتروكة
          </button>
        </div>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-white/[0.03]">
        <div className="flex flex-wrap items-center gap-2">
          <button className="rounded-full bg-brand-500 px-4 py-2 text-sm text-white">
            قائمة المجموعات
          </button>
          <button className="rounded-full border border-gray-200 px-4 py-2 text-sm text-gray-600">
            إنشاء مجموعة
          </button>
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
                  المجموعة
                </th>
                <th className="py-3 text-start text-theme-xs font-medium text-gray-500">
                  عدد السلات
                </th>
                <th className="py-3 text-start text-theme-xs font-medium text-gray-500">
                  عدد المنتجات
                </th>
                <th className="py-3 text-start text-theme-xs font-medium text-gray-500">
                  قيمة السلات
                </th>
                <th className="py-3 text-start text-theme-xs font-medium text-gray-500">
                  التاريخ
                </th>
                <th className="py-3 text-start text-theme-xs font-medium text-gray-500">
                  الإجراءات
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {abandonedCarts.map((cart) => (
                <tr key={cart.id}>
                  <td className="py-3 text-sm text-gray-500">{cart.id}</td>
                  <td className="py-3 text-sm text-gray-700">{cart.group}</td>
                  <td className="py-3 text-sm text-gray-500">
                    {cart.cartsCount}
                  </td>
                  <td className="py-3 text-sm text-gray-500">
                    {cart.productsCount}
                  </td>
                  <td className="py-3 text-sm text-gray-500">
                    {cart.cartValue}
                  </td>
                  <td className="py-3 text-sm text-gray-500">
                    {cart.createdAt}
                  </td>
                  <td className="py-3 text-sm text-gray-500">
                    <div className="flex items-center gap-2">
                      <button className="rounded border border-gray-300 px-2 py-1 text-xs">
                        عرض
                      </button>
                      <button className="rounded border border-gray-300 px-2 py-1 text-xs">
                        رسالة
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {abandonedCarts.length === 0 && (
                <tr>
                  <td
                    colSpan={7}
                    className="py-6 text-center text-sm text-gray-400"
                  >
                    لا توجد بيانات حالياً.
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
