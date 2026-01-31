"use client";
import React, { useEffect, useState } from "react";
import BotTreeShell, { Toggle } from "@/components/bot-tree/BotTreeShell";
import { fetchJson } from "@/lib/api";
import { BotSetting } from "@/types/bot";

export default function BotTreeSettingsPage() {
  const [rows, setRows] = useState<BotSetting[]>([]);

  useEffect(() => {
    fetchJson<BotSetting[]>("/api/bot/settings").then(setRows).catch(() => setRows([]));
  }, []);

  return (
    <BotTreeShell activeKey="settings">
      <div className="space-y-4">
        <div className="rounded-xl border border-gray-200 bg-white p-4">
          <div className="grid gap-3">
            {rows.map((row) => (
              <div key={row.id} className="flex items-center justify-between">
                <span className="text-sm text-gray-700">{row.label}</span>
                <Toggle value={row.enabled} />
              </div>
            ))}
            {!rows.length && (
              <div className="text-center text-sm text-gray-400">لا توجد إعدادات.</div>
            )}
          </div>
        </div>

        <div className="flex justify-end">
          <button className="rounded-lg bg-brand-500 px-4 py-2 text-sm text-white">حفظ البيانات للبوت</button>
        </div>
      </div>
    </BotTreeShell>
  );
}
