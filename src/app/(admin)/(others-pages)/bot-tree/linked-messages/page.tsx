"use client";
import React, { useEffect, useState } from "react";
import BotTreeShell, { Toggle } from "@/components/bot-tree/BotTreeShell";
import { fetchJson } from "@/lib/api";
import { BotLinkedMessage } from "@/types/bot";

export default function BotTreeLinkedMessagesPage() {
  const [rows, setRows] = useState<BotLinkedMessage[]>([]);

  useEffect(() => {
    fetchJson<BotLinkedMessage[]>("/api/bot/linked-messages").then(setRows).catch(() => setRows([]));
  }, []);

  return (
    <BotTreeShell activeKey="linked">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm">
            <button className="rounded-lg border border-gray-300 px-3 py-2">الكل</button>
            <button className="rounded-lg border border-gray-300 px-3 py-2">قبل القائمة</button>
            <button className="rounded-lg border border-gray-300 px-3 py-2">بعد القائمة</button>
          </div>
          <button className="rounded-lg bg-brand-500 px-4 py-2 text-sm text-white">
            تسجيل رسالة جديدة
          </button>
        </div>

        <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
          <table className="min-w-full text-sm">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="p-2">#</th>
                <th className="p-2">الكود</th>
                <th className="p-2">الإجراء</th>
                <th className="p-2">الموضع</th>
                <th className="p-2">تفعيل</th>
                <th className="p-2">تعديل</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {rows.map((row, index) => (
                <tr key={row.id}>
                  <td className="p-2 text-center">{index + 1}</td>
                  <td className="p-2">{row.code}</td>
                  <td className="p-2">{row.action}</td>
                  <td className="p-2">{row.position}</td>
                  <td className="p-2 text-center">
                    <Toggle value={row.enabled} />
                  </td>
                  <td className="p-2 text-center">
                    <button className="rounded border border-gray-300 px-3 py-1 text-xs">تعديل</button>
                  </td>
                </tr>
              ))}
              {!rows.length && (
                <tr>
                  <td colSpan={6} className="p-6 text-center text-sm text-gray-400">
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
