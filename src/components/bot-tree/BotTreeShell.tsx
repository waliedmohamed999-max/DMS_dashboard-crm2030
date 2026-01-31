"use client";
import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ChatIcon,
  DocsIcon,
  ListIcon,
  PaperPlaneIcon,
  CloseIcon,
  BoltIcon,
  CalenderIcon,
  PlugInIcon,
  TaskIcon,
} from "@/icons";
import { fetchJson } from "@/lib/api";
import { BotListItem } from "@/types/bot";

const tabs = [
  { key: "message", label: "الرسالة", href: "/bot-tree", icon: ChatIcon },
  { key: "submenus", label: "القوائم الفرعية", href: "/bot-tree/submenus", icon: ListIcon },
  { key: "linked", label: "الرسائل المرتبطة", href: "/bot-tree/linked-messages", icon: PaperPlaneIcon },
  { key: "wrong", label: "رسالة رقم خطأ", href: "/bot-tree/wrong-number", icon: CloseIcon },
  { key: "keywords", label: "الكلمات التفاعلية", href: "/bot-tree/keywords", icon: BoltIcon },
  { key: "bot-messages", label: "رسائل البوت", href: "/bot-tree/messages", icon: DocsIcon },
  { key: "definitions", label: "تعريفات البوت", href: "/bot-tree/definitions", icon: TaskIcon },
  { key: "work-hours", label: "مواعيد العمل", href: "/bot-tree/work-hours", icon: CalenderIcon },
  { key: "settings", label: "إعدادات البوت", href: "/bot-tree/settings", icon: PlugInIcon },
];

function Toggle({
  value,
  onClick,
}: {
  value?: boolean;
  onClick?: () => void;
}) {
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onClick?.();
        }
      }}
      className={`inline-flex h-6 w-12 items-center rounded-full border px-1 text-[10px] ${
        value ? "border-emerald-400 bg-emerald-50" : "border-gray-300 bg-white"
      }`}
    >
      <span
        className={`h-4 w-4 rounded-full ${
          value ? "bg-emerald-500 ms-auto" : "bg-gray-400"
        }`}
      />
      <span className="ms-2 text-gray-500">{value ? "ON" : "OFF"}</span>
    </div>
  );
}

type BotTreeShellProps = {
  activeKey: string;
  children: React.ReactNode;
};

