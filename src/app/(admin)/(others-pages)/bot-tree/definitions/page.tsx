"use client";
import React, { useEffect, useState } from "react";
import BotTreeShell from "@/components/bot-tree/BotTreeShell";
import { fetchJson } from "@/lib/api";
import { BotDefinition } from "@/types/bot";

export default function BotTreeDefinitionsPage() {
  const [rows, setRows] = useState<BotDefinition[]>([]);

  useEffect(() => {
    fetchJson<BotDefinition[]>("/api/bot/definitions").then(setRows).catch(() => setRows([]));
  }, []);

  return (
    <BotTreeShell activeKey="definitions">
      <div className="space-y-4">
        <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
          <table className="min-w-full text-sm">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="p-2">#</th>
                <th className="p-2">المفتاح</th>
                <th className="p-2">القيمة</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {rows.map((row, index) => (
                <tr key={row.id}>
                  <td className="p-2 text-center">{index + 1}</td>
                  <td className="p-2">{row.key}</td>
                  <td className="p-2">{row.value}</td>
                </tr>
              ))}
              {!rows.length && (
                <tr>
                  <td colSpan={3} className="p-6 text-center text-sm text-gray-400">
                    لا توجد سجلات لعرضها.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="flex justify-end">
          <button className="rounded-lg bg-brand-500 px-4 py-2 text-sm text-white">حفظ البيانات</button>
        </div>
      </div>
    </BotTreeShell>
  );
}
