"use client";
import React, { useMemo, useState } from "react";
import { Table, TableBody, TableCell, TableHeader, TableRow } from "@/components/ui/table";

const initialTickets = [
  {
    id: "TCK-1024",
    subject: "تعذر إتمام الدفع عبر البطاقة",
    customer: "أحمد الناصر",
    channel: "WhatsApp",
    status: "جديدة",
    priority: "عالية",
    assignee: "سارة",
    createdAt: "2026-01-29 10:20",
    updatedAt: "2026-01-31 09:12",
    slaHours: 6,
    tags: ["دفع", "متجر"],
  },
  {
    id: "TCK-1025",
    subject: "طلب استرجاع - لم يصل الطلب",
    customer: "محمد سالم",
    channel: "Instagram",
    status: "قيد المعالجة",
    priority: "متوسطة",
    assignee: "خالد",
    createdAt: "2026-01-30 14:40",
    updatedAt: "2026-01-31 08:50",
    slaHours: 12,
    tags: ["استرجاع", "شحن"],
  },
  {
    id: "TCK-1026",
    subject: "تحديث رقم الجوال في الحساب",
    customer: "نورة العتيبي",
    channel: "Email",
    status: "محلولة",
    priority: "منخفضة",
    assignee: "سارة",
    createdAt: "2026-01-27 09:05",
    updatedAt: "2026-01-29 12:10",
    slaHours: 24,
    tags: ["حساب"],
  },
  {
    id: "TCK-1027",
    subject: "استفسار عن فاتورة ضريبية",
    customer: "Rana H.",
    channel: "Facebook",
    status: "قيد المعالجة",
    priority: "متوسطة",
    assignee: "محمد",
    createdAt: "2026-01-31 11:00",
    updatedAt: "2026-01-31 11:20",
    slaHours: 8,
    tags: ["فاتورة"],
  },
  {
    id: "TCK-1028",
    subject: "شكوى حول تأخر الرد",
    customer: "فواز كعبي",
    channel: "WhatsApp",
    status: "متأخرة",
    priority: "عالية",
    assignee: "—",
    createdAt: "2026-01-29 08:00",
    updatedAt: "2026-01-31 10:40",
    slaHours: 4,
    tags: ["خدمة"],
  },
];

const statusOptions = ["الكل", "جديدة", "قيد المعالجة", "محلولة", "متأخرة"];
const priorityOptions = ["الكل", "عالية", "متوسطة", "منخفضة"];
const channelOptions = ["الكل", "WhatsApp", "Instagram", "Facebook", "Email"];

