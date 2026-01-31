"use client";
import React, { useEffect, useMemo, useRef, useState } from "react";
import CustomersTable from "@/components/tables/CustomersTable";
import { Modal } from "@/components/ui/modal";
import { fetchJson } from "@/lib/api";
import { usePermissions } from "@/hooks/usePermissions";
import { Customer } from "@/types/crm";
import * as XLSX from "xlsx";

type Paged<T> = {
  data: T[];
  summary?: { total: number; totalOrders: number; totalSpent: number };
  meta: { page: number; pageSize: number; total: number; totalPages: number };
};

export default function CustomersPage() {
  const { can, ready } = usePermissions();
  const canManage = ready && can("customers.manage");

  const [customers, setCustomers] = useState<Paged<Customer> | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [country, setCountry] = useState("");
  const [minOrders, setMinOrders] = useState("");
  const [minSpent, setMinSpent] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [refreshTick, setRefreshTick] = useState(0);

  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [creating, setCreating] = useState(false);
  const [createError, setCreateError] = useState<string | null>(null);
  const [createForm, setCreateForm] = useState({
    name: "",
    phone: "",
    email: "",
    country: "",
  });

  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [importing, setImporting] = useState(false);
  const [importError, setImportError] = useState<string | null>(null);
  const [importSummary, setImportSummary] = useState<{ ok: number; failed: number } | null>(
    null
  );

  const qs = useMemo(() => {
    const params = new URLSearchParams();
    params.set("page", String(page));
    params.set("pageSize", String(pageSize));
    if (query) params.set("q", query);
    if (country) params.set("country", country);
    if (minOrders) params.set("minOrders", minOrders);
    if (minSpent) params.set("minSpent", minSpent);
    if (fromDate) params.set("from", fromDate);
    if (toDate) params.set("to", toDate);
    return params.toString();
  }, [query, country, minOrders, minSpent, fromDate, toDate, page, pageSize]);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    fetchJson<Paged<Customer>>(`/api/customers?${qs}`)
      .then((data) => {
        if (cancelled) return;
        setCustomers(data);
      })
      .catch(() => {
        if (cancelled) return;
        setError("تعذر تحميل بيانات العملاء. حاول مرة أخرى.");
      })
      .finally(() => {
        if (cancelled) return;
        setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [qs, refreshTick]);

  const handleCreate = async () => {
    if (!createForm.name.trim()) {
      setCreateError("اسم العميل مطلوب.");
      return;
    }
    setCreateError(null);
    setCreating(true);
    try {
      await fetchJson<Customer>("/api/customers", {
        method: "POST",
        body: JSON.stringify({
          name: createForm.name.trim(),
          phone: createForm.phone.trim(),
          email: createForm.email.trim(),
          country: createForm.country.trim(),
        }),
      });
      setIsCreateOpen(false);
      setCreateForm({ name: "", phone: "", email: "", country: "" });
      setRefreshTick((t) => t + 1);
    } catch (err) {
      setCreateError("تعذر إضافة العميل حالياً.");
    } finally {
      setCreating(false);
    }
  };

  const seedCustomers = async () => {
    if (!canManage) return;
    setError(null);
    const samples = [
      {
        name: "أحمد السعيد",
        phone: "966512345678",
        email: "ahmad@example.com",
        country: "السعودية",
      },
      {
        name: "نورة العتيبي",
        phone: "966501112233",
        email: "noura@example.com",
        country: "السعودية",
      },
      {
        name: "سارة محمد",
        phone: "971501234567",
        email: "sara@example.com",
        country: "الإمارات",
      },
    ];
    try {
      await Promise.all(
        samples.map((customer) =>
          fetchJson<Customer>("/api/customers", {
            method: "POST",
            body: JSON.stringify(customer),
          })
        )
      );
      setRefreshTick((t) => t + 1);
    } catch (err) {
      setError("تعذر إضافة بيانات تجريبية.");
    }
  };

  const handleImport = async (file: File) => {
    if (!canManage) return;
    setImporting(true);
    setImportError(null);
    setImportSummary(null);
    try {
      const buffer = await file.arrayBuffer();
      const workbook = XLSX.read(buffer, { type: "array" });
      const sheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[sheetName];
      const rows = XLSX.utils.sheet_to_json<(string | number | null)[]>(worksheet, {
        header: 1,
        defval: "",
      });
      if (rows.length < 2) {
        setImportError("الملف لا يحتوي على بيانات.");
        return;
      }

      const headerRow = rows[0].map((cell) => String(cell).trim());
      const normalize = (value: string) =>
        value
          .replace(/\s+/g, " ")
          .replace("الإلكتروني", "الكتروني")
          .toLowerCase();

      const headerMap: Record<string, number> = {};
      headerRow.forEach((raw, index) => {
        const key = normalize(raw);
        if (key.includes("name") || key.includes("اسم")) headerMap.name = index;
        if (key.includes("phone") || key.includes("جوال") || key.includes("هاتف"))
          headerMap.phone = index;
        if (key.includes("email") || key.includes("بريد")) headerMap.email = index;
        if (key.includes("country") || key.includes("دولة")) headerMap.country = index;
        if (key.includes("address") || key.includes("عنوان")) headerMap.address = index;
      });

      if (headerMap.name === undefined) {
        setImportError("يجب أن يحتوي الملف على عمود الاسم.");
        return;
      }

      const toText = (value: unknown) => String(value ?? "").trim();
      const payloads = rows.slice(1).map((row) => {
        const name = toText(row[headerMap.name]);
        const phone =
          headerMap.phone !== undefined ? toText(row[headerMap.phone]) : "";
        const email =
          headerMap.email !== undefined ? toText(row[headerMap.email]) : "";
        const country =
          headerMap.country !== undefined ? toText(row[headerMap.country]) : "";
        const address =
          headerMap.address !== undefined ? toText(row[headerMap.address]) : "";
        return {
          name,
          phone,
          email,
          country: country || address,
        };
      });

      const validPayloads = payloads.filter((row) => row.name);
      if (!validPayloads.length) {
        setImportError("لا توجد سجلات صالحة للاستيراد.");
        return;
      }

      let ok = 0;
      let failed = 0;
      for (const row of validPayloads) {
        try {
          await fetchJson<Customer>("/api/customers", {
            method: "POST",
            body: JSON.stringify(row),
          });
          ok += 1;
        } catch {
          failed += 1;
        }
      }
      setImportSummary({ ok, failed });
      setRefreshTick((t) => t + 1);
    } catch (err) {
      setImportError("تعذر قراءة الملف. تأكد من صحة البيانات.");
    } finally {
      setImporting(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  const downloadTemplate = () => {
    const headers = ["الاسم", "الجوال", "البريد الإلكتروني", "الدولة", "العنوان"];
    const sample = ["مثال: محمد أحمد", "9665XXXXXXXX", "name@example.com", "السعودية", "الرياض"];
    const ws = XLSX.utils.aoa_to_sheet([headers, sample]);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Customers");
    XLSX.writeFile(wb, "customers-template.xlsx");
  };

  const exportCustomers = () => {
    const rows = (customers?.data || []).map((customer) => ({
      "الاسم": customer.name,
      "الجوال": customer.phone,
      "البريد الإلكتروني": customer.email,
      "الدولة": customer.country,
      "إجمالي الطلبات": customer.totalOrders,
      "إجمالي الإنفاق": customer.totalSpent,
    }));
    const ws = XLSX.utils.json_to_sheet(rows);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Customers");
    XLSX.writeFile(wb, "customers-export.xlsx");
  };

  return (
    <section dir="rtl" className="space-y-4">
      <div>
        <h1 className="text-xl font-bold text-gray-800">العملاء</h1>
        <p className="mt-1 text-sm text-gray-500">إدارة بيانات العملاء وسجل المشتريات.</p>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold text-gray-800">إدارة العملاء</h2>
            <p className="text-xs text-gray-500">فلترة ذكية وإضافة سريعة للعملاء.</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              className="rounded-lg border border-gray-200 px-3 py-2 text-xs text-gray-600"
              onClick={() => {
                setQuery("");
                setCountry("");
                setMinOrders("");
                setMinSpent("");
                setFromDate("");
                setToDate("");
                setPage(1);
              }}
            >
              إعادة ضبط الفلاتر
            </button>
            <button
              className={`rounded-lg px-3 py-2 text-xs text-white ${
                canManage ? "bg-emerald-600 hover:bg-emerald-700" : "cursor-not-allowed bg-gray-300"
              }`}
              disabled={!canManage}
              onClick={seedCustomers}
              title={!canManage ? "لا تملك صلاحية إضافة بيانات تجريبية" : "إضافة بيانات تجريبية"}
            >
              بيانات تجريبية
            </button>
            <button
              className={`rounded-lg px-3 py-2 text-xs text-white ${
                canManage ? "bg-blue-600 hover:bg-blue-700" : "cursor-not-allowed bg-gray-300"
              }`}
              disabled={!canManage || importing}
              onClick={() => fileInputRef.current?.click()}
              title={!canManage ? "لا تملك صلاحية الاستيراد" : "استيراد العملاء من ملف"}
            >
              {importing ? "جارٍ الاستيراد..." : "استيراد ملف"}
            </button>
            <button
              className="rounded-lg border border-gray-200 px-3 py-2 text-xs text-gray-600"
              onClick={downloadTemplate}
            >
              تحميل نموذج الاستيراد
            </button>
            <button
              className="rounded-lg border border-gray-200 px-3 py-2 text-xs text-gray-600"
              onClick={exportCustomers}
              disabled={!customers?.data?.length}
            >
              تصدير العملاء
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".xlsx,.xls,.csv"
              className="hidden"
              onChange={(event) => {
                const file = event.target.files?.[0];
                if (file) {
                  handleImport(file);
                }
              }}
            />
            <button
              className="rounded-lg bg-primary px-4 py-2 text-xs text-white hover:bg-primary/90"
              onClick={() => setIsCreateOpen(true)}
            >
              عميل جديد +
            </button>
          </div>
        </div>

        <div className="grid gap-3 md:grid-cols-3">
          <div className="rounded-xl border border-gray-100 bg-gray-50 p-4">
            <p className="text-xs text-gray-500">إجمالي العملاء</p>
            <p className="mt-2 text-2xl font-semibold text-gray-800">
              {customers?.summary?.total ?? customers?.meta.total ?? 0}
            </p>
          </div>
          <div className="rounded-xl border border-gray-100 bg-gray-50 p-4">
            <p className="text-xs text-gray-500">إجمالي الطلبات</p>
            <p className="mt-2 text-2xl font-semibold text-gray-800">
              {customers?.summary?.totalOrders ?? 0}
            </p>
          </div>
          <div className="rounded-xl border border-gray-100 bg-gray-50 p-4">
            <p className="text-xs text-gray-500">إجمالي الإنفاق</p>
            <p className="mt-2 text-2xl font-semibold text-gray-800">
              {customers?.summary?.totalSpent ?? 0} ر.س
            </p>
          </div>
        </div>

        <div className="mt-4 grid gap-3 lg:grid-cols-3">
          <input
            className="h-10 rounded-lg border border-gray-300 px-3 text-sm"
            placeholder="بحث بالاسم أو البريد أو الهاتف"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setPage(1);
            }}
          />
          <input
            className="h-10 rounded-lg border border-gray-300 px-3 text-sm"
            placeholder="الدولة"
            value={country}
            onChange={(event) => {
              setCountry(event.target.value);
              setPage(1);
            }}
          />
          <div className="flex gap-2">
            <input
              className="h-10 w-full rounded-lg border border-gray-300 px-3 text-sm"
              placeholder="أقل عدد طلبات"
              value={minOrders}
              onChange={(event) => {
                setMinOrders(event.target.value);
                setPage(1);
              }}
            />
            <input
              className="h-10 w-full rounded-lg border border-gray-300 px-3 text-sm"
              placeholder="أقل إجمالي إنفاق"
              value={minSpent}
              onChange={(event) => {
                setMinSpent(event.target.value);
                setPage(1);
              }}
            />
          </div>
          <div className="flex gap-2">
            <input
              type="date"
              className="h-10 w-full rounded-lg border border-gray-300 px-3 text-sm"
              value={fromDate}
              onChange={(event) => {
                setFromDate(event.target.value);
                setPage(1);
              }}
            />
            <input
              type="date"
              className="h-10 w-full rounded-lg border border-gray-300 px-3 text-sm"
              value={toDate}
              onChange={(event) => {
                setToDate(event.target.value);
                setPage(1);
              }}
            />
          </div>
          <select
            className="h-10 rounded-lg border border-gray-300 px-3 text-sm"
            value={pageSize}
            onChange={(event) => {
              setPageSize(Number(event.target.value));
              setPage(1);
            }}
          >
            <option value={10}>10 عناصر</option>
            <option value={20}>20 عنصر</option>
            <option value={50}>50 عنصر</option>
            <option value={100}>100 عنصر</option>
          </select>
        </div>

        {loading ? (
          <p className="text-sm text-gray-500">جارٍ تحميل العملاء...</p>
        ) : error ? (
          <p className="text-sm text-red-600">{error}</p>
        ) : (
          <>
            <div className="mt-4">
              <CustomersTable
                customers={customers?.data || []}
                onSelect={(customer) => setSelectedCustomer(customer)}
              />
            </div>
            {customers && (
              <div className="mt-4 flex items-center justify-between text-sm text-gray-600">
                <span>
                  الصفحة {customers.meta.page} من {customers.meta.totalPages}
                </span>
                <div className="flex gap-2">
                  <button
                    className="rounded border border-gray-300 px-3 py-1"
                    disabled={customers.meta.page <= 1}
                    onClick={() => setPage((p) => Math.max(p - 1, 1))}
                  >
                    السابق
                  </button>
                  <button
                    className="rounded border border-gray-300 px-3 py-1"
                    disabled={customers.meta.page >= customers.meta.totalPages}
                    onClick={() => setPage((p) => p + 1)}
                  >
                    التالي
                  </button>
                </div>
              </div>
            )}
          </>
        )}
        {importError && <p className="mt-3 text-sm text-red-600">{importError}</p>}
        {importSummary && (
          <p className="mt-3 text-sm text-emerald-700">
            تم استيراد {importSummary.ok} عميل، وفشل {importSummary.failed}.
          </p>
        )}
      </div>

      <Modal isOpen={isCreateOpen} onClose={() => setIsCreateOpen(false)} className="w-full max-w-2xl p-6">
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-800">إضافة عميل جديد</h3>
            <p className="text-xs text-gray-500">أدخل بيانات العميل الأساسية لإضافته.</p>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            <input
              className="h-11 rounded-lg border border-gray-300 px-3 text-sm"
              placeholder="اسم العميل"
              value={createForm.name}
              onChange={(event) => setCreateForm((prev) => ({ ...prev, name: event.target.value }))}
            />
            <input
              className="h-11 rounded-lg border border-gray-300 px-3 text-sm"
              placeholder="رقم الجوال"
              value={createForm.phone}
              onChange={(event) => setCreateForm((prev) => ({ ...prev, phone: event.target.value }))}
            />
            <input
              className="h-11 rounded-lg border border-gray-300 px-3 text-sm"
              placeholder="البريد الإلكتروني"
              value={createForm.email}
              onChange={(event) => setCreateForm((prev) => ({ ...prev, email: event.target.value }))}
            />
            <input
              className="h-11 rounded-lg border border-gray-300 px-3 text-sm"
              placeholder="الدولة"
              value={createForm.country}
              onChange={(event) => setCreateForm((prev) => ({ ...prev, country: event.target.value }))}
            />
          </div>
          {createError && <p className="text-sm text-red-600">{createError}</p>}
          <div className="flex items-center justify-end gap-2">
            <button
              className="rounded-lg border border-gray-200 px-4 py-2 text-sm text-gray-600"
              onClick={() => setIsCreateOpen(false)}
            >
              إلغاء
            </button>
            <button
              className="rounded-lg bg-primary px-4 py-2 text-sm text-white disabled:opacity-60"
              disabled={creating}
              onClick={handleCreate}
            >
              {creating ? "جارٍ الحفظ..." : "حفظ العميل"}
            </button>
          </div>
        </div>
      </Modal>

      <Modal
        isOpen={Boolean(selectedCustomer)}
        onClose={() => setSelectedCustomer(null)}
        className="w-full max-w-xl p-6"
      >
        {selectedCustomer && (
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold text-gray-800">تفاصيل العميل</h3>
              <p className="text-xs text-gray-500">ملخص سريع لبيانات العميل.</p>
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              <div className="rounded-lg border border-gray-100 bg-gray-50 p-3 text-sm">
                <p className="text-xs text-gray-500">الاسم</p>
                <p className="mt-1 font-medium text-gray-800">{selectedCustomer.name}</p>
              </div>
              <div className="rounded-lg border border-gray-100 bg-gray-50 p-3 text-sm">
                <p className="text-xs text-gray-500">الجوال</p>
                <p className="mt-1 font-medium text-gray-800">{selectedCustomer.phone}</p>
              </div>
              <div className="rounded-lg border border-gray-100 bg-gray-50 p-3 text-sm">
                <p className="text-xs text-gray-500">البريد الإلكتروني</p>
                <p className="mt-1 font-medium text-gray-800">{selectedCustomer.email}</p>
              </div>
              <div className="rounded-lg border border-gray-100 bg-gray-50 p-3 text-sm">
                <p className="text-xs text-gray-500">الدولة</p>
                <p className="mt-1 font-medium text-gray-800">{selectedCustomer.country}</p>
              </div>
              <div className="rounded-lg border border-gray-100 bg-gray-50 p-3 text-sm">
                <p className="text-xs text-gray-500">إجمالي الطلبات</p>
                <p className="mt-1 font-medium text-gray-800">{selectedCustomer.totalOrders}</p>
              </div>
              <div className="rounded-lg border border-gray-100 bg-gray-50 p-3 text-sm">
                <p className="text-xs text-gray-500">إجمالي الإنفاق</p>
                <p className="mt-1 font-medium text-gray-800">{selectedCustomer.totalSpent} ر.س</p>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
