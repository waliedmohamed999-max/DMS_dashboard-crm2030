"use client";
import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { fetchJson } from "@/lib/api";
import { Campaign, Channel } from "@/types/crm";
import Badge from "@/components/ui/badge/Badge";
import CampaignModal from "@/components/modals/CampaignModal";
import { usePermissions } from "@/hooks/usePermissions";

type Paged<T> = {
  data: T[];
  meta: { page: number; pageSize: number; total: number; totalPages: number };
  summary?: {
    total: number;
    sent: number;
    delivered: number;
    replied: number;
  };
};

const statusMap: Record<
  string,
  { label: string; color: "success" | "warning" | "info" | "dark" }
> = {
  draft: { label: "مسودة", color: "dark" },
  running: { label: "جارية", color: "success" },
  paused: { label: "متوقفة", color: "warning" },
  completed: { label: "منتهية", color: "info" },
};

export default function CampaignsPage() {
  const { can, ready } = usePermissions();
  const canManage = ready && can("campaigns.manage");
  const [campaigns, setCampaigns] = useState<Paged<Campaign> | null>(null);
  const [channels, setChannels] = useState<Channel[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [editingCampaign, setEditingCampaign] = useState<Campaign | null>(null);
  const [isDiscountOpen, setIsDiscountOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<
    | "list"
    | "create"
    | "discounts"
    | "stats"
    | "retarget"
    | "sending"
    | "schedule"
    | "ads"
  >("list");
  const [statusFilter, setStatusFilter] = useState<"all" | Campaign["status"]>(
    "all"
  );
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [channelFilter, setChannelFilter] = useState("all");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [refreshTick, setRefreshTick] = useState(0);

  const qs = useMemo(() => {
    const params = new URLSearchParams();
    params.set("page", String(page));
    params.set("pageSize", "10");
    if (query) params.set("q", query);
    if (statusFilter !== "all") params.set("status", statusFilter);
    if (channelFilter !== "all") params.set("channelId", channelFilter);
    if (dateFrom) params.set("from", dateFrom);
    if (dateTo) params.set("to", dateTo);
    return params.toString();
  }, [page, query, statusFilter, channelFilter, dateFrom, dateTo]);

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        setError("");
        const res = await fetchJson<Paged<Campaign>>(`/api/campaigns?${qs}`);
        setCampaigns(res);
      } catch {
        setError("تعذر تحميل الحملات. حاول مرة أخرى.");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [qs, refreshTick]);

  useEffect(() => {
    fetchJson<{ data?: Channel[] } | Channel[]>("/api/channels").then((res) =>
      setChannels(Array.isArray(res) ? res : res.data || [])
    );
  }, []);

  const summary = campaigns?.summary;
  const deliveryRate = summary?.sent
    ? Math.round((summary.delivered / summary.sent) * 100)
    : 0;

  const seedCampaigns = async () => {
    if (!canManage) return;
    if (!channels.length) return;
    const statuses: Campaign["status"][] = [
      "draft",
      "running",
      "paused",
      "completed",
    ];
    const picks = Array.from({ length: 4 }).map((_, index) => {
      const sent = 500 + index * 250 + Math.floor(Math.random() * 300);
      const delivered = Math.floor(sent * (0.7 + Math.random() * 0.25));
      const replied = Math.floor(delivered * (0.05 + Math.random() * 0.15));
      return {
        name: `حملة تجريبية ${Date.now() % 10000}-${index + 1}`,
        channelId: channels[index % channels.length].id,
        status: statuses[index % statuses.length],
        sent,
        delivered,
        replied,
      };
    });
    try {
      await Promise.all(
        picks.map((payload) =>
          fetchJson<Campaign>("/api/campaigns", {
            method: "POST",
            body: JSON.stringify(payload),
          })
        )
      );
      setPage(1);
      setRefreshTick((tick) => tick + 1);
    } catch {
      setError("تعذر إنشاء البيانات التجريبية. تأكد من القنوات وقاعدة البيانات.");
    }
  };

  const [discountCodes, setDiscountCodes] = useState<
    { id: string; code: string; orders: number; revenue: number; discountTotal: number }[]
  >([
    {
      id: "d-01",
      code: "DMS10",
      orders: 46,
      revenue: 13348,
      discountTotal: 2737,
    },
    {
      id: "d-02",
      code: "WELC20",
      orders: 24,
      revenue: 7030,
      discountTotal: 900,
    },
    {
      id: "d-03",
      code: "VIP15",
      orders: 11,
      revenue: 3314,
      discountTotal: 1172,
    },
  ]);
  const [discountForm, setDiscountForm] = useState({
    code: "",
    orders: "",
    revenue: "",
    discountTotal: "",
  });

  const retargeting = [
    { id: "r-01", name: "سلات متروكة جديدة", size: 8200, status: "نشطة" },
    { id: "r-02", name: "زوار لم يشتروا", size: 4200, status: "نشطة" },
    { id: "r-03", name: "عملاء غير نشطين", size: 2600, status: "متوقفة" },
  ];

  const sendingQueue = [
    {
      id: "q-01",
      name: "حملة اليوم 10-3",
      sent: 96,
      delivered: 55,
      pending: 23,
      status: "جارية",
    },
    {
      id: "q-02",
      name: "حملة اليوم الوطني 4",
      sent: 9543,
      delivered: 5139,
      pending: 2666,
      status: "قيد الإرسال",
    },
  ];

  const schedule = [
    {
      id: "s-01",
      name: "حملة اليوم 10-3",
      date: "2026-02-03",
      time: "04:00",
      channel: "WhatsApp",
      status: "مجدولة",
    },
    {
      id: "s-02",
      name: "حملة سلات متروكة",
      date: "2026-02-05",
      time: "19:30",
      channel: "Instagram",
      status: "مجدولة",
    },
  ];

  const adsMessages = [
    {
      id: "a-01",
      name: "رسالة السلات المتروكة",
      template: "سلات متروكة",
      sent: 380,
      delivered: 301,
    },
    {
      id: "a-02",
      name: "حالة الطلب ملغي",
      template: "حالة الطلب ملغي",
      sent: 220,
      delivered: 201,
    },
  ];

  return (
    <section dir="rtl" className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-gray-800">الحملات التسويقية</h1>
          <p className="mt-1 text-sm text-gray-500">تتبع الحملات وأداء الرسائل.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => seedCampaigns()}
            className={`rounded-lg px-4 py-2 text-sm ${
              canManage
                ? "border border-gray-200 text-gray-700"
                : "cursor-not-allowed bg-gray-100 text-gray-400"
            }`}
            title="إضافة بيانات تجريبية"
            disabled={!canManage}
          >
            بيانات تجريبية
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-gray-200 bg-white p-4">
          <p className="text-sm text-gray-500">إجمالي الحملات</p>
          <p className="mt-2 text-2xl font-semibold text-gray-800">
            {summary?.total ?? 0}
          </p>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-4">
          <p className="text-sm text-gray-500">الرسائل المرسلة</p>
          <p className="mt-2 text-2xl font-semibold text-gray-800">
            {summary?.sent ?? 0}
          </p>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-4">
          <p className="text-sm text-gray-500">تم التسليم</p>
          <p className="mt-2 text-2xl font-semibold text-gray-800">
            {summary?.delivered ?? 0}
          </p>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-4">
          <p className="text-sm text-gray-500">نسبة التسليم</p>
          <p className="mt-2 text-2xl font-semibold text-gray-800">
            {deliveryRate}%
          </p>
        </div>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              className="rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-700"
              title="قيد التطوير"
            >
              فيديو تدريب
            </button>
            <Link
              href="/campaigns/send"
              className={`rounded-lg px-4 py-2 text-sm ${
                canManage
                  ? "bg-brand-500 text-white"
                  : "pointer-events-none bg-gray-200 text-gray-400"
              }`}
            >
              بدء إرسال الحملة
            </Link>
            <Link
              href="/ads-messages"
              className="rounded-lg border border-gray-200 px-4 py-2 text-sm text-gray-700"
            >
              رسائل الدعاية
            </Link>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button className="rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-700">
              قائمة الحملات
            </button>
            <button
              onClick={() => canManage && setIsModalOpen(true)}
              className={`rounded-lg px-4 py-2 text-sm ${
                canManage
                  ? "bg-brand-500 text-white"
                  : "cursor-not-allowed bg-gray-200 text-gray-400"
              }`}
            >
              إنشاء حملة +
            </button>
            <div className="flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-700">
              الحملات المؤرشفة
              <span className="inline-flex items-center rounded-full border border-gray-300 px-2 text-xs">
                OFF
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-4">
        <div className="flex flex-wrap items-center gap-2">
          {[
            { key: "list", label: "قائمة الحملات" },
            { key: "create", label: "إنشاء حملة +" },
            { key: "discounts", label: "أكواد الخصومات" },
            { key: "stats", label: "إحصائية الحملات" },
            { key: "retarget", label: "إعادة الاستهداف" },
            { key: "sending", label: "جاري الإرسال" },
            { key: "schedule", label: "جدول الإرسال" },
            { key: "ads", label: "رسائل الدعاية" },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => {
                if (tab.key === "create") {
                  if (canManage) setIsModalOpen(true);
                  setActiveTab("create");
                  return;
                }
                setActiveTab(tab.key as typeof activeTab);
              }}
              className={`rounded-lg px-4 py-2 text-sm ${
                activeTab === tab.key
                  ? "bg-brand-500 text-white"
                  : "border border-gray-200 text-gray-700"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {activeTab === "list" && (
      <div className="rounded-2xl border border-gray-200 bg-white p-4">
        <div className="flex flex-wrap items-center gap-3">
          <input
            className="h-10 w-64 rounded-lg border border-gray-300 px-3 text-sm"
            placeholder="بحث باسم الحملة"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setPage(1);
            }}
          />
          <select
            className="h-10 rounded-lg border border-gray-300 px-3 text-sm"
            value={channelFilter}
            onChange={(event) => {
              setChannelFilter(event.target.value);
              setPage(1);
            }}
          >
            <option value="all">كل القنوات</option>
            {channels.map((channel) => (
              <option key={channel.id} value={channel.id}>
                {channel.name}
              </option>
            ))}
          </select>
          <input
            type="date"
            className="h-10 rounded-lg border border-gray-300 px-3 text-sm"
            value={dateFrom}
            onChange={(event) => {
              setDateFrom(event.target.value);
              setPage(1);
            }}
          />
          <input
            type="date"
            className="h-10 rounded-lg border border-gray-300 px-3 text-sm"
            value={dateTo}
            onChange={(event) => {
              setDateTo(event.target.value);
              setPage(1);
            }}
          />
          {(["all", "running", "paused", "draft", "completed"] as const).map(
            (status) => (
              <button
                key={status}
                onClick={() => {
                  setStatusFilter(status);
                  setPage(1);
                }}
                className={`rounded-full px-4 py-2 text-sm ${
                  statusFilter === status
                    ? "bg-brand-500 text-white"
                    : "border border-gray-200 text-gray-600"
                }`}
              >
                {status === "all" ? "الكل" : statusMap[status]?.label || status}
              </button>
            )
          )}
        </div>
      </div>
      )}

      {activeTab === "list" && (
      <div className="rounded-2xl border border-gray-200 bg-white p-6">
        {error && (
          <div className="mb-4 rounded-lg border border-error-200 bg-error-50 px-4 py-3 text-sm text-error-700">
            {error}
          </div>
        )}
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead className="border-b border-gray-100">
              <tr>
                <th className="py-3 text-start text-theme-xs font-medium text-gray-500">#</th>
                <th className="py-3 text-start text-theme-xs font-medium text-gray-500">اسم الحملة</th>
                <th className="py-3 text-start text-theme-xs font-medium text-gray-500">القناة</th>
                <th className="py-3 text-start text-theme-xs font-medium text-gray-500">الأرقام</th>
                <th className="py-3 text-start text-theme-xs font-medium text-gray-500">الرسائل</th>
                <th className="py-3 text-start text-theme-xs font-medium text-gray-500">الحالة</th>
                <th className="py-3 text-start text-theme-xs font-medium text-gray-500">الإجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {loading && (
                <tr>
                  <td colSpan={7} className="py-6 text-center text-sm text-gray-400">
                    جارٍ تحميل البيانات...
                  </td>
                </tr>
              )}
              {!loading &&
                (campaigns?.data || []).map((campaign, index) => {
                  const status = statusMap[campaign.status];
                  return (
                    <tr key={campaign.id}>
                      <td className="py-3 text-sm text-gray-500">
                        {(campaigns?.meta.page - 1) *
                          (campaigns?.meta.pageSize || 0) +
                          index +
                          1}
                      </td>
                      <td className="py-3 text-sm text-gray-700">{campaign.name}</td>
                      <td className="py-3 text-sm text-gray-500">{campaign.channel}</td>
                      <td className="py-3 text-sm text-gray-500">{campaign.stats.sent}</td>
                      <td className="py-3 text-sm text-gray-500">{campaign.stats.delivered}</td>
                      <td className="py-3">
                        <Badge size="sm" color={status?.color || "light"}>
                          {status?.label || campaign.status}
                        </Badge>
                      </td>
                      <td className="py-3 text-sm text-gray-500">
                        <div className="flex items-center gap-2">
                          <button
                            className={`rounded border px-2 py-1 text-xs ${
                              canManage
                                ? "border-gray-300"
                                : "cursor-not-allowed border-gray-200 text-gray-400"
                          }`}
                            disabled={!canManage}
                            onClick={() => {
                              if (!canManage) return;
                              setEditingCampaign(campaign);
                              setIsEditOpen(true);
                            }}
                          >
                            تعديل
                          </button>
                          <button
                            className="rounded border border-gray-300 px-2 py-1 text-xs"
                            title="قيد التطوير"
                          >
                            تقرير
                          </button>
                          <button
                            className={`rounded border px-2 py-1 text-xs ${
                              canManage
                                ? "border-gray-300"
                                : "cursor-not-allowed border-gray-200 text-gray-400"
                          }`}
                            disabled={!canManage}
                            onClick={async () => {
                              if (!canManage) return;
                              await fetchJson<Campaign>("/api/campaigns", {
                                method: "POST",
                                body: JSON.stringify({
                                  name: `${campaign.name} (نسخة)`,
                                  channelId: campaign.channelId,
                                  status: campaign.status,
                                  sent: campaign.stats.sent,
                                  delivered: campaign.stats.delivered,
                                  replied: campaign.stats.replied,
                                }),
                              });
                              setPage(1);
                              setRefreshTick((tick) => tick + 1);
                            }}
                          >
                            نسخ
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              {!loading && !campaigns?.data?.length && (
                <tr>
                  <td colSpan={7} className="py-6 text-center text-sm text-gray-400">
                    لا توجد حملات حالياً.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {campaigns && (
          <div className="mt-4 flex items-center justify-between text-sm text-gray-600">
            <span>
              الصفحة {campaigns.meta.page} من {campaigns.meta.totalPages}
            </span>
            <div className="flex gap-2">
              <button
                className="rounded border border-gray-300 px-3 py-1"
                disabled={campaigns.meta.page <= 1}
                onClick={() => setPage((p) => Math.max(p - 1, 1))}
              >
                السابق
              </button>
              <button
                className="rounded border border-gray-300 px-3 py-1"
                disabled={campaigns.meta.page >= campaigns.meta.totalPages}
                onClick={() => setPage((p) => p + 1)}
              >
                التالي
              </button>
            </div>
          </div>
        )}
      </div>
      )}

      {activeTab === "discounts" && (
        <div className="rounded-2xl border border-gray-200 bg-white p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-800">أكواد الخصومات</h2>
          <button
            onClick={() => setIsDiscountOpen(true)}
            className="rounded-lg bg-brand-500 px-4 py-2 text-sm text-white"
          >
            إضافة كود
          </button>
        </div>
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead className="border-b border-gray-100">
                <tr>
                  <th className="py-3 text-start text-theme-xs font-medium text-gray-500">الكود</th>
                  <th className="py-3 text-start text-theme-xs font-medium text-gray-500">عدد الطلبات</th>
                  <th className="py-3 text-start text-theme-xs font-medium text-gray-500">المبيعات بعد الخصم</th>
                  <th className="py-3 text-start text-theme-xs font-medium text-gray-500">إجمالي الخصم</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {discountCodes.map((row) => (
                  <tr key={row.id}>
                    <td className="py-3 text-sm text-gray-700">{row.code}</td>
                    <td className="py-3 text-sm text-gray-500">{row.orders}</td>
                    <td className="py-3 text-sm text-gray-500">{row.revenue}</td>
                    <td className="py-3 text-sm text-gray-500">{row.discountTotal}</td>
                  </tr>
                ))}
                {!discountCodes.length && (
                  <tr>
                    <td
                      colSpan={4}
                      className="py-6 text-center text-sm text-gray-400"
                    >
                      لا توجد أكواد خصم حالياً.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === "stats" && (
        <div className="rounded-2xl border border-gray-200 bg-white p-6">
          <h2 className="text-lg font-semibold text-gray-800">إحصائية الحملات</h2>
          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
            {(campaigns?.data || []).slice(0, 4).map((campaign) => (
              <div key={campaign.id} className="rounded-xl border border-gray-200 p-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">{campaign.name}</span>
                  <Badge size="sm" color={statusMap[campaign.status]?.color || "light"}>
                    {statusMap[campaign.status]?.label || campaign.status}
                  </Badge>
                </div>
                <div className="mt-3 grid grid-cols-3 gap-3 text-center text-sm text-gray-600">
                  <div>
                    <div className="text-lg font-semibold text-gray-800">
                      {campaign.stats.sent}
                    </div>
                    إرسال
                  </div>
                  <div>
                    <div className="text-lg font-semibold text-gray-800">
                      {campaign.stats.delivered}
                    </div>
                    تسليم
                  </div>
                  <div>
                    <div className="text-lg font-semibold text-gray-800">
                      {campaign.stats.replied}
                    </div>
                    ردود
                  </div>
                </div>
              </div>
            ))}
            {!campaigns?.data?.length && (
              <p className="text-sm text-gray-400">لا توجد بيانات حالياً.</p>
            )}
          </div>
        </div>
      )}

      {activeTab === "retarget" && (
        <div className="rounded-2xl border border-gray-200 bg-white p-6">
          <h2 className="text-lg font-semibold text-gray-800">إعادة الاستهداف</h2>
          <div className="mt-4 overflow-x-auto">
            <table className="min-w-full">
              <thead className="border-b border-gray-100">
                <tr>
                  <th className="py-3 text-start text-theme-xs font-medium text-gray-500">القائمة</th>
                  <th className="py-3 text-start text-theme-xs font-medium text-gray-500">الحجم</th>
                  <th className="py-3 text-start text-theme-xs font-medium text-gray-500">الحالة</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {retargeting.map((row) => (
                  <tr key={row.id}>
                    <td className="py-3 text-sm text-gray-700">{row.name}</td>
                    <td className="py-3 text-sm text-gray-500">{row.size}</td>
                    <td className="py-3 text-sm text-gray-500">{row.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === "sending" && (
        <div className="rounded-2xl border border-gray-200 bg-white p-6">
          <h2 className="text-lg font-semibold text-gray-800">جاري الإرسال</h2>
          <div className="mt-4 overflow-x-auto">
            <table className="min-w-full">
              <thead className="border-b border-gray-100">
                <tr>
                  <th className="py-3 text-start text-theme-xs font-medium text-gray-500">الحملة</th>
                  <th className="py-3 text-start text-theme-xs font-medium text-gray-500">مرسل</th>
                  <th className="py-3 text-start text-theme-xs font-medium text-gray-500">تم التسليم</th>
                  <th className="py-3 text-start text-theme-xs font-medium text-gray-500">قيد الإرسال</th>
                  <th className="py-3 text-start text-theme-xs font-medium text-gray-500">الحالة</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {sendingQueue.map((row) => (
                  <tr key={row.id}>
                    <td className="py-3 text-sm text-gray-700">{row.name}</td>
                    <td className="py-3 text-sm text-gray-500">{row.sent}</td>
                    <td className="py-3 text-sm text-gray-500">{row.delivered}</td>
                    <td className="py-3 text-sm text-gray-500">{row.pending}</td>
                    <td className="py-3 text-sm text-gray-500">{row.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === "schedule" && (
        <div className="rounded-2xl border border-gray-200 bg-white p-6">
          <h2 className="text-lg font-semibold text-gray-800">جدول الإرسال</h2>
          <div className="mt-4 overflow-x-auto">
            <table className="min-w-full">
              <thead className="border-b border-gray-100">
                <tr>
                  <th className="py-3 text-start text-theme-xs font-medium text-gray-500">الحملة</th>
                  <th className="py-3 text-start text-theme-xs font-medium text-gray-500">التاريخ</th>
                  <th className="py-3 text-start text-theme-xs font-medium text-gray-500">الوقت</th>
                  <th className="py-3 text-start text-theme-xs font-medium text-gray-500">القناة</th>
                  <th className="py-3 text-start text-theme-xs font-medium text-gray-500">الحالة</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {schedule.map((row) => (
                  <tr key={row.id}>
                    <td className="py-3 text-sm text-gray-700">{row.name}</td>
                    <td className="py-3 text-sm text-gray-500">{row.date}</td>
                    <td className="py-3 text-sm text-gray-500">{row.time}</td>
                    <td className="py-3 text-sm text-gray-500">{row.channel}</td>
                    <td className="py-3 text-sm text-gray-500">{row.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === "ads" && (
        <div className="rounded-2xl border border-gray-200 bg-white p-6">
          <h2 className="text-lg font-semibold text-gray-800">رسائل الدعاية</h2>
          <div className="mt-4 overflow-x-auto">
            <table className="min-w-full">
              <thead className="border-b border-gray-100">
                <tr>
                  <th className="py-3 text-start text-theme-xs font-medium text-gray-500">الرسالة</th>
                  <th className="py-3 text-start text-theme-xs font-medium text-gray-500">القالب</th>
                  <th className="py-3 text-start text-theme-xs font-medium text-gray-500">مرسل</th>
                  <th className="py-3 text-start text-theme-xs font-medium text-gray-500">تم التسليم</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {adsMessages.map((row) => (
                  <tr key={row.id}>
                    <td className="py-3 text-sm text-gray-700">{row.name}</td>
                    <td className="py-3 text-sm text-gray-500">{row.template}</td>
                    <td className="py-3 text-sm text-gray-500">{row.sent}</td>
                    <td className="py-3 text-sm text-gray-500">{row.delivered}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <CampaignModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        channels={channels}
        onCreate={async (payload) => {
          if (!canManage) return;
          await fetchJson<Campaign>("/api/campaigns", {
            method: "POST",
            body: JSON.stringify({
              name: payload.name || "حملة جديدة",
              channelId: payload.channelId,
              status: payload.status,
              sent: payload.sent,
              delivered: payload.delivered,
              replied: payload.replied,
            }),
          });
          setPage(1);
          setRefreshTick((tick) => tick + 1);
        }}
      />

      <CampaignModal
        isOpen={isEditOpen}
        onClose={() => setIsEditOpen(false)}
        channels={channels}
        title="تعديل الحملة"
        submitLabel="حفظ التعديلات"
        initialValues={{
          name: editingCampaign?.name,
          channelId: editingCampaign?.channelId,
          status: editingCampaign?.status,
          sent: editingCampaign?.stats.sent,
          delivered: editingCampaign?.stats.delivered,
          replied: editingCampaign?.stats.replied,
        }}
        onUpdate={async (payload) => {
          if (!editingCampaign || !canManage) return;
          const updated = await fetchJson<Campaign>(
            `/api/campaigns/${editingCampaign.id}`,
            {
              method: "PATCH",
              body: JSON.stringify({
                name: payload.name,
                channelId: payload.channelId,
                status: payload.status,
                sent: payload.sent,
                delivered: payload.delivered,
                replied: payload.replied,
              }),
            }
          );
          setCampaigns((prev) => {
            if (!prev) return prev;
            return {
              ...prev,
              data: prev.data.map((item) =>
                item.id === updated.id ? updated : item
              ),
            };
          });
          setRefreshTick((tick) => tick + 1);
        }}
      />

      {isDiscountOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-lg">
            <h3 className="text-lg font-semibold text-gray-800">إضافة كود خصم</h3>
            <p className="mt-1 text-sm text-gray-500">
              أضف كود جديد وستظهر البيانات مباشرة في الجدول.
            </p>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <input
                className="h-10 rounded-lg border border-gray-300 px-3 text-sm"
                placeholder="الكود"
                value={discountForm.code}
                onChange={(event) =>
                  setDiscountForm((prev) => ({ ...prev, code: event.target.value }))
                }
              />
              <input
                className="h-10 rounded-lg border border-gray-300 px-3 text-sm"
                placeholder="عدد الطلبات"
                type="number"
                min="0"
                value={discountForm.orders}
                onChange={(event) =>
                  setDiscountForm((prev) => ({ ...prev, orders: event.target.value }))
                }
              />
              <input
                className="h-10 rounded-lg border border-gray-300 px-3 text-sm"
                placeholder="المبيعات بعد الخصم"
                type="number"
                min="0"
                value={discountForm.revenue}
                onChange={(event) =>
                  setDiscountForm((prev) => ({ ...prev, revenue: event.target.value }))
                }
              />
              <input
                className="h-10 rounded-lg border border-gray-300 px-3 text-sm"
                placeholder="إجمالي الخصم"
                type="number"
                min="0"
                value={discountForm.discountTotal}
                onChange={(event) =>
                  setDiscountForm((prev) => ({
                    ...prev,
                    discountTotal: event.target.value,
                  }))
                }
              />
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <button
                className="rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-700"
                onClick={() => setIsDiscountOpen(false)}
              >
                إلغاء
              </button>
              <button
                className="rounded-lg bg-brand-500 px-4 py-2 text-sm text-white"
                onClick={() => {
                  if (!discountForm.code.trim()) return;
                  setDiscountCodes((prev) => [
                    {
                      id: `d-${Date.now()}`,
                      code: discountForm.code.trim(),
                      orders: Number(discountForm.orders) || 0,
                      revenue: Number(discountForm.revenue) || 0,
                      discountTotal: Number(discountForm.discountTotal) || 0,
                    },
                    ...prev,
                  ]);
                  setDiscountForm({
                    code: "",
                    orders: "",
                    revenue: "",
                    discountTotal: "",
                  });
                  setIsDiscountOpen(false);
                }}
              >
                حفظ
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