function Badge({ label, tone }) {
  const tones = {
    green: "bg-emerald-50 text-emerald-700 border-emerald-100",
    yellow: "bg-amber-50 text-amber-700 border-amber-100",
    red: "bg-rose-50 text-rose-700 border-rose-100",
    blue: "bg-blue-50 text-blue-700 border-blue-100",
    gray: "bg-gray-50 text-gray-700 border-gray-200",
  };
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs ${tones[tone]}`}>
      {label}
    </span>
  );
}

export default function TicketingSystemPage() {
  const [tickets, setTickets] = useState(initialTickets);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("الكل");
  const [priority, setPriority] = useState("الكل");
  const [channel, setChannel] = useState("الكل");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const filtered = useMemo(() => {
    return tickets.filter((ticket) => {
      const matchesQuery =
        ticket.subject.includes(query) ||
        ticket.customer.includes(query) ||
        ticket.id.toLowerCase().includes(query.toLowerCase());
      const matchesStatus = status === "الكل" || ticket.status === status;
      const matchesPriority = priority === "الكل" || ticket.priority === priority;
      const matchesChannel = channel === "الكل" || ticket.channel === channel;
      return matchesQuery && matchesStatus && matchesPriority && matchesChannel;
    });
  }, [tickets, query, status, priority, channel]);

  const totalPages = Math.max(Math.ceil(filtered.length / pageSize), 1);
  const paged = filtered.slice((page - 1) * pageSize, page * pageSize);

  const summary = {
    total: tickets.length,
    open: tickets.filter((t) => t.status === "جديدة" || t.status === "قيد المعالجة").length,
    overdue: tickets.filter((t) => t.status === "متأخرة").length,
    resolved: tickets.filter((t) => t.status === "محلولة").length,
  };

  return (
    <section dir="rtl" className="space-y-4">
      <div>
        <h1 className="text-xl font-bold text-gray-800">نظام التذاكر</h1>
        <p className="mt-1 text-sm text-gray-500">
          متابعة الحالات والتصعيدات مع مؤشرات SLA وتوزيع العمل.
        </p>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold text-gray-800">نظرة عامة</h2>
            <p className="text-xs text-gray-500">مؤشرات سريعة عن أداء التذاكر.</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button className="rounded-lg bg-primary px-4 py-2 text-xs text-white hover:bg-primary/90">
              إنشاء تذكرة
            </button>
            <button className="rounded-lg border border-gray-200 px-3 py-2 text-xs text-gray-600">
              تصدير
            </button>
          </div>
        </div>

        <div className="grid gap-3 md:grid-cols-4">
          <div className="rounded-xl border border-gray-100 bg-gray-50 p-4">
            <p className="text-xs text-gray-500">إجمالي التذاكر</p>
            <p className="mt-2 text-2xl font-semibold text-gray-800">{summary.total}</p>
          </div>
          <div className="rounded-xl border border-gray-100 bg-gray-50 p-4">
            <p className="text-xs text-gray-500">مفتوحة</p>
            <p className="mt-2 text-2xl font-semibold text-gray-800">{summary.open}</p>
          </div>
          <div className="rounded-xl border border-gray-100 bg-gray-50 p-4">
            <p className="text-xs text-gray-500">متأخرة</p>
            <p className="mt-2 text-2xl font-semibold text-gray-800">{summary.overdue}</p>
          </div>
          <div className="rounded-xl border border-gray-100 bg-gray-50 p-4">
            <p className="text-xs text-gray-500">محلولة</p>
            <p className="mt-2 text-2xl font-semibold text-gray-800">{summary.resolved}</p>
          </div>
        </div>

        <div className="grid gap-3 lg:grid-cols-4">
          <input
            className="h-10 rounded-lg border border-gray-300 px-3 text-sm"
            placeholder="بحث بالرقم أو العميل أو الموضوع"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setPage(1);
            }}
          />
          <select
            className="h-10 rounded-lg border border-gray-300 px-3 text-sm"
            value={status}
            onChange={(event) => {
              setStatus(event.target.value);
              setPage(1);
            }}
          >
            {statusOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          <select
            className="h-10 rounded-lg border border-gray-300 px-3 text-sm"
            value={priority}
            onChange={(event) => {
              setPriority(event.target.value);
              setPage(1);
            }}
          >
            {priorityOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          <select
            className="h-10 rounded-lg border border-gray-300 px-3 text-sm"
            value={channel}
            onChange={(event) => {
              setChannel(event.target.value);
              setPage(1);
            }}
          >
            {channelOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          <select
            className="h-10 rounded-lg border border-gray-300 px-3 text-sm"
            value={pageSize}
            onChange={(event) => {
              setPageSize(Number(event.target.value));
              setPage(1);
            }}
          >
            <option value={5}>5 عناصر</option>
            <option value={10}>10 عناصر</option>
            <option value={20}>20 عنصر</option>
          </select>
        </div>

        <div className="rounded-xl border border-gray-100">
          <div className="max-w-full overflow-x-auto">
            <Table>
              <TableHeader className="border-b border-gray-100">
                <TableRow>
                  <TableCell isHeader className="py-3 text-start text-theme-xs font-medium text-gray-500">
                    رقم التذكرة
                  </TableCell>
                  <TableCell isHeader className="py-3 text-start text-theme-xs font-medium text-gray-500">
                    الموضوع
                  </TableCell>
                  <TableCell isHeader className="py-3 text-start text-theme-xs font-medium text-gray-500">
                    العميل
                  </TableCell>
                  <TableCell isHeader className="py-3 text-start text-theme-xs font-medium text-gray-500">
                    القناة
                  </TableCell>
                  <TableCell isHeader className="py-3 text-start text-theme-xs font-medium text-gray-500">
                    الحالة
                  </TableCell>
                  <TableCell isHeader className="py-3 text-start text-theme-xs font-medium text-gray-500">
                    الأولوية
                  </TableCell>
                  <TableCell isHeader className="py-3 text-start text-theme-xs font-medium text-gray-500">
                    المكلّف
                  </TableCell>
                  <TableCell isHeader className="py-3 text-start text-theme-xs font-medium text-gray-500">
                    آخر تحديث
                  </TableCell>
                  <TableCell isHeader className="py-3 text-start text-theme-xs font-medium text-gray-500">
                    SLA
                  </TableCell>
                </TableRow>
              </TableHeader>
              <TableBody className="divide-y divide-gray-100">
                {paged.map((ticket) => {
                  const statusTone =
                    ticket.status === "محلولة"
                      ? "green"
                      : ticket.status === "متأخرة"
                      ? "red"
                      : ticket.status === "قيد المعالجة"
                      ? "blue"
                      : "yellow";
                  const priorityTone =
                    ticket.priority === "عالية"
                      ? "red"
                      : ticket.priority === "متوسطة"
                      ? "yellow"
                      : "green";
                  return (
                    <TableRow key={ticket.id} className="hover:bg-gray-50">
                      <TableCell className="py-3 text-sm font-medium text-gray-800">
                        {ticket.id}
                      </TableCell>
                      <TableCell className="py-3 text-sm text-gray-700">
                        <div className="font-medium">{ticket.subject}</div>
                        <div className="mt-1 flex flex-wrap gap-1">
                          {ticket.tags.map((tag) => (
                            <Badge key={tag} label={tag} tone="gray" />
                          ))}
                        </div>
                      </TableCell>
                      <TableCell className="py-3 text-sm text-gray-700">{ticket.customer}</TableCell>
                      <TableCell className="py-3 text-sm text-gray-700">{ticket.channel}</TableCell>
                      <TableCell className="py-3 text-sm">
                        <Badge label={ticket.status} tone={statusTone} />
                      </TableCell>
                      <TableCell className="py-3 text-sm">
                        <Badge label={ticket.priority} tone={priorityTone} />
                      </TableCell>
                      <TableCell className="py-3 text-sm text-gray-700">{ticket.assignee}</TableCell>
                      <TableCell className="py-3 text-sm text-gray-600">{ticket.updatedAt}</TableCell>
                      <TableCell className="py-3 text-sm text-gray-600">{ticket.slaHours} ساعة</TableCell>
                    </TableRow>
                  );
                })}
                {paged.length === 0 && (
                  <TableRow>
                    <TableCell className="py-6 text-center text-sm text-gray-500" colSpan={9}>
                      لا توجد تذاكر مطابقة للبحث الحالي.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between text-sm text-gray-600">
          <span>
            الصفحة {page} من {totalPages}
          </span>
          <div className="flex gap-2">
            <button
              className="rounded border border-gray-300 px-3 py-1"
              disabled={page <= 1}
              onClick={() => setPage((p) => Math.max(p - 1, 1))}
            >
              السابق
            </button>
            <button
              className="rounded border border-gray-300 px-3 py-1"
              disabled={page >= totalPages}
              onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
            >
              التالي
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
