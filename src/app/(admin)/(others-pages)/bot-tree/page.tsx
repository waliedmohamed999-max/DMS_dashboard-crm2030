"use client";
import React, { useState } from "react";
import BotTreeShell, { Toggle } from "@/components/bot-tree/BotTreeShell";

export default function BotTreeMessagePage() {
  const [messageType, setMessageType] = useState("تفاعلي أيقونات");
  const [dropdownEnabled, setDropdownEnabled] = useState(true);
  const [submenusEnabled, setSubmenusEnabled] = useState(true);

  return (
    <BotTreeShell activeKey="message">
      <div className="space-y-4 text-sm">
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <span className="rounded border border-gray-300 px-2 py-1">📄</span>
          <span className="rounded-full border border-gray-300 px-3 py-1">0</span>
        </div>

        <div className="grid gap-3 rounded-xl border border-gray-200 bg-white p-4">
          <div className="grid grid-cols-[1fr,140px] items-center gap-3">
            <select className="h-9 rounded border border-gray-300 px-2">
              <option>بوت</option>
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

          <div className="grid grid-cols-[1fr,140px] items-center gap-3">
            <input
              className="h-9 rounded border border-gray-300 px-2"
              placeholder="القائمة الرئيسية"
            />
            <div className="flex items-center gap-2">
              <Toggle value={dropdownEnabled} onClick={() => setDropdownEnabled((prev) => !prev)} />
              <span className="text-gray-600">تفعيل قائمة منسدلة</span>
            </div>
          </div>

          <div className="grid grid-cols-[1fr,140px] items-center gap-3">
            <input
              className="h-9 rounded border border-gray-300 px-2"
              placeholder="القائمة الرئيسية"
            />
            <div className="flex items-center gap-2">
              <Toggle value={submenusEnabled} onClick={() => setSubmenusEnabled((prev) => !prev)} />
              <span className="text-gray-600">إنشاء القوائم الفرعية للبوت</span>
            </div>
          </div>

          <div className="grid grid-cols-[1fr,140px] items-center gap-3">
            <select className="h-9 rounded border border-gray-300 px-2">
              <option>بدون</option>
            </select>
            <div className="flex items-center gap-2">
              <span className="rounded-lg bg-gray-600 px-3 py-2 text-white">الفهرس</span>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-gray-600">
            <input type="checkbox" />
            <span>نص الرسالة يحتوي على متغيرات البوت</span>
          </div>

          <div className="mt-2 grid gap-4 lg:grid-cols-[1fr,140px]">
            <div>
              <textarea
                className="h-40 w-full rounded-xl border border-gray-300 p-3"
                defaultValue={`هلا والله هلا بعميل شفا ✨
وابشر بعزك، تفضل اختر من القائمة للأسفل ✅`}
              />
              <div className="mt-2 flex items-center justify-between text-xs text-gray-500">
                <span>78 / 600</span>
                <div className="flex items-center gap-2">
                  <span className="rounded bg-gray-200 px-2">S</span>
                  <span className="rounded bg-gray-200 px-2">I</span>
                  <span className="rounded bg-gray-200 px-2">B</span>
                </div>
              </div>

              <input
                className="mt-3 h-9 w-full rounded border border-gray-300 px-2"
                defaultValue="خدمتكم شرف لنا ✨"
              />
              <input
                className="mt-3 h-9 w-full rounded border border-gray-300 px-2"
                defaultValue="هويتنا = شفا"
              />

              <div className="mt-3 flex items-center gap-2">
                <select className="h-9 rounded border border-gray-300 px-2">
                  <option>بدون إجراء</option>
                  <option>القائمة الرئيسية</option>
                  <option>تحويل لخدمة العملاء</option>
                </select>
                <span className="text-gray-500">إجراء البوت</span>
              </div>

              <div className="mt-4 rounded-lg border border-gray-200 p-3">
                <div className="mb-2 text-xs font-semibold text-gray-600">الأيقونات</div>
                <div className="grid grid-cols-[40px,1fr,1fr] items-center gap-2">
                  <span className="text-xs text-gray-500">#</span>
                  <input className="rounded border border-gray-300 px-2 py-1" defaultValue="المتجر الإلكتروني" />
                  <select className="rounded border border-gray-300 px-2 py-1">
                    <option>ذهاب إلى قائمة</option>
                    <option>تحويل لخدمة العملاء</option>
                    <option>إنهاء المحادثة</option>
                  </select>
                </div>
                <div className="mt-2 grid grid-cols-[40px,1fr,1fr] items-center gap-2">
                  <span className="text-xs text-gray-500">#</span>
                  <input className="rounded border border-gray-300 px-2 py-1" />
                  <select className="rounded border border-gray-300 px-2 py-1">
                    <option>بدون إجراء</option>
                    <option>إرسال نص</option>
                    <option>إرسال صورة</option>
                  </select>
                </div>
                <div className="mt-2 grid grid-cols-[40px,1fr,1fr] items-center gap-2">
                  <span className="text-xs text-gray-500">#</span>
                  <input className="rounded border border-gray-300 px-2 py-1" />
                  <select className="rounded border border-gray-300 px-2 py-1">
                    <option>بدون إجراء</option>
                    <option>إرسال نص</option>
                    <option>إرسال صورة</option>
                  </select>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 text-xs text-gray-600">
                <div className="rounded border border-gray-200 bg-gray-50 px-3 py-2">عنوان الأيقونة (20 حرف)</div>
                <div className="rounded border border-gray-200 bg-gray-50 px-3 py-2">الخدمات الرئيسية</div>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-3">
                <input className="rounded border border-gray-300 px-2 py-1" placeholder="خدمة أخرى" />
                <input className="rounded border border-gray-300 px-2 py-1" placeholder="اختر من هنا" />
              </div>

              <div className="mt-4 flex items-center justify-between">
                <button className="rounded-lg bg-emerald-500 px-4 py-2 text-white">تفعيل من الشجرة للبوت</button>
                <button className="rounded-lg bg-brand-500 px-4 py-2 text-white">حفظ البيانات للبوت</button>
              </div>
            </div>

            <div className="space-y-3">
              <button className="w-full rounded-lg bg-gray-600 px-3 py-2 text-white">نص الرسالة</button>
              <div className="text-center text-xs text-gray-500">600 حرف</div>
              <button className="w-full rounded-lg bg-gray-600 px-3 py-2 text-white">نهاية الرسالة</button>
              <div className="text-center text-xs text-gray-500">200 حرف</div>
              <button className="w-full rounded-lg bg-gray-600 px-3 py-2 text-white">القول</button>
              <div className="text-center text-xs text-gray-500">60 حرف</div>
              <button className="w-full rounded-lg bg-gray-600 px-3 py-2 text-white">إجراء البوت</button>
              <button className="w-full rounded-lg bg-gray-600 px-3 py-2 text-white">الأيقونات</button>
              <div className="text-center text-xs text-gray-500">20 حرف</div>
            </div>
          </div>
        </div>
      </div>
    </BotTreeShell>
  );
}
