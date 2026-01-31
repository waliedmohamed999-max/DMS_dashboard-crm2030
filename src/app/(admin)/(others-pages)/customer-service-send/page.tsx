"use client";
import React, { useState } from "react";

const customers = [
  { id: 1, name: "فواز كعبي", phone: "966552576227" },
  { id: 2, name: "ريم السالم", phone: "966501112233" },
  { id: 3, name: "عبدالله الحربي", phone: "966503334455" },
];

export default function CustomerServiceSendPage() {
  const [selectedPhones, setSelectedPhones] = useState<string[]>([]);
  const [message, setMessage] = useState("");
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeGroups, setIncludeGroups] = useState(false);
  const [convertToVoice, setConvertToVoice] = useState(false);
  const [schedule, setSchedule] = useState<"yes" | "no">("no");

  return (
    <section dir="rtl" className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold text-gray-800">إرسال رسالة</h1>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-white/[0.03]">
        <div className="grid gap-4 lg:grid-cols-[320px_1fr]">
          <div className="rounded-xl border border-gray-100 bg-gray-50 p-3">
            <div className="mb-2 flex items-center justify-between">
              <p className="text-sm font-semibold text-gray-700">قائمة العملاء</p>
              <div className="flex items-center gap-2 text-xs text-gray-400">
                <button className="rounded border border-gray-200 px-2 py-1">
                  ▲
                </button>
                <button className="rounded border border-gray-200 px-2 py-1">
                  ▼
                </button>
                <button className="rounded border border-gray-200 px-2 py-1">
                  ✖
                </button>
              </div>
            </div>
            <div className="h-64 overflow-auto rounded-lg border border-gray-200 bg-white p-2">
              {customers.map((customer) => (
                <button
                  key={customer.id}
                  onClick={() => {
                    setSelectedPhones((prev) =>
                      prev.includes(customer.phone)
                        ? prev.filter((phone) => phone !== customer.phone)
                        : [...prev, customer.phone]
                    );
                  }}
                  className={`flex w-full items-center justify-between rounded-md px-3 py-2 text-sm ${
                    selectedPhones.includes(customer.phone)
                      ? "bg-brand-50 text-brand-600"
                      : "hover:bg-gray-50"
                  }`}
                >
                  <span>{customer.name}</span>
                  <span className="text-xs text-gray-400">{customer.phone}</span>
                </button>
              ))}
            </div>

            <div className="mt-3 rounded-lg border border-gray-200 bg-white p-3 text-sm text-gray-600">
              <p className="mb-2 font-semibold text-gray-700">
                ملخص للبيانات
              </p>
              <div className="flex items-center justify-between py-1">
                <span>مجموعات</span>
                <span>0</span>
              </div>
              <div className="flex items-center justify-between py-1">
                <span>أرقام العملاء</span>
                <span>{selectedPhones.length}</span>
              </div>
              <div className="flex items-center justify-between py-1">
                <span>يدوي</span>
                <span>0</span>
              </div>
              <div className="flex items-center justify-between py-1">
                <span>الإجمالي</span>
                <span>{selectedPhones.length}</span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="grid gap-4 lg:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  حساب الواتساب
                </label>
                <select className="h-10 w-full rounded-lg border border-gray-300 bg-transparent px-3 text-sm">
                  <option>966552576227</option>
                </select>
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  نوع الرسالة
                </label>
                <select className="h-10 w-full rounded-lg border border-gray-300 bg-transparent px-3 text-sm">
                  <option>نص</option>
                  <option>صورة</option>
                  <option>ملف</option>
                </select>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={includeNumbers}
                  onChange={(event) => setIncludeNumbers(event.target.checked)}
                />
                <span className="text-sm text-gray-600">أرقام</span>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={includeGroups}
                  onChange={(event) => setIncludeGroups(event.target.checked)}
                />
                <span className="text-sm text-gray-600">مجموعات</span>
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                الأرقام
              </label>
              <textarea
                rows={4}
                className="w-full rounded-lg border border-gray-300 bg-transparent px-3 py-2 text-sm"
                placeholder="مثال: 9665XXXXXXXX,2010XXXXXXXX,967XXXXXXXX"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                المحتوى
              </label>
              <textarea
                rows={4}
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                className="w-full rounded-lg border border-gray-300 bg-transparent px-3 py-2 text-sm"
              />
            </div>

            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={convertToVoice}
                onChange={(event) => setConvertToVoice(event.target.checked)}
              />
              <span className="text-sm text-gray-600">
                تحويل الرسالة النصية إلى صوتية
              </span>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-sm text-gray-600">جدولة</span>
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="radio"
                  name="schedule"
                  value="yes"
                  checked={schedule === "yes"}
                  onChange={() => setSchedule("yes")}
                />
                نعم
              </label>
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="radio"
                  name="schedule"
                  value="no"
                  checked={schedule === "no"}
                  onChange={() => setSchedule("no")}
                />
                لا
              </label>
            </div>

            <div className="flex items-center gap-2">
              <button className="rounded-lg bg-brand-500 px-6 py-2 text-sm font-medium text-white hover:bg-brand-600">
                إرسال
              </button>
              <button className="rounded-lg border border-gray-300 px-6 py-2 text-sm text-gray-700 hover:bg-gray-50">
                رجوع
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
