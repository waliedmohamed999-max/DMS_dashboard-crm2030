"use client";
import React, { useEffect, useState } from "react";
import BotTreeShell, { Toggle } from "@/components/bot-tree/BotTreeShell";
import { fetchJson } from "@/lib/api";
import { BotKeyword } from "@/types/bot";

export default function BotTreeKeywordsPage() {
  const [rows, setRows] = useState<BotKeyword[]>([]);

  useEffect(() => {
    fetchJson<BotKeyword[]>("/api/bot/keywords").then(setRows).catch(() => setRows([]));
  }, []);

  return (
    <BotTreeShell activeKey="keywords">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <button className="rounded-lg bg-brand-500 px-4 py-2 text-sm text-white">تسجيل كلمة جديدة</button>
          <div className="text-xs text-gray-500">الأرقام غير مسموح بها في الكلمات</div>
        </div>

        <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
          <table className="min-w-full text-sm">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="p-2">#</th>
                <th className="p-2">الكلمة</th>
                <th className="p-2">الإجراء</th>
                <th className="p-2">الرسالة</th>
                <th className="p-2">الفلاتر</th>
                <th className="p-2">مدة</th>
                <th className="p-2">تفعيل</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {rows.map((row, index) => (
                <tr key={row.id}>
                  <td className="p-2 text-center">{index + 1}</td>
                  <td className="p-2">{row.keyword}</td>
                  <td className="p-2">{row.action}</td>
                  <td className="p-2">{row.message}</td>
                  <td className="p-2">{row.filter}</td>
                  <td className="p-2">{row.duration}</td>
                  <td className="p-2 text-center">
                    <Toggle value={row.enabled} />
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
