"use client";
import React, { useEffect, useState } from "react";
import BotTreeShell from "@/components/bot-tree/BotTreeShell";
import { fetchJson } from "@/lib/api";
import { BotWorkHour } from "@/types/bot";

export default function BotTreeWorkHoursPage() {
  const [rows, setRows] = useState<BotWorkHour[]>([]);

  useEffect(() => {
    fetchJson<BotWorkHour[]>("/api/bot/work-hours").then(setRows).catch(() => setRows([]));
  }, []);

  return (
    <BotTreeShell activeKey="work-hours">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-600">
            تفعيل أو إيقاف المواعيد الرسمية لفريق خدمة العملاء
          </div>
          <button className="rounded-lg bg-brand-500 px-4 py-2 text-sm text-white">
            حفظ جدول ساعات العمل
          </button>
        </div>

        <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
          <table className="min-w-full text-sm">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="p-2">اليوم</th>
                <th className="p-2">نظام العمل</th>
                <th className="p-2">من</th>
                <th className="p-2">إلى</th>
                <th className="p-2">الرسالة خارج الدوام</th>
                <th className="p-2">تحويل الموظف</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {rows.map((row) => (
                <tr key={row.id}>
                  <td className="p-2">{row.day}</td>
                  <td className="p-2">{row.schedule}</td>
                  <td className="p-2">{row.from}</td>
                  <td className="p-2">{row.to}</td>
                  <td className="p-2">{row.outOfHoursMessage}</td>
                  <td className="p-2">{row.handoffMessage}</td>
                </tr>
              ))}
              {!rows.length && (
                <tr>
                  <td colSpan={6} className="p-6 text-center text-sm text-gray-400">
                    لا توجد بيانات متاحة حالياً.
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
