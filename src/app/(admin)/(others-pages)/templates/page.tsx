"use client";
import React, { useEffect, useMemo, useState } from "react";
import { fetchJson } from "@/lib/api";
import { Template } from "@/types/crm";
import Badge from "@/components/ui/badge/Badge";
import { Modal } from "@/components/ui/modal";
import { usePermissions } from "@/hooks/usePermissions";

type Paged<T> = {
  data: T[];
  meta: { page: number; pageSize: number; total: number; totalPages: number };
};

type UiStatus = "معتمد" | "قيد المراجعة" | "مرفوض" | "متوقف";

type TemplateRow = {
  id: string;
  name: string;
  language: string;
  status: UiStatus;
  variablesCount: number;
  updatedAt: string;
  rejectionReason?: string;
};

const statusOptions: UiStatus[] = ["معتمد", "قيد المراجعة", "مرفوض", "متوقف"];

const statusBadgeMap: Record<
  UiStatus,
  { label: string; color: "success" | "warning" | "danger" | "secondary" }
> = {
  "معتمد": { label: "معتمد", color: "success" },
  "قيد المراجعة": { label: "قيد المراجعة", color: "warning" },
  "مرفوض": { label: "مرفوض", color: "danger" },
  "متوقف": { label: "متوقف", color: "secondary" },
};

const mockTemplates: TemplateRow[] = [
  {
    id: "tmp-001",
    name: "تأكيد الطلب",
    language: "ar",
    status: "معتمد",
    variablesCount: 2,
    updatedAt: "2026-01-28T11:20:00.000Z",
  },
  {
    id: "tmp-002",
    name: "سلة متروكة",
    language: "ar",
    status: "قيد المراجعة",
    variablesCount: 3,
    updatedAt: "2026-01-27T09:10:00.000Z",
  },
  {
    id: "tmp-003",
    name: "تنبيه الشحن",
    language: "ar",
    status: "مرفوض",
    variablesCount: 1,
    updatedAt: "2026-01-26T15:45:00.000Z",
    rejectionReason: "صياغة غير متوافقة مع سياسات واتساب",
  },
  {
    id: "tmp-004",
    name: "عرض نهاية الأسبوع",
    language: "ar",
    status: "متوقف",
    variablesCount: 4,
    updatedAt: "2026-01-24T18:00:00.000Z",
  },
];

const categoryOptions = ["Utility", "Marketing", "Authentication"];

