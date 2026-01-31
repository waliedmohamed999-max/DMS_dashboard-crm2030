"use client";
import React, { useMemo, useState } from "react";

const storeConnections = [
  { id: "zed", name: "زد", status: "متصل", lastSync: "2026-01-31 09:20", orders: 120 },
  { id: "salla", name: "سلة", status: "قيد التفعيل", lastSync: "2026-01-30 17:45", orders: 64 },
];

const orders = [
  {
    id: "ORD-64038909",
    customer: "فواز كعبي",
    phone: "966502488075",
    date: "2026-01-28",
    source: "زد",
    total: "SAR 996.00",
    status: "جديد",
    payment: "مدفوع",
    fulfillment: "قيد التجهيز",
  },
  {
    id: "ORD-64039011",
    customer: "عبدالله",
    phone: "966508880778",
    date: "2026-01-29",
    source: "سلة",
    total: "SAR 249.00",
    status: "قيد الشحن",
    payment: "مدفوع",
    fulfillment: "جاري الشحن",
  },
  {
    id: "ORD-64039277",
    customer: "Rana H.",
    phone: "966545576666",
    date: "2026-01-30",
    source: "زد",
    total: "SAR 129.00",
    status: "ملغي",
    payment: "غير مدفوع",
    fulfillment: "—",
  },
];

const abandonedCarts = [
  {
    id: "CART-1121",
    customer: "ابراهيم الناشري",
    phone: "966537893133",
    date: "2026-01-30",
    source: "زد",
    total: "SAR 410.00",
    items: 3,
    lastStep: "الدفع",
    status: "بانتظار الإرسال",
    lastMessage: "لم يتم الإرسال بعد",
    recovery: "12%",
  },
  {
    id: "CART-1122",
    customer: "Abubakr Dani",
    phone: "966505532063",
    date: "2026-01-31",
    source: "سلة",
    total: "SAR 220.00",
    items: 2,
    lastStep: "العنوان",
    status: "تم الإرسال",
    lastMessage: "تذكير 1 - قبل 2 ساعة",
    recovery: "0%",
  },
];

const tabs = ["الطلبات", "السلات المتروكة", "التكاملات", "التقارير"] as const;

