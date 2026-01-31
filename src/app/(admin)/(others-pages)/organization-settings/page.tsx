"use client";
import React, { useEffect, useMemo, useState } from "react";
import { fetchJson } from "@/lib/api";
import { usePermissions } from "@/hooks/usePermissions";
import { Modal } from "@/components/ui/modal";

type Company = {
  id: string;
  name: string;
  code?: string | null;
  timezone?: string | null;
  logoUrl?: string | null;
};

type UserRow = {
  id: string;
  name?: string | null;
  email: string;
  role: "ADMIN" | "MANAGER" | "AGENT";
  isActive: boolean;
  lastLoginAt?: string | null;
  createdAt?: string | null;
};

type Integration = {
  id: string;
  name: string;
  provider: string;
  status: string;
  webhookUrl?: string | null;
};

type AuditLog = {
  id: string;
  action: string;
  entity: string;
  entityId?: string | null;
  createdAt: string;
  user?: { id: string; name?: string | null; email?: string | null } | null;
};

type Paged<T> = {
  data: T[];
  meta: { page: number; pageSize: number; total: number; totalPages: number };
};

const tabs = ["حساب المنشأة", "الموظفين", "التكاملات", "سجل النشاط"] as const;

type TabKey = (typeof tabs)[number];

export default function OrganizationSettingsPage() {
  const { can } = usePermissions();
  const [activeTab, setActiveTab] = useState<TabKey>("حساب المنشأة");

  const [company, setCompany] = useState<Company | null>(null);
  const [companyForm, setCompanyForm] = useState({
    name: "",
    code: "",
    timezone: "Riyadh (UTC+03:00)",
    logoUrl: "",
  });

  const [users, setUsers] = useState<Paged<UserRow> | null>(null);
  const [userQuery, setUserQuery] = useState("");
  const [userPage, setUserPage] = useState(1);
  const [userRole, setUserRole] = useState("");
  const [userStatus, setUserStatus] = useState("");
  const [createForm, setCreateForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "AGENT",
  });
  const [editingUser, setEditingUser] = useState<UserRow | null>(null);
  const [editForm, setEditForm] = useState({
    name: "",
    email: "",
    role: "AGENT" as UserRow["role"],
    password: "",
    isActive: true,
  });

  const [integrations, setIntegrations] = useState<Integration[]>([]);
  const [integrationForm, setIntegrationForm] = useState({
    name: "",
    provider: "whatsapp",
    status: "disconnected",
    webhookUrl: "",
  });
  const [events, setEvents] = useState<any[]>([]);

  const [auditLogs, setAuditLogs] = useState<Paged<AuditLog> | null>(null);
  const [auditQuery, setAuditQuery] = useState("");
  const [auditPage, setAuditPage] = useState(1);
  const [savingCompany, setSavingCompany] = useState(false);
  const [companyNotice, setCompanyNotice] = useState<string | null>(null);

  const userParams = useMemo(() => {
    const params = new URLSearchParams();
    params.set("page", String(userPage));
    params.set("pageSize", "10");
    if (userQuery) params.set("q", userQuery);
    if (userRole) params.set("role", userRole);
    if (userStatus) params.set("status", userStatus);
    return params.toString();
  }, [userPage, userQuery, userRole, userStatus]);

  const auditParams = useMemo(() => {
    const params = new URLSearchParams();
    params.set("page", String(auditPage));
    params.set("pageSize", "15");
    if (auditQuery) params.set("q", auditQuery);
    return params.toString();
  }, [auditPage, auditQuery]);

  const refreshUsers = () =>
    fetchJson<Paged<UserRow>>(`/api/users?${userParams}`)
      .then(setUsers)
      .catch(() => setUsers({ data: [], meta: { page: 1, pageSize: 10, total: 0, totalPages: 1 } }));

  const refreshIntegrations = () =>
    fetchJson<Integration[]>("/api/integrations").then(setIntegrations).catch(() => setIntegrations([]));

  const refreshEvents = () =>
    fetchJson<any[]>("/api/integrations/events").then(setEvents).catch(() => setEvents([]));

  const refreshAudit = () =>
    fetchJson<Paged<AuditLog>>(`/api/audit?${auditParams}`)
      .then(setAuditLogs)
      .catch(() => setAuditLogs({ data: [], meta: { page: 1, pageSize: 15, total: 0, totalPages: 1 } }));

  useEffect(() => {
    fetchJson<Company | null>("/api/company").then((data) => {
      setCompany(data);
      if (data) {
        setCompanyForm({
          name: data.name || "",
          code: data.code || "",
          timezone: data.timezone || "Riyadh (UTC+03:00)",
          logoUrl: data.logoUrl || "",
        });
      }
    });
  }, []);

  useEffect(() => {
    refreshUsers();
  }, [userParams]);

  useEffect(() => {
    refreshIntegrations();
    refreshEvents();
  }, []);

  useEffect(() => {
    refreshAudit();
  }, [auditParams]);

  const saveCompany = async () => {
    setSavingCompany(true);
    setCompanyNotice(null);
    await fetch("/api/company", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(companyForm),
    });
    setSavingCompany(false);
    setCompanyNotice("تم تحديث بيانات المنشأة بنجاح.");
  };

  const createUser = async () => {
    await fetch("/api/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(createForm),
    });
    setCreateForm({ name: "", email: "", password: "", role: "AGENT" });
    setUserPage(1);
    refreshUsers();
  };

  const updateUser = async (id: string, data: Partial<UserRow> & { password?: string }) => {
    await fetch(`/api/users/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    setUserPage(1);
    refreshUsers();
  };

  const toggleUser = async (id: string, isActive: boolean) => {
    await updateUser(id, { isActive });
  };

  const createIntegration = async () => {
    await fetch("/api/integrations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(integrationForm),
    });
    setIntegrationForm({ name: "", provider: "whatsapp", status: "disconnected", webhookUrl: "" });
    refreshIntegrations();
  };

  const updateIntegration = async (id: string, data: Partial<Integration>) => {
    await fetch(`/api/integrations/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    refreshIntegrations();
  };

  const deleteIntegration = async (id: string) => {
    await fetch(`/api/integrations/${id}`, { method: "DELETE" });
    refreshIntegrations();
  };

  const sendTestWebhook = async (provider: string) => {
    await fetch(`/api/webhooks/${provider}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        eventType: "message",
        channelName: provider,
        customer: { name: "عميل تجريبي", phone: "966500000000" },
        message: { text: "رسالة اختبار من webhook", type: "text" },
      }),
    });
    refreshEvents();
  };

  const userStats = useMemo(() => {
    const total = users?.meta.total ?? 0;
    const active = users?.data.filter((u) => u.isActive).length ?? 0;
    const disabled = total - active;
    return { total, active, disabled };
  }, [users]);

  const integrationStats = useMemo(() => {
    const total = integrations.length;
    const connected = integrations.filter((i) => i.status === "connected").length;
    const pending = integrations.filter((i) => i.status === "pending").length;
    return { total, connected, pending };
  }, [integrations]);

  const auditStats = useMemo(() => {
    const total = auditLogs?.meta.total ?? 0;
    const latest = auditLogs?.data?.[0]?.createdAt;
    return { total, latest };
  }, [auditLogs]);

  return (
    <section dir="rtl" className="space-y-4">
      <div>
        <h1 className="text-xl font-bold text-gray-800">إعدادات المنشأة</h1>
        <p className="mt-1 text-sm text-gray-500">إدارة الحساب، المستخدمين، والتكاملات.</p>
      </div>

      <div className="grid gap-3 md:grid-cols-4">
        <div className="rounded-2xl border border-gray-200 bg-white p-4">
          <p className="text-xs text-gray-500">إجمالي المستخدمين</p>
          <p className="mt-2 text-2xl font-semibold text-gray-800">{userStats.total}</p>
          <p className="mt-1 text-xs text-gray-400">
            نشط {userStats.active} · معطل {userStats.disabled}
          </p>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-4">
          <p className="text-xs text-gray-500">التكاملات النشطة</p>
          <p className="mt-2 text-2xl font-semibold text-gray-800">{integrationStats.connected}</p>
          <p className="mt-1 text-xs text-gray-400">
            إجمالي {integrationStats.total} · قيد التفعيل {integrationStats.pending}
          </p>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-4">
          <p className="text-xs text-gray-500">سجل النشاط</p>
          <p className="mt-2 text-2xl font-semibold text-gray-800">{auditStats.total}</p>
          <p className="mt-1 text-xs text-gray-400">
            آخر تحديث {auditStats.latest ? new Date(auditStats.latest).toLocaleString() : "-"}
          </p>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-4">
          <p className="text-xs text-gray-500">جاهزية الحساب</p>
          <p className="mt-2 text-lg font-semibold text-emerald-600">مستقر</p>
          <p className="mt-1 text-xs text-gray-400">لا توجد تنبيهات حرجة حالياً.</p>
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

      {activeTab === "حساب المنشأة" && (
        <div className="rounded-2xl border border-gray-200 bg-white p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-semibold text-gray-800">بيانات المنشأة</h2>
              <p className="text-xs text-gray-500">تحديث البيانات الأساسية والهوية البصرية.</p>
            </div>
            {companyNotice && <span className="text-xs text-emerald-600">{companyNotice}</span>}
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">اسم المنشأة</label>
              <input
                className="h-11 w-full rounded-lg border border-gray-300 px-3 text-sm"
                value={companyForm.name}
                onChange={(e) => setCompanyForm({ ...companyForm, name: e.target.value })}
              />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">كود المنشأة</label>
              <input
                className="h-11 w-full rounded-lg border border-gray-300 px-3 text-sm"
                value={companyForm.code}
                onChange={(e) => setCompanyForm({ ...companyForm, code: e.target.value })}
              />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">المنطقة الزمنية</label>
              <input
                className="h-11 w-full rounded-lg border border-gray-300 px-3 text-sm"
                value={companyForm.timezone}
                onChange={(e) => setCompanyForm({ ...companyForm, timezone: e.target.value })}
              />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">رابط الشعار</label>
              <input
                className="h-11 w-full rounded-lg border border-gray-300 px-3 text-sm"
                value={companyForm.logoUrl}
                onChange={(e) => setCompanyForm({ ...companyForm, logoUrl: e.target.value })}
              />
            </div>
            <div className="md:col-span-2 rounded-xl border border-gray-100 bg-gray-50 p-4">
              <p className="text-xs text-gray-500">معاينة الشعار</p>
              <div className="mt-3 flex items-center gap-4">
                <div className="h-16 w-16 rounded-xl border border-gray-200 bg-white" />
                <div className="text-xs text-gray-500">
                  ارفع شعاراً بخلفية شفافة (PNG) لعرض أفضل داخل النظام.
                </div>
              </div>
            </div>
          </div>
          <div className="mt-6">
            {can("company.edit") && (
              <button
                onClick={saveCompany}
                className="rounded-lg bg-brand-500 px-6 py-2 text-sm text-white"
                disabled={savingCompany}
              >
                {savingCompany ? "جارٍ الحفظ..." : "تحديث"}
              </button>
            )}
          </div>
        </div>
      )}

      {activeTab === "الموظفين" && (
        <div className="space-y-4 rounded-2xl border border-gray-200 bg-white p-6">
          <div className="flex flex-wrap items-center gap-3">
            <input
              className="h-10 w-64 rounded-lg border border-gray-300 px-3 text-sm"
              placeholder="بحث بالاسم أو البريد"
              value={userQuery}
              onChange={(e) => {
                setUserQuery(e.target.value);
                setUserPage(1);
              }}
            />
            <select className="h-10 rounded-lg border border-gray-300 px-3 text-sm" value={userRole} onChange={(e) => { setUserRole(e.target.value); setUserPage(1); }}>
              <option value="">كل الأدوار</option>
              <option value="ADMIN">Admin</option>
              <option value="MANAGER">Manager</option>
              <option value="AGENT">Agent</option>
            </select>
            <select className="h-10 rounded-lg border border-gray-300 px-3 text-sm" value={userStatus} onChange={(e) => { setUserStatus(e.target.value); setUserPage(1); }}>
              <option value="">الحالة</option>
              <option value="active">نشط</option>
              <option value="disabled">معطل</option>
            </select>
          </div>

          {can("users.create") && (
            <div className="grid gap-3 rounded-xl border border-gray-200 p-4 md:grid-cols-4">
              <input className="h-10 rounded border border-gray-300 px-3 text-sm" placeholder="الاسم" value={createForm.name} onChange={(e) => setCreateForm({ ...createForm, name: e.target.value })} />
              <input className="h-10 rounded border border-gray-300 px-3 text-sm" placeholder="البريد" value={createForm.email} onChange={(e) => setCreateForm({ ...createForm, email: e.target.value })} />
              <input className="h-10 rounded border border-gray-300 px-3 text-sm" placeholder="كلمة المرور" type="password" value={createForm.password} onChange={(e) => setCreateForm({ ...createForm, password: e.target.value })} />
              <div className="flex gap-2">
                <select className="h-10 flex-1 rounded border border-gray-300 px-3 text-sm" value={createForm.role} onChange={(e) => setCreateForm({ ...createForm, role: e.target.value })}>
                  <option value="ADMIN">Admin</option>
                  <option value="MANAGER">Manager</option>
                  <option value="AGENT">Agent</option>
                </select>
                <button onClick={createUser} className="rounded-lg bg-brand-500 px-4 text-sm text-white">إضافة</button>
              </div>
            </div>
          )}

          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="min-w-full text-sm">
              <thead className="bg-gray-50 text-gray-600">
                <tr>
                  <th className="p-2">الاسم</th>
                  <th className="p-2">البريد</th>
                  <th className="p-2">الدور</th>
                  <th className="p-2">الحالة</th>
                  <th className="p-2">آخر دخول</th>
                  <th className="p-2">إجراءات</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {(users?.data || []).map((user) => (
                  <tr key={user.id}>
                    <td className="p-2">{user.name || "-"}</td>
                    <td className="p-2">{user.email}</td>
                    <td className="p-2">{user.role}</td>
                    <td className="p-2">{user.isActive ? "نشط" : "معطل"}</td>
                    <td className="p-2">{user.lastLoginAt ? new Date(user.lastLoginAt).toLocaleString() : "-"}</td>
                    <td className="p-2">
                      <div className="flex items-center gap-2">
                        {can("users.edit") && (
                          <button
                            onClick={() => {
                              setEditingUser(user);
                              setEditForm({
                                name: user.name || "",
                                email: user.email,
                                role: user.role,
                                password: "",
                                isActive: user.isActive,
                              });
                            }}
                            className="rounded border border-gray-300 px-3 py-1 text-xs"
                          >
                            تعديل
                          </button>
                        )}
                        {can("users.disable") && (
                          <button
                            onClick={() => toggleUser(user.id, !user.isActive)}
                            className="rounded border border-gray-300 px-3 py-1 text-xs"
                          >
                            {user.isActive ? "تعطيل" : "تفعيل"}
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
                {!users?.data?.length && (
                  <tr>
                    <td colSpan={6} className="p-6 text-center text-sm text-gray-400">
                      لا توجد بيانات.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {users && (
            <div className="flex items-center justify-between text-sm">
              <span>الصفحة {users.meta.page} من {users.meta.totalPages}</span>
              <div className="flex gap-2">
                <button
                  className="rounded border border-gray-300 px-3 py-1"
                  disabled={users.meta.page <= 1}
                  onClick={() => setUserPage((p) => Math.max(p - 1, 1))}
                >
                  السابق
                </button>
                <button
                  className="rounded border border-gray-300 px-3 py-1"
                  disabled={users.meta.page >= users.meta.totalPages}
                  onClick={() => setUserPage((p) => p + 1)}
                >
                  التالي
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {activeTab === "التكاملات" && (
        <div className="space-y-4 rounded-2xl border border-gray-200 bg-white p-6">
          <div className="rounded-xl border border-gray-100 bg-gray-50 p-4 text-sm text-gray-600">
            <p className="font-medium text-gray-800">نصائح التكامل</p>
            <ul className="mt-2 list-disc space-y-1 pr-4 text-xs text-gray-500">
              <li>تأكد من صحة رابط الـ Webhook قبل التفعيل.</li>
              <li>اختبر التكامل بعد الإضافة لضمان وصول الأحداث.</li>
              <li>حدد حالة القناة بدقة حتى تظهر بشكل صحيح في لوحة القنوات.</li>
            </ul>
          </div>
          {can("integrations.manage") && (
            <div className="grid gap-3 rounded-xl border border-gray-200 p-4 md:grid-cols-4">
              <input className="h-10 rounded border border-gray-300 px-3 text-sm" placeholder="اسم التكامل" value={integrationForm.name} onChange={(e) => setIntegrationForm({ ...integrationForm, name: e.target.value })} />
              <select className="h-10 rounded border border-gray-300 px-3 text-sm" value={integrationForm.provider} onChange={(e) => setIntegrationForm({ ...integrationForm, provider: e.target.value })}>
                <option value="whatsapp">WhatsApp</option>
                <option value="instagram">Instagram</option>
                <option value="facebook">Facebook</option>
                <option value="sms">SMS</option>
                <option value="email">Email</option>
              </select>
              <select className="h-10 rounded border border-gray-300 px-3 text-sm" value={integrationForm.status} onChange={(e) => setIntegrationForm({ ...integrationForm, status: e.target.value })}>
                <option value="connected">متصل</option>
                <option value="disconnected">غير متصل</option>
                <option value="pending">قيد التفعيل</option>
              </select>
              <div className="flex gap-2">
                <input className="h-10 flex-1 rounded border border-gray-300 px-3 text-sm" placeholder="Webhook URL" value={integrationForm.webhookUrl} onChange={(e) => setIntegrationForm({ ...integrationForm, webhookUrl: e.target.value })} />
                <button onClick={createIntegration} className="rounded-lg bg-brand-500 px-4 text-sm text-white">إضافة</button>
              </div>
            </div>
          )}

          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="min-w-full text-sm">
              <thead className="bg-gray-50 text-gray-600">
                <tr>
                  <th className="p-2">الاسم</th>
                  <th className="p-2">المزوّد</th>
                  <th className="p-2">الحالة</th>
                  <th className="p-2">Webhook</th>
                  <th className="p-2">إجراءات</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {integrations.map((item) => (
                  <tr key={item.id}>
                    <td className="p-2">{item.name}</td>
                    <td className="p-2">{item.provider}</td>
                    <td className="p-2">{item.status}</td>
                    <td className="p-2">{item.webhookUrl || "-"}</td>
                    <td className="p-2">
                      <div className="flex flex-wrap gap-2">
                        <button
                          className={`rounded border px-3 py-1 text-xs ${
                            can("integrations.manage")
                              ? "border-gray-300"
                              : "cursor-not-allowed border-gray-200 text-gray-400"
                          }`}
                          disabled={!can("integrations.manage")}
                          onClick={() => updateIntegration(item.id, { status: item.status === "connected" ? "disconnected" : "connected" })}
                        >
                          تبديل الحالة
                        </button>
                        <button
                          className={`rounded border px-3 py-1 text-xs ${
                            can("integrations.manage")
                              ? "border-gray-300"
                              : "cursor-not-allowed border-gray-200 text-gray-400"
                          }`}
                          disabled={!can("integrations.manage")}
                          onClick={() => sendTestWebhook(item.provider)}
                        >
                          اختبار webhook
                        </button>
                        <button
                          className={`rounded border px-3 py-1 text-xs ${
                            can("integrations.manage")
                              ? "border-red-300 text-red-600"
                              : "cursor-not-allowed border-gray-200 text-gray-400"
                          }`}
                          disabled={!can("integrations.manage")}
                          onClick={() => deleteIntegration(item.id)}
                        >
                          حذف
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {!integrations.length && (
                  <tr>
                    <td colSpan={5} className="p-6 text-center text-sm text-gray-400">
                      لا توجد تكاملات.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="rounded-xl border border-gray-200 p-4">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-sm font-semibold text-gray-700">سجل أحداث Webhook</h3>
              <button className="rounded border border-gray-300 px-3 py-1 text-xs" onClick={refreshEvents}>
                تحديث
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full text-sm">
                <thead className="bg-gray-50 text-gray-600">
                  <tr>
                    <th className="p-2">المزوّد</th>
                    <th className="p-2">نوع الحدث</th>
                    <th className="p-2">الوقت</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {events.map((event) => (
                    <tr key={event.id}>
                      <td className="p-2">{event.provider}</td>
                      <td className="p-2">{event.eventType}</td>
                      <td className="p-2">{new Date(event.receivedAt).toLocaleString()}</td>
                    </tr>
                  ))}
                  {!events.length && (
                    <tr>
                      <td colSpan={3} className="p-4 text-center text-xs text-gray-400">
                        لا توجد أحداث.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {activeTab === "سجل النشاط" && (
        <div className="space-y-4 rounded-2xl border border-gray-200 bg-white p-6">
          <div className="flex flex-wrap items-center gap-3">
            <input
              className="h-10 w-64 rounded-lg border border-gray-300 px-3 text-sm"
              placeholder="بحث بالحدث أو الكيان"
              value={auditQuery}
              onChange={(event) => {
                setAuditQuery(event.target.value);
                setAuditPage(1);
              }}
            />
            <button className="rounded border border-gray-300 px-3 py-1 text-xs" onClick={refreshAudit}>
              تحديث السجل
            </button>
          </div>

          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="min-w-full text-sm">
              <thead className="bg-gray-50 text-gray-600">
                <tr>
                  <th className="p-2">المستخدم</th>
                  <th className="p-2">الإجراء</th>
                  <th className="p-2">الكيان</th>
                  <th className="p-2">المعرف</th>
                  <th className="p-2">الوقت</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {(auditLogs?.data || []).map((log) => (
                  <tr key={log.id}>
                    <td className="p-2">{log.user?.name || log.user?.email || "-"}</td>
                    <td className="p-2">{log.action}</td>
                    <td className="p-2">{log.entity}</td>
                    <td className="p-2">{log.entityId || "-"}</td>
                    <td className="p-2">{new Date(log.createdAt).toLocaleString()}</td>
                  </tr>
                ))}
                {!auditLogs?.data?.length && (
                  <tr>
                    <td colSpan={5} className="p-6 text-center text-sm text-gray-400">
                      لا توجد سجلات.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {auditLogs && (
            <div className="flex items-center justify-between text-sm text-gray-600">
              <span>
                الصفحة {auditLogs.meta.page} من {auditLogs.meta.totalPages}
              </span>
              <div className="flex gap-2">
                <button
                  className="rounded border border-gray-300 px-3 py-1"
                  disabled={auditLogs.meta.page <= 1}
                  onClick={() => setAuditPage((p) => Math.max(p - 1, 1))}
                >
                  السابق
                </button>
                <button
                  className="rounded border border-gray-300 px-3 py-1"
                  disabled={auditLogs.meta.page >= auditLogs.meta.totalPages}
                  onClick={() => setAuditPage((p) => p + 1)}
                >
                  التالي
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      <Modal isOpen={!!editingUser} onClose={() => setEditingUser(null)} className="max-w-lg p-6">
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-800">تعديل المستخدم</h3>
          <div className="grid gap-3 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">الاسم</label>
              <input
                className="h-10 w-full rounded border border-gray-300 px-3 text-sm"
                value={editForm.name}
                onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
              />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">البريد</label>
              <input
                className="h-10 w-full rounded border border-gray-300 px-3 text-sm"
                value={editForm.email}
                onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
              />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">الدور</label>
              <select
                className="h-10 w-full rounded border border-gray-300 px-3 text-sm"
                value={editForm.role}
                onChange={(e) => setEditForm({ ...editForm, role: e.target.value as UserRow["role"] })}
              >
                <option value="ADMIN">Admin</option>
                <option value="MANAGER">Manager</option>
                <option value="AGENT">Agent</option>
              </select>
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">الحالة</label>
              <select
                className="h-10 w-full rounded border border-gray-300 px-3 text-sm"
                value={editForm.isActive ? "active" : "disabled"}
                onChange={(e) => setEditForm({ ...editForm, isActive: e.target.value === "active" })}
              >
                <option value="active">نشط</option>
                <option value="disabled">معطل</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-medium text-gray-700">كلمة مرور جديدة</label>
              <input
                className="h-10 w-full rounded border border-gray-300 px-3 text-sm"
                type="password"
                value={editForm.password}
                onChange={(e) => setEditForm({ ...editForm, password: e.target.value })}
              />
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <button
              className="rounded border border-gray-300 px-4 py-2 text-sm"
              onClick={() => setEditingUser(null)}
            >
              إلغاء
            </button>
            <button
              className="rounded bg-brand-500 px-4 py-2 text-sm text-white"
              onClick={async () => {
                if (!editingUser) return;
                await updateUser(editingUser.id, {
                  name: editForm.name,
                  email: editForm.email,
                  role: editForm.role,
                  isActive: editForm.isActive,
                  password: editForm.password || undefined,
                });
                setEditingUser(null);
                refreshUsers();
              }}
            >
              حفظ
            </button>
          </div>
        </div>
      </Modal>
    </section>
  );
}
