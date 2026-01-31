"use client";
import React from "react";
import {
  BellIcon,
  ChatIcon,
  MailIcon,
  PaperPlaneIcon,
  DocsIcon,
  TableIcon,
  CalenderIcon,
  ListIcon,
} from "@/icons";

const stats = [
  { title: "باقة التنبيهات والدعاية", meta: "الرصيد", value: "82,000" },
  { title: "باقة التنبيهات والدعاية", meta: "المستهلك", value: "77,778" },
  { title: "باقة التنبيهات والدعاية", meta: "المتاح", value: "4,222" },
  { title: "إحصائية رسائل خدمة العملاء", meta: "آخر شهر", value: "395" },
];

const actions = [
  {
    title: "الرسائل الواردة",
    description: "إدارة الرسائل الواردة",
    icon: MailIcon,
    href: "/incoming-messages",
  },
  {
    title: "الرسائل الصادرة",
    description: "إدارة الرسائل الصادرة",
    icon: PaperPlaneIcon,
    href: "/outgoing-messages",
  },
  {
    title: "رسائل التنبيهات والدعاية",
    description: "متابعة تفاعل العملاء",
    icon: ChatIcon,
    href: "/ads-messages",
  },
  {
    title: "الرسائل المجدولة",
    description: "إدارة الرسائل المجدولة",
    icon: CalenderIcon,
    href: "/scheduled-messages",
  },
  {
    title: "رسائل خدمة العملاء",
    description: "إرسال رسائل خدمة العملاء",
    icon: BellIcon,
    href: "/customer-service-send",
  },
  {
    title: "النماذج التفاعلية وسير العمل",
    description: "إدارة النماذج التفاعلية",
    icon: DocsIcon,
    href: "/interactive-templates-workflow",
  },
  {
    title: "الخدمات التفاعلية وسير العمل",
    description: "إدارة الخدمات التفاعلية",
    icon: TableIcon,
    href: "/interactive-services",
  },
  {
    title: "الحملات التسويقية",
    description: "التواصل مع العملاء بالحملات",
    icon: ListIcon,
    href: "/campaigns",
  },
];

export default function NotificationsAdsPage() {
  return (
    <section dir="rtl" className="space-y-4">
      <div>
        <h1 className="text-xl font-bold text-gray-800">التنبيهات والدعاية</h1>
        <p className="mt-1 text-sm text-gray-500">
          إدارة رسائل التنبيهات والتسويق للعملاء.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        {stats.map((stat, index) => (
          <div
            key={`${stat.title}-${index}`}
            className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-white/[0.03]"
          >
            <p className="text-xs text-gray-400">{stat.title}</p>
            <div className="mt-3 flex items-end justify-between">
              <div>
                <p className="text-xs text-gray-500">{stat.meta}</p>
                <p className="mt-2 text-xl font-semibold text-gray-800">
                  {stat.value}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        {actions.map((action) => {
          const Icon = action.icon;
          const content = (
            <>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-500">
                <Icon className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-800">
                  {action.title}
                </p>
                <p className="mt-1 text-xs text-gray-500">
                  {action.description}
                </p>
              </div>
            </>
          );

          return action.href ? (
            <a
              key={action.title}
              href={action.href}
              className="flex items-center gap-4 rounded-2xl border border-gray-200 bg-white p-4 shadow-theme-xs transition hover:border-brand-200 hover:shadow-theme-sm dark:border-gray-800 dark:bg-white/[0.03]"
            >
              {content}
            </a>
          ) : (
            <div
              key={action.title}
              className="flex items-center gap-4 rounded-2xl border border-gray-200 bg-white p-4 shadow-theme-xs dark:border-gray-800 dark:bg-white/[0.03]"
            >
              {content}
            </div>
          );
        })}
      </div>
    </section>
  );
}
