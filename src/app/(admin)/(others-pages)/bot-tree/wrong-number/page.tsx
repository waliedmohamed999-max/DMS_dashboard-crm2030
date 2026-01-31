"use client";
import React, { useState } from "react";
import BotTreeShell from "@/components/bot-tree/BotTreeShell";

export default function BotTreeWrongNumberPage() {
  const [messageType, setMessageType] = useState("تفاعلي أيقونات");

  return (
    <BotTreeShell activeKey="wrong">
      <div className="space-y-4">
        <div className="grid gap-3 rounded-xl border border-gray-200 bg-white p-4 text-sm">
          <div className="grid grid-cols-[1fr,140px] items-center gap-3">
            <select className="h-9 rounded border border-gray-300 px-2">
              <option>رسالة من البوت</option>
              <option>رسالة أخرى</option>
            </select>
            <span className="text-gray-600">تابع إلى</span>
          </div>

          <div className="grid grid-cols-[1fr,140px] items-center gap-3">
            <select
              value={messageType}
              onChange={(event) => setMessageType(event.target.value)}
              className="h-9 rounded border border-gray-300 px-2"
            >
              <option>تفاعلي أيقونات</option>
              <option>أساسي</option>
            </select>
            <span className="text-gray-600">نوع الرسالة</span>
          </div>

          <textarea
            className="h-40 w-full rounded-xl border border-gray-300 p-3"
            defaultValue="عذرًا، الرجاء التأكد من إرسال رقم متوفر من القائمة أو الضغط على القائمة الرئيسية لعرض خدماتنا."
          />

          <div className="grid grid-cols-[1fr,140px] items-center gap-3">
            <select className="h-9 rounded border border-gray-300 px-2">
              <option>القائمة الرئيسية</option>
              <option>تحويل لخدمة العملاء</option>
            </select>
            <span className="text-gray-600">إجراء البوت</span>
          </div>

          <div className="flex items-center justify-end gap-2">
            <button className="rounded-lg bg-gray-600 px-4 py-2 text-white">نص الرسالة</button>
            <button className="rounded-lg bg-brand-500 px-4 py-2 text-white">حفظ البيانات</button>
          </div>
        </div>
      </div>
    </BotTreeShell>
  );
}
