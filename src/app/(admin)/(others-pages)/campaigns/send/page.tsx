"use client";
import React, { useState } from "react";

const templateOptions = [
  "اختر نموذج الرسالة -- (43)",
  "كمل طلبك",
  "حالة الطلب ملغي",
  "حالة الطلب تم التوصيل",
  "رسالة السلات المتروكة",
  "جاري التوصيل",
  "النموذج الرابع 2",
  "النموذج الثالث",
  "اليوم الوطني السعودي",
  "عزنا بطبعات 21",
  "انشاء محادثة",
  "كود خصم إضافي : ( هبة )",
  "شذى VIP طلة تحكى",
  "شذى",
  "هبة2",
];

const campaignOptions = [
  "اختر الحملة من القائمة -- (34)",
  "حملة اليوم 10-3",
  "حملة اليوم الوطني 4",
  "حملة اليوم الوطني 3",
  "حملة اليوم الوطني 2",
  "حملة اليوم الوطني 1",
  "السلات شذى",
  "حملة 2025 7",
  "سلات خارج الرياض",
  "حملة سلات متروكه",
];

export default function CampaignSendPage() {
  const [template, setTemplate] = useState(templateOptions[0]);
  const [campaign, setCampaign] = useState(campaignOptions[0]);
  const [sendType, setSendType] = useState("جميع الأرقام بالحملة");
  const [time, setTime] = useState("الآن");

  return (
    <section dir="rtl" className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-2xl text-gray-500">←</span>
          <h1 className="text-xl font-bold text-gray-800">
            ارسال الحملات التسويقية
          </h1>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.1fr,1fr]">
        <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-white/[0.03]">
          <div className="rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-center text-sm font-semibold text-brand-600">
            احصائيات الرصيد والحملة
          </div>
          <div className="mt-4 flex items-center justify-center gap-2 text-sm text-brand-600">
            فيديو تدريب
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-red-500 text-white">
              ▶
            </span>
          </div>

          <div className="mt-4 grid gap-3 text-sm">
            {[
              { label: "الحد الأقصى اليومي للإرسال", value: "100,000" },
              { label: "الرصيد الحالي المتاح", value: "4,222" },
              { label: "اجمالي عدد الأرقام بالحملة", value: "0" },
              { label: "اجمالي عدد الإرسال بالحملة", value: "0" },
              { label: "اجمالي عدد الأرقام المتبقي", value: "0" },
            ].map((row) => (
              <div
                key={row.label}
                className="grid grid-cols-[140px,1fr] items-center gap-3"
              >
                <div className="rounded-full border border-gray-200 px-3 py-1 text-center font-semibold text-brand-600">
                  {row.value}
                </div>
                <div className="text-gray-700">{row.label}</div>
              </div>
            ))}
          </div>

          <div className="mt-5 rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-center text-sm font-semibold text-brand-600">
            الوقت المتوقع لإرسال الحملات
          </div>
          <div className="mt-4 grid gap-3 text-sm text-gray-700 sm:grid-cols-2">
            <div className="rounded-full border border-gray-200 px-3 py-2 text-center">
              10,000 عميل: 10 - 20 دقيقة
            </div>
            <div className="rounded-full border border-gray-200 px-3 py-2 text-center">
              50,000 عميل: 30 - 60 دقيقة
            </div>
            <div className="rounded-full border border-gray-200 px-3 py-2 text-center">
              100,000 عميل: 1 - 2 ساعة
            </div>
            <div className="rounded-full border border-gray-200 px-3 py-2 text-center">
              200,000 عميل: 2 - 4 ساعات
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-white/[0.03]">
          <div className="space-y-4 text-sm">
            <div className="grid grid-cols-[1fr,220px] items-center gap-3">
              <select
                value={template}
                onChange={(event) => setTemplate(event.target.value)}
                className="h-10 rounded-lg border border-gray-300 bg-transparent px-3 text-sm"
              >
                {templateOptions.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
              <span className="text-gray-600">نموذج الرسالة</span>
            </div>

            <div className="grid grid-cols-[1fr,220px] items-center gap-3">
              <div className="flex items-center gap-2">
                <button className="h-10 w-10 rounded border border-gray-300 text-gray-600">
                  ▼
                </button>
                <select
                  value={campaign}
                  onChange={(event) => setCampaign(event.target.value)}
                  className="h-10 flex-1 rounded-lg border border-gray-300 bg-transparent px-3 text-sm"
                >
                  {campaignOptions.map((option) => (
                    <option key={option}>{option}</option>
                  ))}
                </select>
              </div>
              <span className="text-gray-600">أرقام الحملة</span>
            </div>

            <div className="grid grid-cols-[1fr,220px] items-center gap-3">
              <select
                value={sendType}
                onChange={(event) => setSendType(event.target.value)}
                className="h-10 rounded-lg border border-gray-300 bg-transparent px-3 text-sm"
              >
                <option>جميع الأرقام بالحملة</option>
                <option>جميع الأرقام أكثر من يوم التسوق</option>
                <option>أرقام محددة فقط حسب المراسلين</option>
              </select>
              <span className="text-gray-600">نوع الإرسال</span>
            </div>

            <div className="grid grid-cols-[1fr,220px] items-center gap-3">
              <div className="flex items-center gap-6">
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    checked={time === "الآن"}
                    onChange={() => setTime("الآن")}
                  />
                  الآن
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    checked={time === "وقت آخر"}
                    onChange={() => setTime("وقت آخر")}
                  />
                  وقت آخر
                </label>
              </div>
              <span className="text-gray-600">وقت الإرسال</span>
            </div>

            <div className="grid grid-cols-[1fr,220px] items-start gap-3">
              <div className="rounded-lg border border-gray-200 bg-gray-50 p-3 text-xs leading-6 text-gray-600">
                مثال: في حال كانت شريحة الإرسال هو 10,000 عميل وبدأت ارسال
                الحملة الساعة 4:00 م الى 10,000 عميل، يجب متابعة الارسال بعد
                مرور 24 ساعة من بدء الحملة أي بعد 4:00 م من اليوم التالي.
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                الحد الأقصى للإرسال
                <span>💡💡</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