export default function StorePlatformPage() {
  const [activeTab, setActiveTab] = useState<(typeof tabs)[number]>("الطلبات");
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("الكل");
  const [source, setSource] = useState("الكل");
  const [dateRange, setDateRange] = useState("آخر أسبوع");

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const matchesSearch =
        order.id.toLowerCase().includes(search.toLowerCase()) ||
        order.phone.includes(search) ||
        order.customer.includes(search);
      const matchesStatus = status === "الكل" || order.status === status;
      const matchesSource = source === "الكل" || order.source === source;
      return matchesSearch && matchesStatus && matchesSource;
    });
  }, [search, status, source]);

  const filteredCarts = useMemo(() => {
    return abandonedCarts.filter((cart) => {
      const matchesSearch =
        cart.id.toLowerCase().includes(search.toLowerCase()) ||
        cart.phone.includes(search) ||
        cart.customer.includes(search);
      const matchesSource = source === "الكل" || cart.source === source;
      return matchesSearch && matchesSource;
    });
  }, [search, source]);

  const summary = {
    stores: storeConnections.length,
    ordersToday: 18,
    abandoned: abandonedCarts.length,
    revenue: "SAR 14,520",
  };

  return (
    <section dir="rtl" className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-gray-800">منصة المتجر</h1>
          <p className="mt-1 text-sm text-gray-500">
            ربط المتاجر (زد، سلة) وتتبع الطلبات والسلات المتروكة.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button className="rounded-lg border border-gray-200 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
            مزامنة الآن
          </button>
          <button className="rounded-lg bg-brand-500 px-4 py-2 text-sm text-white">
            إعداد الربط
          </button>
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-4">
        <div className="rounded-2xl border border-gray-200 bg-white p-4">
          <p className="text-xs text-gray-500">المتاجر المتصلة</p>
          <p className="mt-2 text-2xl font-semibold text-gray-800">{summary.stores}</p>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-4">
          <p className="text-xs text-gray-500">طلبات اليوم</p>
          <p className="mt-2 text-2xl font-semibold text-gray-800">{summary.ordersToday}</p>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-4">
          <p className="text-xs text-gray-500">السلات المتروكة</p>
          <p className="mt-2 text-2xl font-semibold text-gray-800">{summary.abandoned}</p>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-4">
          <p className="text-xs text-gray-500">إيرادات آخر 7 أيام</p>
          <p className="mt-2 text-2xl font-semibold text-gray-800">{summary.revenue}</p>
        </div>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-4">
        <div className="flex flex-wrap items-center gap-2">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`rounded-full px-4 py-2 text-sm ${
                activeTab === tab ? "bg-brand-500 text-white" : "border border-gray-200 text-gray-600"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-4">
        <div className="flex flex-wrap items-center gap-2">
          <button className="rounded-full bg-brand-500 px-4 py-2 text-sm text-white">
            الحالة (الكل)
          </button>
          <select
            className="h-10 rounded-lg border border-gray-300 px-3 text-sm"
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
          >
            <option>آخر أسبوع</option>
            <option>آخر شهر</option>
            <option>هذا العام</option>
          </select>
          <select
            className="h-10 rounded-lg border border-gray-300 px-3 text-sm"
            value={source}
            onChange={(e) => setSource(e.target.value)}
          >
            <option>الكل</option>
            <option>زد</option>
            <option>سلة</option>
          </select>
          <select
            className="h-10 rounded-lg border border-gray-300 px-3 text-sm"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option>الكل</option>
            <option>جديد</option>
            <option>قيد الشحن</option>
            <option>ملغي</option>
          </select>
          <input
            className="h-10 w-full rounded-lg border border-gray-300 px-3 text-sm sm:w-64"
            placeholder="بحث برقم الطلب أو الجوال أو العميل"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {activeTab === "الطلبات" && (
        <div className="rounded-2xl border border-gray-200 bg-white p-6">
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead className="border-b border-gray-100 text-gray-500 text-theme-xs">
                <tr>
                  <th className="py-3 text-start font-medium">رقم الطلب</th>
                  <th className="py-3 text-start font-medium">اسم العميل</th>
                  <th className="py-3 text-start font-medium">الجوال</th>
                  <th className="py-3 text-start font-medium">التاريخ</th>
                  <th className="py-3 text-start font-medium">المصدر</th>
                  <th className="py-3 text-start font-medium">المبلغ</th>
                  <th className="py-3 text-start font-medium">الدفع</th>
                  <th className="py-3 text-start font-medium">الحالة</th>
                  <th className="py-3 text-start font-medium">التجهيز</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredOrders.map((order) => (
                  <tr key={order.id}>
                    <td className="py-3 text-sm text-gray-600">{order.id}</td>
                    <td className="py-3 text-sm text-gray-700">{order.customer}</td>
                    <td className="py-3 text-sm text-gray-600">{order.phone}</td>
                    <td className="py-3 text-sm text-gray-600">{order.date}</td>
                    <td className="py-3 text-sm text-gray-600">{order.source}</td>
                    <td className="py-3 text-sm text-gray-600">{order.total}</td>
                    <td className="py-3 text-sm text-gray-600">{order.payment}</td>
                    <td className="py-3 text-sm text-gray-600">{order.status}</td>
                    <td className="py-3 text-sm text-gray-600">{order.fulfillment}</td>
                  </tr>
                ))}
                {filteredOrders.length === 0 && (
                  <tr>
                    <td colSpan={9} className="py-6 text-center text-sm text-gray-400">
                      لا توجد طلبات حالياً.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === "السلات المتروكة" && (
        <div className="rounded-2xl border border-gray-200 bg-white p-6 space-y-4">
          <div className="grid gap-3 md:grid-cols-3">
            <div className="rounded-xl border border-gray-100 bg-gray-50 p-4">
              <p className="text-xs text-gray-500">سلات متروكة اليوم</p>
              <p className="mt-2 text-2xl font-semibold text-gray-800">6</p>
            </div>
            <div className="rounded-xl border border-gray-100 bg-gray-50 p-4">
              <p className="text-xs text-gray-500">معدل الاسترجاع</p>
              <p className="mt-2 text-2xl font-semibold text-gray-800">18%</p>
            </div>
            <div className="rounded-xl border border-gray-100 bg-gray-50 p-4">
              <p className="text-xs text-gray-500">رسائل بانتظار الإرسال</p>
              <p className="mt-2 text-2xl font-semibold text-gray-800">3</p>
            </div>
          </div>

          <div className="rounded-xl border border-gray-100 bg-gray-50 p-4 text-sm text-gray-600">
            <p className="font-medium text-gray-800">اقتراحات تحسين الاسترجاع</p>
            <ul className="mt-2 list-disc space-y-1 pr-4 text-xs text-gray-500">
              <li>أرسل تذكير أول بعد 15 دقيقة، وثانٍ بعد 6 ساعات.</li>
              <li>فعّل كوبون خصم ديناميكي للسلات فوق 200 ر.س.</li>
              <li>خصص الرسائل حسب المرحلة الأخيرة (العنوان/الدفع).</li>
              <li>فعّل متابعة تلقائية عبر واتساب + SMS للحالات الحرجة.</li>
            </ul>
          </div>

          <div className="rounded-xl border border-gray-100 p-4">
            <div className="flex flex-wrap items-center gap-3 text-sm text-gray-600">
              <label className="flex items-center gap-2">
                <input type="checkbox" defaultChecked className="h-4 w-4" />
                تفعيل رسائل السلات المتروكة تلقائيًا
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" className="h-4 w-4" />
                إرسال كوبون تلقائي عند عدم الاستجابة
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" defaultChecked className="h-4 w-4" />
                ربط الحالة مع الطلب بعد الاسترجاع
              </label>
              <button className="rounded-lg bg-brand-500 px-4 py-2 text-xs text-white">
                حفظ الإعدادات
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead className="border-b border-gray-100 text-gray-500 text-theme-xs">
                <tr>
                  <th className="py-3 text-start font-medium">رقم السلة</th>
                  <th className="py-3 text-start font-medium">اسم العميل</th>
                  <th className="py-3 text-start font-medium">الجوال</th>
                  <th className="py-3 text-start font-medium">المصدر</th>
                  <th className="py-3 text-start font-medium">قيمة السلة</th>
                  <th className="py-3 text-start font-medium">عدد المنتجات</th>
                  <th className="py-3 text-start font-medium">آخر خطوة</th>
                  <th className="py-3 text-start font-medium">الحالة</th>
                  <th className="py-3 text-start font-medium">آخر رسالة</th>
                  <th className="py-3 text-start font-medium">الاسترجاع</th>
                  <th className="py-3 text-start font-medium">إجراءات</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredCarts.map((cart) => (
                  <tr key={cart.id}>
                    <td className="py-3 text-sm text-gray-600">{cart.id}</td>
                    <td className="py-3 text-sm text-gray-700">{cart.customer}</td>
                    <td className="py-3 text-sm text-gray-600">{cart.phone}</td>
                    <td className="py-3 text-sm text-gray-600">{cart.source}</td>
                    <td className="py-3 text-sm text-gray-600">{cart.total}</td>
                    <td className="py-3 text-sm text-gray-600">{cart.items}</td>
                    <td className="py-3 text-sm text-gray-600">{cart.lastStep}</td>
                    <td className="py-3 text-sm text-gray-600">{cart.status}</td>
                    <td className="py-3 text-sm text-gray-600">{cart.lastMessage}</td>
                    <td className="py-3 text-sm text-gray-600">{cart.recovery}</td>
                    <td className="py-3 text-sm text-gray-600">
                      <div className="flex flex-wrap gap-2">
                        <button className="rounded border border-gray-200 px-3 py-1 text-xs text-gray-600">
                          إرسال تذكير
                        </button>
                        <button className="rounded border border-gray-200 px-3 py-1 text-xs text-gray-600">
                          إرسال كوبون
                        </button>
                        <button className="rounded border border-gray-200 px-3 py-1 text-xs text-gray-600">
                          إنشاء طلب
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {filteredCarts.length === 0 && (
                  <tr>
                    <td colSpan={11} className="py-6 text-center text-sm text-gray-400">
                      لا توجد سلات متروكة حالياً.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === "التكاملات" && (
        <div className="rounded-2xl border border-gray-200 bg-white p-6 space-y-4">
          <div className="grid gap-3 md:grid-cols-2">
            {storeConnections.map((store) => (
              <div key={store.id} className="rounded-xl border border-gray-100 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-gray-800">{store.name}</p>
                    <p className="text-xs text-gray-500">آخر مزامنة: {store.lastSync}</p>
                  </div>
                  <span
                    className={`rounded-full px-3 py-1 text-xs ${
                      store.status === "متصل"
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-amber-50 text-amber-700"
                    }`}
                  >
                    {store.status}
                  </span>
                </div>
                <div className="mt-3 text-xs text-gray-500">
                  طلبات مرتبطة: {store.orders}
                </div>
                <div className="mt-3 flex gap-2">
                  <button className="rounded-lg border border-gray-200 px-3 py-1 text-xs text-gray-600">
                    تفاصيل الربط
                  </button>
                  <button className="rounded-lg bg-brand-500 px-3 py-1 text-xs text-white">
                    إعادة التحقق
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === "التقارير" && (
        <div className="rounded-2xl border border-gray-200 bg-white p-6">
          <div className="grid gap-3 md:grid-cols-3">
            <div className="rounded-xl border border-gray-100 bg-gray-50 p-4">
              <p className="text-xs text-gray-500">معدل استرجاع السلات</p>
              <p className="mt-2 text-2xl font-semibold text-gray-800">18%</p>
            </div>
            <div className="rounded-xl border border-gray-100 bg-gray-50 p-4">
              <p className="text-xs text-gray-500">متوسط قيمة الطلب</p>
              <p className="mt-2 text-2xl font-semibold text-gray-800">SAR 320</p>
            </div>
            <div className="rounded-xl border border-gray-100 bg-gray-50 p-4">
              <p className="text-xs text-gray-500">طلبات تم تسليمها</p>
              <p className="mt-2 text-2xl font-semibold text-gray-800">74%</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
