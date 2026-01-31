"use client";
import React from "react";
import Link from "next/link";
import {
  ChatIcon,
  DocsIcon,
  ListIcon,
  TableIcon,
  BellIcon,
  DollarLineIcon,
  PlugInIcon,
  BoxCubeIcon,
  GridIcon,
  MailIcon,
  PaperPlaneIcon,
  CalenderIcon,
  ShootingStarIcon,
  UserCircleIcon,
  GroupIcon,
  TimeIcon,
  CopyIcon,
  TaskIcon,
} from "@/icons";

const topStats = [
  {
    title: "باقة التنبيهات والدعاية",
    rows: [
      { label: "الرصيد", value: "82,000" },
      { label: "المستهلك", value: "77,778" },
      { label: "المتاح", value: "4,222" },
    ],
  },
  {
    title: "باقة محادثات الذكاء الاصطناعي",
    rows: [
      { label: "الرصيد", value: "0" },
      { label: "المستهلك", value: "0" },
      { label: "المتاح", value: "0" },
    ],
  },
  {
    title: "باقة خدمة العملاء (PrePaid)",
    rows: [
      { label: "الرصيد", value: "100,000" },
      { label: "المتاح", value: "89,789" },
    ],
  },
  {
    title: "إحصائية رسائل خدمة العملاء",
    rows: [
      { label: "اليوم", value: "0" },
      { label: "آخر أسبوع", value: "111" },
      { label: "آخر شهر", value: "395" },
    ],
  },
];

const services = [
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
    title: "إرسال نموذج تفاعلي",
    description: "إرسال رسائل تفاعلية إلى العملاء",
    icon: PaperPlaneIcon,
    href: "/interactive-template-send",
  },
  {
    title: "إرسال رسالة خدمة عملاء",
    description: "إرسال رسالة خدمة عملاء - 24 ساعة",
    icon: PaperPlaneIcon,
    href: "/customer-service-send",
  },
  {
    title: "رسائل التنبيهات والدعاية",
    description: "متابعة تفاعل العملاء مع الرسائل",
    icon: ChatIcon,
    href: "/ads-messages",
  },
  {
    title: "النماذج التفاعلية وسير العمل",
    description: "إدارة النماذج التفاعلية",
    icon: ShootingStarIcon,
    href: "/interactive-templates-workflow",
  },
  {
    title: "الخدمات التفاعلية وسير العمل",
    description: "إدارة الخدمات التفاعلية",
    icon: TableIcon,
    href: "/interactive-services",
  },
  {
    title: "الرسائل المجدولة",
    description: "إدارة الرسائل المجدولة",
    icon: CalenderIcon,
    href: "/scheduled-messages",
  },
  {
    title: "الحملات التسويقية",
    description: "التواصل مع العملاء بالحملات",
    icon: DollarLineIcon,
    href: "/campaigns",
  },
  {
    title: "مستشار البوت",
    description: "إدارة إحصائيات البوت",
    icon: UserCircleIcon,
  },
  {
    title: "شجرة الرد الآلي",
    description: "إدارة قوائم شجرة الرد الآلي",
    icon: TaskIcon,
    href: "/bot-tree",
  },
  {
    title: "رسائل البوت التفاعلية",
    description: "متابعة تفاعل العملاء على نماذج الرسائل",
    icon: ChatIcon,
    href: "/bot-tree/messages",
  },
  {
    title: "إدارة أرقام العملاء",
    description: "إدارة واستعراض أرقام العملاء",
    icon: UserCircleIcon,
  },
  {
    title: "إدارة المجموعات",
    description: "إدارة واستعراض المجموعات",
    icon: GroupIcon,
  },
  {
    title: "تقارير المحادثات",
    description: "إدارة تقارير المحادثات",
    icon: ChatIcon,
    href: "/interactive-services",
  },
  {
    title: "السلات المتروكة",
    description: "التواصل مع العملاء بالسلات المتروكة",
    icon: BoxCubeIcon,
  },
  {
    title: "إدارة الأحداث",
    description: "إدارة الأحداث والتنبيهات مع كل حدث",
    icon: PlugInIcon,
  },
  {
    title: "الفروع وأوقات العمل",
    description: "إدارة قائمة الفروع وأوقات العمل",
    icon: TimeIcon,
  },
  {
    title: "لينك للروابط المختصرة",
    description: "استعراض تفاصيل الروابط المختصرة",
    icon: CopyIcon,
  },
  {
    title: "حساب الواتساب",
    description: "إدارة بيانات حساب الواتساب",
    icon: BellIcon,
  },
  {
    title: "مساحة العمل",
    description: "إدارة واستعراض ملفات العمل",
    icon: TableIcon,
  },
  {
    title: "تقرير استهلاك رصيد الرسائل",
    description: "استعراض استهلاك رصيد الرسائل والمحادثات",
    icon: ListIcon,
  },
  {
    title: "الباقات والفواتير",
    description: "استعراض الباقات وطباعة الفواتير",
    icon: DocsIcon,
  },
  {
    title: "لوحة التحكم العامة",
    description: "إعدادات الإدارة العامة",
    icon: GridIcon,
  },
];

export default function AdminDashboardPage() {
  return (
    <section dir="rtl" className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-gray-800">لوحة المؤشرات</h1>
          <p className="mt-1 text-sm text-gray-500">نظرة موحدة على الأداء، القنوات، والنتائج التشغيلية.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/campaigns"
            className="rounded-lg bg-brand-500 px-4 py-2 text-sm font-medium text-white"
          >
            إنشاء حملة
          </Link>
          <Link
            href="/inbox"
            className="rounded-lg border border-gray-200 px-4 py-2 text-sm text-gray-700"
          >
            فتح المحادثات
          </Link>
          <Link
            href="/customers"
            className="rounded-lg border border-gray-200 px-4 py-2 text-sm text-gray-700"
          >
            إدارة العملاء
          </Link>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        {topStats.map((stat) => (
          <div
            key={stat.title}
            className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-white/[0.03]"
          >
            <h3 className="text-sm font-semibold text-gray-800">{stat.title}</h3>
            <div className="mt-4 grid gap-3">
              {stat.rows.map((row) => (
                <div key={`${stat.title}-${row.label}`} className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">{row.label}</span>
                  <span className="text-base font-semibold text-gray-800">{row.value}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        {services.map((item) => {
          const Icon = item.icon;
          const content = (
            <>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-500">
                <Icon className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-800">{item.title}</p>
                <p className="mt-1 text-xs text-gray-500">{item.description}</p>
              </div>
            </>
          );

          return item.href ? (
            <Link
              key={item.title}
              href={item.href}
              className="flex items-center gap-4 rounded-2xl border border-gray-200 bg-white p-4 shadow-theme-xs transition hover:border-brand-200 hover:shadow-theme-sm dark:border-gray-800 dark:bg-white/[0.03]"
            >
              {content}
            </Link>
          ) : (
            <div
              key={item.title}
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
