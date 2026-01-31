"use client";
import React, { useEffect, useState } from "react";
import BotTreeShell from "@/components/bot-tree/BotTreeShell";
import { fetchJson } from "@/lib/api";
import { BotMessage } from "@/types/bot";

export default function BotTreeMessagesPage() {
  const [rows, setRows] = useState<BotMessage[]>([]);

  useEffect(() => {
    fetchJson<BotMessage[]>("/api/bot/messages").then(setRows).catch(() => setRows([]));
  }, []);

  return (
    <BotTreeShell activeKey="bot-messages">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <button className="rounded-lg bg-brand-500 px-4 py-2 text-sm text-white">تسجيل رسالة جديدة</button>
          <div className="text-xs text-gray-500">إجمالي الرسائل: {rows.length}</div>
        </div>

        <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
          <table className="min-w-full text-sm">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="p-2">#</th>
                <th className="p-2">الكود</th>
                <th className="p-2">عنوان الرسالة</th>
                <th className="p-2">إجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {rows.map((row, index) => (
                <tr key={row.id}>
                  <td className="p-2 text-center">{index + 1}</td>
                  <td className="p-2">{row.code}</td>
                  <td className="p-2">{row.title}</td>
                  <td className="p-2 text-center">
                    <button className="rounded border border-gray-300 px-3 py-1 text-xs">معاينة</button>
                  </td>
                </tr>
              ))}
              {!rows.length && (
                <tr>
                  <td colSpan={4} className="p-6 text-center text-sm text-gray-400">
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