export default function BotTreeShell({ activeKey, children }: BotTreeShellProps) {
  const [lists, setLists] = useState<BotListItem[]>([]);
  const [selectedList, setSelectedList] = useState("القائمة الرئيسية");

  useEffect(() => {
    fetchJson<BotListItem[]>("/api/bot/lists").then(setLists).catch(() => {
      setLists([]);
    });
  }, []);

  const rightItems = useMemo(() => lists.length || !lists.length, [lists.length]);

  return (
    <section
      dir="rtl"
      className="space-y-4 rounded-2xl border border-gray-200 bg-white p-4"
      style={{
        backgroundImage: "radial-gradient(#e5e7eb 1px, transparent 1px)",
        backgroundSize: "22px 22px",
      }}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-2xl text-gray-500">←</span>
          <h1 className="text-xl font-bold text-gray-800">شجرة الرد الآلي</h1>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 border-b border-gray-200 pb-3">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = tab.key === activeKey;
          return (
            <Link
              key={tab.key}
              href={tab.href}
              className={`inline-flex items-center gap-2 rounded-md border px-3 py-2 text-sm ${
                active
                  ? "border-brand-500 bg-brand-500 text-white"
                  : "border-gray-200 bg-white text-gray-700"
              }`}
            >
              <Icon className="h-4 w-4" />
              {tab.label}
            </Link>
          );
        })}
      </div>

      <div className="grid gap-4 lg:grid-cols-[320px,1fr,320px]">
        <div className="rounded-2xl border border-gray-200 bg-white p-4">
          <div className="rounded-xl border border-gray-200 bg-gray-50 p-3 text-sm">
            <div className="rounded-xl border border-gray-200 bg-white p-3">
              <div className="flex items-center justify-between text-xs text-gray-400">
                <span>آخر رسالة</span>
                <span>12:41 م</span>
              </div>
              <div className="mt-2 rounded-lg border border-gray-200 bg-gray-50 p-2 text-xs text-gray-700">
                عذرًا، الرجاء التأكد من إرسال رقم متوفر من القائمة
              </div>
              <div className="mt-3 rounded-lg border border-gray-200 bg-white p-2">
                <div className="text-xs font-semibold text-gray-700">الخدمات الرئيسية</div>
                <div className="mt-2 space-y-2 text-xs text-gray-700">
                  {[
                    "تتبع الطلب",
                    "آخر عروضنا",
                    "التوصيل وطرق الدفع",
                    "الاستبدال والاسترجاع",
                    "كود خصم",
                    "إنشاء طلب",
                    "منتجاتنا",
                    "صفحات السوشيال ميديا",
                    "سياسة المتجر",
                  ].map((item) => (
                    <label key={item} className="flex items-center gap-2">
                      <input type="radio" />
                      <span>{item}</span>
                    </label>
                  ))}
                </div>
              </div>
              <button className="mt-3 w-full rounded-lg border border-gray-300 px-3 py-2 text-xs text-brand-600">
                اختر من هنا
              </button>
            </div>
            <button className="mt-3 w-full rounded-lg border border-brand-500 px-3 py-2 text-sm text-brand-600">
              معاينة الرسالة
            </button>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-4">
          {children}
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-4">
          <div className="mb-3 flex items-center justify-between text-sm">
            <span className="font-semibold text-gray-700">بوت</span>
            <select className="rounded border border-gray-300 px-2 py-1 text-sm">
              <option>القائمة الرئيسية</option>
              <option>تتبع الطلب</option>
              <option>آخر عروضنا</option>
            </select>
          </div>
          <div className="flex items-center justify-between gap-2">
            <select
              value={selectedList}
              onChange={(event) => setSelectedList(event.target.value)}
              className="h-10 flex-1 rounded-lg border border-gray-300 px-2 text-sm"
            >
              <option>القائمة الرئيسية</option>
              {lists.map((item) => (
                <option key={item.id}>{item.name}</option>
              ))}
            </select>
            <div className="w-8 rounded border border-gray-300 text-center">▼</div>
          </div>

          <div className="mt-4 space-y-2 text-sm">
            {rightItems && lists.length ? (
              lists.map((item) => (
                <div key={item.id} className="rounded-md bg-rose-50 px-3 py-2 text-gray-700">
                  {item.name}
                </div>
              ))
            ) : (
              <>
                {[
                  "تتبع الطلب",
                  "آخر عروضنا",
                  "التوصيل وطرق الدفع",
                  "كود خصم",
                  "إنشاء طلب",
                  "منتجاتنا",
                  "صفحات السوشيال ميديا",
                  "سياسة المتجر",
                ].map((item) => (
                  <div key={item} className="rounded-md bg-rose-50 px-3 py-2 text-gray-700">
                    {item}
                  </div>
                ))}
                <div className="rounded-md bg-rose-50 px-3 py-2 text-gray-700">
                  الاستبدال والاسترجاع
                  <div className="mt-2 space-y-2 ps-2 text-xs text-gray-600">
                    <div className="rounded bg-rose-100 px-2 py-1">الاستفسار عن طلب سابق</div>
                    <div className="rounded bg-rose-100 px-2 py-1">طلب الاستبدال</div>
                    <div className="rounded bg-rose-100 px-2 py-1">طلب الاسترجاع</div>
                    <div className="rounded bg-rose-100 px-2 py-1">المتجر الإلكتروني</div>
                  </div>
                </div>
              </>
            )}
          </div>

          <button className="mt-4 w-full rounded-lg bg-brand-500 px-4 py-2 text-sm text-white">
            إنشاء قائمة جديدة
          </button>
        </div>
      </div>
    </section>
  );
}

export { Toggle };
