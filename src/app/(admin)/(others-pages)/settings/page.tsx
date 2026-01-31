"use client";
import React, { useEffect, useState } from "react";
import { fetchJson } from "@/lib/api";
import { Modal } from "@/components/ui/modal";

const settingsCards = [
  {
    title: "بيانات الشركة",
    description: "تحديث معلومات النشاط التجاري والهوية.",
  },
  {
    title: "المستخدمين والصلاحيات",
    description: "إدارة الأدوار والصلاحيات للوصول الآمن.",
  },
  {
    title: "التكاملات",
    description: "ربط القنوات الخارجية وإدارة المفاتيح.",
  },
];

export default function SettingsPage() {
  const [users, setUsers] = useState<
    { id: string; name?: string | null; email: string; role: string }[]
  >([]);
  const [isUserModalOpen, setIsUserModalOpen] = useState(false);
  const [newUser, setNewUser] = useState({
    name: "",
    email: "",
    password: "",
    role: "AGENT",
  });
  const [userError, setUserError] = useState("");

  useEffect(() => {
    fetchJson<{ data?: typeof users } | typeof users>("/api/users")
      .then((res) => setUsers(Array.isArray(res) ? res : res.data || []))
      .catch(() => setUsers([]));
  }, []);

  return (
    <section dir="rtl" className="space-y-4">
      <div>
        <h1 className="text-xl font-bold text-gray-800">الإعدادات</h1>
        <p className="mt-1 text-sm text-gray-500">الإعدادات العامة الخاصة بالمنصة.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {settingsCards.map((card) => (
          <div
            key={card.title}
            className="rounded-2xl border border-gray-200 bg-white p-6 text-right"
          >
            <h3 className="text-base font-semibold text-gray-800">{card.title}</h3>
            <p className="mt-2 text-sm text-gray-500">{card.description}</p>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold text-gray-800">المستخدمون والصلاحيات</h2>
            <p className="mt-1 text-sm text-gray-500">إدارة المستخدمين وتحديد الأدوار.</p>
          </div>
          <button
            onClick={() => setIsUserModalOpen(true)}
            className="inline-flex items-center gap-2 rounded-lg bg-brand-500 px-4 py-2 text-sm font-medium text-white"
          >
            إضافة مستخدم
          </button>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="min-w-full">
            <thead className="border-b border-gray-100">
              <tr>
                <th className="py-3 text-start text-theme-xs font-medium text-gray-500">الاسم</th>
                <th className="py-3 text-start text-theme-xs font-medium text-gray-500">البريد الإلكتروني</th>
                <th className="py-3 text-start text-theme-xs font-medium text-gray-500">الدور</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {users.map((user) => (
                <tr key={user.id}>
                  <td className="py-3 text-sm text-gray-700">{user.name || "-"}</td>
                  <td className="py-3 text-sm text-gray-600">{user.email}</td>
                  <td className="py-3 text-sm text-gray-600">{user.role}</td>
                </tr>
              ))}
              {users.length === 0 && (
                <tr>
                  <td colSpan={3} className="py-6 text-center text-sm text-gray-400">
                    لا يوجد مستخدمون حالياً.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Modal isOpen={isUserModalOpen} onClose={() => setIsUserModalOpen(false)} className="max-w-lg p-6">
        <div className="space-y-5">
          <div>
            <h2 className="text-lg font-semibold text-gray-800">إضافة مستخدم</h2>
            <p className="mt-1 text-sm text-gray-500">إنشاء مستخدم جديد وتحديد دوره.</p>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">الاسم</label>
            <input
              value={newUser.name}
              onChange={(event) => setNewUser((prev) => ({ ...prev, name: event.target.value }))}
              className="h-11 w-full rounded-lg border border-gray-300 bg-transparent px-3 text-sm text-gray-800"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">البريد الإلكتروني</label>
            <input
              value={newUser.email}
              onChange={(event) => setNewUser((prev) => ({ ...prev, email: event.target.value }))}
              className="h-11 w-full rounded-lg border border-gray-300 bg-transparent px-3 text-sm text-gray-800"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">كلمة المرور</label>
            <input
              type="password"
              value={newUser.password}
              onChange={(event) => setNewUser((prev) => ({ ...prev, password: event.target.value }))}
              className="h-11 w-full rounded-lg border border-gray-300 bg-transparent px-3 text-sm text-gray-800"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">الدور</label>
            <select
              value={newUser.role}
              onChange={(event) => setNewUser((prev) => ({ ...prev, role: event.target.value }))}
              className="h-11 w-full rounded-lg border border-gray-300 bg-transparent px-3 text-sm text-gray-800"
            >
              <option value="ADMIN">Admin</option>
              <option value="MANAGER">Manager</option>
              <option value="AGENT">Agent</option>
            </select>
          </div>

          {userError && <p className="text-sm text-error-500">{userError}</p>}

          <div className="flex justify-end gap-2">
            <button
              onClick={() => setIsUserModalOpen(false)}
              className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700"
              type="button"
            >
              إلغاء
            </button>
            <button
              onClick={async () => {
                setUserError("");
                try {
                  const created = await fetchJson("/api/users", {
                    method: "POST",
                    body: JSON.stringify(newUser),
                  });
                  setUsers((prev) => [created, ...prev]);
                  setNewUser({ name: "", email: "", password: "", role: "AGENT" });
                  setIsUserModalOpen(false);
                } catch {
                  setUserError("تعذر إنشاء المستخدم.");
                }
              }}
              className="rounded-lg bg-brand-500 px-4 py-2 text-sm font-medium text-white"
              type="button"
            >
              حفظ
            </button>
          </div>
        </div>
      </Modal>
    </section>
  );
}
