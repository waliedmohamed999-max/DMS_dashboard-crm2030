import React from "react";
import Link from "next/link";
import { EcommerceMetrics } from "@/components/ecommerce/EcommerceMetrics";
import MonthlyTarget from "@/components/ecommerce/MonthlyTarget";
import DemographicCard from "@/components/ecommerce/DemographicCard";
import { ChatIcon, DocsIcon, ListIcon, TableIcon } from "@/icons";

export default function Ecommerce() {
  const quickTiles = [
    {
      title: "إحصائية الرسائل",
      description: "ملخص تفاعل العملاء",
      icon: ChatIcon,
    },
    {
      title: "النماذج والبيانات",
      description: "إدارة النماذج والبيانات",
      icon: TableIcon,
    },
    {
      title: "التقارير",
      description: "تقارير الأداء",
      icon: ListIcon,
    },
    {
      title: "المستندات",
      description: "ملفات وبيانات داعمة",
      icon: DocsIcon,
    },
  ];

  const kpiCards = [
    { label: "رسائل اليوم", value: "1,284", trend: "+18%", helper: "مقارنة بالأمس" },
    { label: "زمن الاستجابة", value: "6 دقائق", trend: "-12%", helper: "تحسن ملحوظ" },
    { label: "معدل الحل", value: "92%", trend: "+2.1%", helper: "خلال الأسبوع" },
    { label: "التزام SLA", value: "96%", trend: "+1.4%", helper: "آخر 7 أيام" },
  ];

  const channelHealth = [
    { name: "واتساب", status: "متصل", note: "آخر مزامنة قبل 2 دقيقة" },
    { name: "انستغرام", status: "قيد التفعيل", note: "بانتظار مراجعة" },
    { name: "فيسبوك", status: "متصل", note: "تعمل بدون أخطاء" },
    { name: "تيك توك", status: "غير متصل", note: "تحتاج إعادة ربط" },
  ];

  const recentActivity = [
    { title: "تم إغلاق محادثة", meta: "عميل: إبراهيم الناشري • قبل 8 دقائق" },
    { title: "إرسال قالب واتساب", meta: "حملة: اليوم الوطني • قبل 25 دقيقة" },
    { title: "إنشاء تذكرة دعم", meta: "رقم: #3481 • قبل ساعة" },
    { title: "تعديل صلاحيات مستخدم", meta: "المستخدم: خالد القرني • قبل 3 ساعات" },
  ];

  const workflowStats = [
    { label: "محادثات مفتوحة", value: 128 },
    { label: "قيد المتابعة", value: 46 },
    { label: "تم الإغلاق", value: 312 },
    { label: "مرتفعة الأولوية", value: 9 },
  ];

  const qualityMetrics = [
    { label: "رضا العملاء", value: "4.7/5" },
    { label: "معدل التحويل", value: "3.8%" },
    { label: "معدل فتح الرسائل", value: "78%" },
  ];

  const highlightCampaigns = [
    { name: "حملة اليوم الوطني", sent: 9541, delivered: "92%", status: "نشطة" },
    { name: "سلات متروكة", sent: 612, delivered: "88%", status: "نشطة" },
    { name: "عرض نهاية الأسبوع", sent: 3210, delivered: "90%", status: "متوقفة" },
  ];

  return (
    <div dir="rtl" className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">لوحة التحكم العامة</h1>
          <p className="mt-1 text-sm text-gray-500">نظرة شاملة على الأداء والتواصل الفوري مع العملاء.</p>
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

      <div className="grid grid-cols-12 gap-4 md:gap-6">
        <div className="col-span-12 sm:col-span-4">
          <EcommerceMetrics />
        </div>
        <div className="col-span-12 sm:col-span-4">
          <MonthlyTarget />
        </div>
        <div className="col-span-12 sm:col-span-4">
          <DemographicCard />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        {quickTiles.map((tile) => {
          const Icon = tile.icon;
          return (
            <div
              key={tile.title}
              className="flex items-center gap-4 rounded-2xl border border-gray-200 bg-white p-4 shadow-theme-xs dark:border-gray-800 dark:bg-white/[0.03]"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-500">
                <Icon className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-800">{tile.title}</p>
                <p className="mt-1 text-xs text-gray-500">{tile.description}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        {kpiCards.map((card) => (
          <div key={card.label} className="rounded-2xl border border-gray-200 bg-white p-4">
            <p className="text-xs text-gray-500">{card.label}</p>
            <div className="mt-2 flex items-end justify-between">
              <span className="text-xl font-bold text-gray-800">{card.value}</span>
              <span className="text-xs font-semibold text-emerald-600">{card.trend}</span>
            </div>
            <p className="mt-1 text-[11px] text-gray-400">{card.helper}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="rounded-2xl border border-gray-200 bg-white p-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-gray-800">صحة القنوات</h3>
            <Link className="text-xs text-brand-500" href="/channels">
              إدارة القنوات
            </Link>
          </div>
          <div className="mt-4 space-y-3">
            {channelHealth.map((channel) => (
              <div key={channel.name} className="flex items-center justify-between rounded-xl bg-gray-50 px-3 py-2">
                <div>
                  <p className="text-sm text-gray-800">{channel.name}</p>
                  <p className="text-[11px] text-gray-500">{channel.note}</p>
                </div>
                <span
                  className={`rounded-full px-3 py-1 text-xs ${
                    channel.status === "متصل"
                      ? "bg-emerald-50 text-emerald-700"
                      : channel.status === "قيد التفعيل"
                      ? "bg-amber-50 text-amber-700"
                      : "bg-rose-50 text-rose-700"
                  }`}
                >
                  {channel.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-gray-800">آخر الأنشطة</h3>
            <Link className="text-xs text-brand-500" href="/audit">
              سجل النشاط
            </Link>
          </div>
          <div className="mt-4 space-y-3">
            {recentActivity.map((activity) => (
              <div key={activity.title} className="rounded-xl bg-gray-50 px-3 py-2">
                <p className="text-sm text-gray-800">{activity.title}</p>
                <p className="text-[11px] text-gray-500">{activity.meta}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-gray-800">سير العمل اليومي</h3>
            <Link className="text-xs text-brand-500" href="/inbox">
              إدارة المحادثات
            </Link>
          </div>
          <div className="mt-4 space-y-3">
            {workflowStats.map((stat) => (
              <div key={stat.label} className="flex items-center justify-between rounded-xl bg-gray-50 px-3 py-2">
                <span className="text-xs text-gray-500">{stat.label}</span>
                <span className="text-sm font-semibold text-gray-800">{stat.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-gray-200 bg-white p-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-gray-800">مؤشرات الجودة</h3>
            <Link className="text-xs text-brand-500" href="/analytics/customers">
              عرض المؤشرات
            </Link>
          </div>
          <div className="mt-4 space-y-3">
            {qualityMetrics.map((metric) => (
              <div key={metric.label} className="flex items-center justify-between rounded-xl bg-gray-50 px-3 py-2">
                <span className="text-xs text-gray-500">{metric.label}</span>
                <span className="text-sm font-semibold text-gray-800">{metric.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-gray-800">أبرز الحملات</h3>
            <Link className="text-xs text-brand-500" href="/campaigns">
              عرض الحملات
            </Link>
          </div>
          <div className="mt-4 space-y-3">
            {highlightCampaigns.map((campaign) => (
              <div key={campaign.name} className="rounded-xl border border-gray-100 px-3 py-2">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-800">{campaign.name}</p>
                  <span className="text-xs text-gray-500">{campaign.status}</span>
                </div>
                <div className="mt-1 flex items-center justify-between text-xs text-gray-500">
                  <span>مرسل: {campaign.sent}</span>
                  <span>التسليم: {campaign.delivered}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
