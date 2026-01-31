"use client";
import React, { useEffect, useState } from "react";
import BotTreeShell, { Toggle } from "@/components/bot-tree/BotTreeShell";
import { fetchJson } from "@/lib/api";
import { BotSubmenuRow } from "@/types/bot";

export default function BotTreeSubmenusPage() {
  const [rows, setRows] = useState<BotSubmenuRow[]>([]);

  useEffect(() => {
    fetchJson<BotSubmenuRow[]>("/api/bot/submenus").then(setRows).catch(() => setRows([]));
  }, []);

  return (
    <BotTreeShell activeKey="submenus">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <button className="rounded-lg bg-red-500 px-3 py-2 text-sm text-white">
            إعادة ترتيب القوائم
          </button>
          <button className="rounded-lg bg-brand-500 px-4 py-2 text-sm text-white">
            حفظ البيانات
          </button>
        </div>

        <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
          <table className="min-w-full text-sm">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="p-2">#</th>
                <th className="p-2">المعرف</th>
                <th className="p-2">اسم القائمة</th>
                <th className="p-2">قائمة فرعية</th>
                <th className="p-2">إظهار في البوت</th>
                <th className="p-2">خدمة تفاعلية</th>
                <th className="p-2">الترتيب</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {rows.map((row, index) => (
                <tr key={row.id}>
                  <td className="p-2 text-center">{index + 1}</td>
                  <td className="p-2">{row.code}</td>
                  <td className="p-2">{row.name}</td>
                  <td className="p-2 text-center">
                    <input type="checkbox" checked={row.hasChildren} readOnly />
                  </td>
                  <td className="p-2 text-center">
                    <Toggle value={row.enabled} />
                  </td>
                  <td className="p-2 text-center">
                    <input type="checkbox" checked={row.interactive} readOnly />
                  </td>
                  <td className="p-2">
                    <div className="flex items-center gap-2">
                      <button className="rounded border border-gray-300 px-2">↑</button>
                      <button className="rounded border border-gray-300 px-2">↓</button>
                      <input
                        value={row.order}
                        readOnly
                        className="w-12 rounded border border-gray-300 px-2 py-1 text-center"
                      />
                    </div>
                  </td>
                </tr>
              ))}
              {!rows.length && (
                <tr>
                  <td colSpan={7} className="p-6 text-center text-sm text-gray-400">
                    لا توجد سجلات لعرضها.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </BotTreeShell>
  );
}