export default function TemplatesPage() {
  const { can } = usePermissions();
  const [templates, setTemplates] = useState<Paged<Template> | null>(null);
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState("");
  const [selectedStatus, setSelectedStatus] = useState<UiStatus | "all">("all");
  const [statusOverrides, setStatusOverrides] = useState<Record<string, UiStatus>>({});
  const [isComposerOpen, setIsComposerOpen] = useState(false);
  const [composerMode, setComposerMode] = useState<"create" | "campaign" | "edit">("create");
  const [activeTemplate, setActiveTemplate] = useState<TemplateRow | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const qs = useMemo(() => {
    const params = new URLSearchParams();
    params.set("page", String(page));
    params.set("pageSize", "10");
    if (query) params.set("q", query);
    const apiStatus =
      selectedStatus === "معتمد"
        ? "approved"
        : selectedStatus === "قيد المراجعة"
        ? "pending"
        : "";
    if (apiStatus) params.set("status", apiStatus);
    return params.toString();
  }, [page, query, selectedStatus]);

  useEffect(() => {
    let mounted = true;
    fetchJson<Paged<Template>>(`/api/templates?${qs}`)
      .then((data) => {
        if (mounted) setTemplates(data);
      })
      .catch(() => {
        if (mounted) setTemplates(null);
      });
    return () => {
      mounted = false;
    };
  }, [qs]);

  const resolvedRows = useMemo<TemplateRow[]>(() => {
    const source = templates?.data?.length
      ? templates.data.map((template) => {
          const baseStatus: UiStatus =
            template.status === "approved" ? "معتمد" : "قيد المراجعة";
          const status = statusOverrides[template.id] || baseStatus;
          return {
            id: template.id,
            name: template.name,
            language: template.language,
            status,
            variablesCount: template.variablesCount,
            updatedAt: template.updatedAt || new Date().toISOString(),
            rejectionReason:
              status === "مرفوض"
                ? "لم يتم اعتماد القالب بسبب صياغة غير واضحة."
                : undefined,
          };
        })
      : mockTemplates.map((item) => ({
          ...item,
          status: statusOverrides[item.id] || item.status,
        }));

    if (selectedStatus === "all") return source;
    return source.filter((item) => item.status === selectedStatus);
  }, [templates, selectedStatus, statusOverrides]);

  const meta = templates?.meta || {
    page: 1,
    pageSize: 10,
    total: resolvedRows.length,
    totalPages: 1,
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "-";
    return date.toLocaleString("ar-SA", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  };

  const openComposer = (mode: "create" | "campaign" | "edit", row?: TemplateRow) => {
    setComposerMode(mode);
    setActiveTemplate(row || null);
    setIsComposerOpen(true);
  };

  const toggleDisable = (row: TemplateRow) => {
    setStatusOverrides((prev) => ({
      ...prev,
      [row.id]: prev[row.id] === "متوقف" ? "معتمد" : "متوقف",
    }));
  };

  const handleCopy = (row: TemplateRow) => {
    setCopiedId(row.id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  return (
    <section dir="rtl" className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-gray-800">إدارة قناة واتساب</h1>
          <p className="mt-1 text-sm text-gray-500">
            إدارة نماذج ورسائل واتساب المعتمدة وإطلاق الحملات مباشرة.
          </p>
        </div>
        <button
          className="rounded-lg bg-brand-500 px-4 py-2 text-sm font-medium text-white"
          onClick={() => openComposer("create")}
        >
          إنشاء نموذج
        </button>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-6">
        <div className="mb-4 flex flex-wrap items-center gap-3">
          <input
            className="h-10 w-64 rounded-lg border border-gray-300 px-3 text-sm"
            placeholder="بحث باسم النموذج أو الرسالة"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setPage(1);
            }}
          />
          <div className="flex flex-wrap gap-2">
            <button
              className={`rounded-full px-4 py-1 text-xs ${
                selectedStatus === "all"
                  ? "bg-brand-500 text-white"
                  : "border border-gray-200 text-gray-600"
              }`}
              onClick={() => setSelectedStatus("all")}
            >
              الكل
            </button>
            {statusOptions.map((status) => (
              <button
                key={status}
                className={`rounded-full px-4 py-1 text-xs ${
                  selectedStatus === status
                    ? "bg-brand-500 text-white"
                    : "border border-gray-200 text-gray-600"
                }`}
                onClick={() => setSelectedStatus(status)}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead className="border-b border-gray-100">
              <tr>
                <th className="py-3 text-start text-theme-xs font-medium text-gray-500">#</th>
                <th className="py-3 text-start text-theme-xs font-medium text-gray-500">
                  اسم النموذج
                </th>
                <th className="py-3 text-start text-theme-xs font-medium text-gray-500">
                  اللغة
                </th>
                <th className="py-3 text-start text-theme-xs font-medium text-gray-500">
                  الحالة
                </th>
                <th className="py-3 text-start text-theme-xs font-medium text-gray-500">
                  عدد المتغيرات
                </th>
                <th className="py-3 text-start text-theme-xs font-medium text-gray-500">
                  آخر تعديل
                </th>
                <th className="py-3 text-start text-theme-xs font-medium text-gray-500">
                  إجراء سريع
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {resolvedRows.map((template, index) => (
                <tr key={template.id}>
                  <td className="py-3 text-sm text-gray-500">
                    {(meta.page - 1) * (meta.pageSize || 0) + index + 1}
                  </td>
                  <td className="py-3 text-sm text-gray-700">
                    <div className="font-medium text-gray-800">{template.name}</div>
                    {template.rejectionReason && template.status === "مرفوض" && (
                      <div className="mt-1 text-xs text-rose-500">
                        سبب الرفض: {template.rejectionReason}
                      </div>
                    )}
                  </td>
                  <td className="py-3 text-sm text-gray-500">{template.language}</td>
                  <td className="py-3">
                    <Badge size="sm" color={statusBadgeMap[template.status].color}>
                      {statusBadgeMap[template.status].label}
                    </Badge>
                  </td>
                  <td className="py-3 text-sm text-gray-500">{template.variablesCount}</td>
                  <td className="py-3 text-sm text-gray-500">
                    {formatDate(template.updatedAt)}
                  </td>
                  <td className="py-3 text-sm text-gray-500">
                    <div className="flex flex-wrap gap-2">
                      <button
                        className={`rounded border px-2 py-1 text-xs ${
                          can("campaigns.manage")
                            ? "border-gray-300"
                            : "cursor-not-allowed border-gray-200 text-gray-400"
                        }`}
                        disabled={!can("campaigns.manage")}
                        onClick={() => openComposer("campaign", template)}
                      >
                        استخدام في حملة
                      </button>
                      <button
                        className={`rounded border px-2 py-1 text-xs ${
                          can("templates.manage")
                            ? "border-gray-300"
                            : "cursor-not-allowed border-gray-200 text-gray-400"
                        }`}
                        disabled={!can("templates.manage")}
                        onClick={() => openComposer("edit", template)}
                      >
                        تعديل
                      </button>
                      <button
                        className="rounded border border-gray-300 px-2 py-1 text-xs"
                        onClick={() => handleCopy(template)}
                      >
                        {copiedId === template.id ? "تم النسخ" : "نسخ"}
                      </button>
                      <button
                        className="rounded border border-gray-300 px-2 py-1 text-xs"
                        onClick={() => toggleDisable(template)}
                      >
                        {statusOverrides[template.id] === "متوقف" || template.status === "متوقف"
                          ? "تفعيل"
                          : "تعطيل"}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {!resolvedRows.length && (
                <tr>
                  <td colSpan={7} className="py-6 text-center text-sm text-gray-400">
                    لا توجد نماذج حالياً.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="mt-4 flex items-center justify-between text-sm text-gray-600">
          <span>
            الصفحة {meta.page} من {meta.totalPages}
          </span>
          <div className="flex gap-2">
            <button
              className="rounded border border-gray-300 px-3 py-1"
              disabled={meta.page <= 1}
              onClick={() => setPage((p) => Math.max(p - 1, 1))}
            >
              السابق
            </button>
            <button
              className="rounded border border-gray-300 px-3 py-1"
              disabled={meta.page >= meta.totalPages}
              onClick={() => setPage((p) => p + 1)}
            >
              التالي
            </button>
          </div>
        </div>
      </div>

      <Modal
        isOpen={isComposerOpen}
        onClose={() => setIsComposerOpen(false)}
        className="max-w-4xl p-6"
      >
        <div className="space-y-5">
          <div>
            <h2 className="text-lg font-semibold text-gray-800">
              {composerMode === "create"
                ? "إنشاء نموذج واتساب"
                : composerMode === "edit"
                ? "تعديل نموذج واتساب"
                : "إطلاق حملة واتساب"}
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              نفس واجهة واتساب الرسمية مع توحيد التجربة داخل النظام.
            </p>
          </div>

          <div className="grid gap-4 lg:grid-cols-3">
            <div className="rounded-xl border border-gray-100 bg-gray-50 p-4 lg:col-span-2">
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="text-xs text-gray-500">اسم النموذج</label>
                  <input
                    className="mt-1 h-10 w-full rounded-lg border border-gray-200 px-3 text-sm"
                    placeholder={activeTemplate?.name || "مثال: تأكيد الطلب"}
                  />
                </div>
                <div>
                  <label className="text-xs text-gray-500">نوع القالب</label>
                  <select className="mt-1 h-10 w-full rounded-lg border border-gray-200 px-3 text-sm">
                    {categoryOptions.map((option) => (
                      <option key={option}>{option}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs text-gray-500">اللغة</label>
                  <input
                    className="mt-1 h-10 w-full rounded-lg border border-gray-200 px-3 text-sm"
                    placeholder="ar"
                  />
                </div>
                <div>
                  <label className="text-xs text-gray-500">الرأس (Header)</label>
                  <select className="mt-1 h-10 w-full rounded-lg border border-gray-200 px-3 text-sm">
                    <option>بدون رأس</option>
                    <option>نص</option>
                    <option>صورة</option>
                    <option>فيديو</option>
                  </select>
                </div>
              </div>

              <div className="mt-3">
                <label className="text-xs text-gray-500">نص الرسالة</label>
                <textarea
                  className="mt-1 h-28 w-full rounded-lg border border-gray-200 px-3 py-2 text-sm"
                  placeholder="اكتب نص الرسالة وعرّف المتغيرات مثل: {{1}}"
                ></textarea>
              </div>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="text-xs text-gray-500">نص التذييل</label>
                  <input
                    className="mt-1 h-10 w-full rounded-lg border border-gray-200 px-3 text-sm"
                    placeholder="تذييل اختياري"
                  />
                </div>
                <div>
                  <label className="text-xs text-gray-500">الأزرار (CTA)</label>
                  <select className="mt-1 h-10 w-full rounded-lg border border-gray-200 px-3 text-sm">
                    <option>بدون أزرار</option>
                    <option>زر رابط</option>
                    <option>زر اتصال</option>
                    <option>زر رد سريع</option>
                  </select>
                </div>
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                <button className="rounded-lg border border-gray-200 px-3 py-2 text-xs text-gray-700">
                  إضافة متغير
                </button>
                <button className="rounded-lg border border-gray-200 px-3 py-2 text-xs text-gray-700">
                  إضافة زر
                </button>
                <button className="rounded-lg bg-brand-500 px-3 py-2 text-xs text-white">
                  معاينة القالب
                </button>
              </div>
            </div>

            <div className="space-y-4">
              <div className="rounded-xl border border-gray-100 bg-gray-50 p-4">
                <h3 className="text-sm font-semibold text-gray-800">معاينة واتساب</h3>
                <div className="mt-3 rounded-lg border border-gray-200 bg-white p-3 text-xs text-gray-600">
                  <p className="font-semibold">{activeTemplate?.name || "عنوان الرسالة"}</p>
                  <p className="mt-2">{"مرحبًا {{1}}، تم استلام طلبك رقم {{2}} بنجاح."}</p>
                  <div className="mt-3 flex flex-col gap-2">
                    <span className="rounded-md border border-gray-200 px-2 py-1 text-center">عرض الطلب</span>
                    <span className="rounded-md border border-gray-200 px-2 py-1 text-center">خدمة العملاء</span>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-gray-100 bg-gray-50 p-4">
                <h3 className="text-sm font-semibold text-gray-800">إطلاق الحملة</h3>
                <p className="mt-2 text-xs text-gray-500">اختيار الجمهور وجدولة الإرسال.</p>
                <div className="mt-3 space-y-2">
                  <input
                    className="h-10 w-full rounded-lg border border-gray-200 px-3 text-xs"
                    placeholder="الجمهور المستهدف"
                  />
                  <select className="h-10 w-full rounded-lg border border-gray-200 px-3 text-xs">
                    <option>إرسال فوري</option>
                    <option>جدولة</option>
                  </select>
                  <input
                    className="h-10 w-full rounded-lg border border-gray-200 px-3 text-xs"
                    placeholder="تاريخ الإرسال"
                  />
                </div>
                <button className="mt-3 w-full rounded-lg bg-brand-500 px-4 py-2 text-sm text-white">
                  إطلاق الحملة
                </button>
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-2">
            <button
              onClick={() => setIsComposerOpen(false)}
              className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
              type="button"
            >
              إغلاق
            </button>
            <button
              className="rounded-lg bg-brand-500 px-4 py-2 text-sm font-medium text-white hover:bg-brand-600"
              type="button"
            >
              حفظ النموذج
            </button>
          </div>
        </div>
      </Modal>
    </section>
  );
}
