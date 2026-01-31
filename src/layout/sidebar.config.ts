import React from "react";
import {
  BoxCubeIcon,
  DollarLineIcon,
  GridIcon,
  PageIcon,
  PieChartIcon,
  PlugInIcon,
  TableIcon,
  UserCircleIcon,
  BoxIcon,
} from "../icons/index";

export type NavItem = {
  name: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  path?: string;
  subItems?: { name: string; path: string; pro?: boolean; new?: boolean }[];
};

export const navItems: NavItem[] = [
  {
    icon: GridIcon,
    name: "الصفحة الرئيسية",
    path: "/",
  },
  {
    icon: PlugInIcon,
    name: "إدارة القنوات",
    path: "/channels",
  },
  {
    icon: PieChartIcon,
    name: "لوحة المؤشرات",
    subItems: [
      { name: "العملاء", path: "/analytics/customers" },
      { name: "مؤشرات المحادثات", path: "/analytics/conversations" },
      { name: "مؤشرات سرعة الأداء", path: "/analytics/performance-speed" },
      { name: "مؤشرات الإنجاز", path: "/analytics/achievements" },
      { name: "لوحة أداء الموظفين", path: "/analytics/employees-performance" },
      { name: "الحالة", path: "/analytics/status" },
      { name: "الاشتراك", path: "/analytics/subscription" },
      {
        name: "تقرير تسليم الرسائل القصيرة",
        path: "/analytics/sms-delivery-report",
        pro: true,
      },
      {
        name: "استخدام الذكاء الاصطناعي",
        path: "/analytics/ai-usage",
        new: true,
      },
    ],
  },
  {
    icon: PageIcon,
    name: "صندوق الوارد",
    path: "/inbox",
  },
  {
    icon: UserCircleIcon,
    name: "العملاء",
    path: "/customers",
  },
  {
    icon: DollarLineIcon,
    name: "الحملات التسويقية",
    path: "/campaigns",
  },
  {
    icon: PageIcon,
    name: "نماذج واتساب",
    path: "/templates",
  },
  {
    icon: TableIcon,
    name: "الإعدادات",
    path: "/settings",
  },
  {
    icon: PageIcon,
    name: "نظام التذاكر",
    path: "/ticketing-system",
  },
  {
    icon: UserCircleIcon,
    name: "إدارة بياناتي",
    path: "/my-data",
  },
  {
    icon: TableIcon,
    name: "إعدادات المنشأة",
    path: "/organization-settings",
  },
  {
    icon: BoxIcon,
    name: "منصة المتجر",
    path: "/store-platform",
  },
  {
    icon: PageIcon,
    name: "التنبيهات والدعاية",
    path: "/notifications-ads",
  },
  {
    icon: PlugInIcon,
    name: "الخدمات التفاعلية والبوت",
    path: "/interactive-services",
  },
  {
    icon: BoxCubeIcon,
    name: "السلات المتروكة",
    path: "/abandoned-carts",
  },
  {
    icon: GridIcon,
    name: "لوحة التحكم العامة",
    path: "/admin-dashboard",
  },
];

export const othersItems: NavItem[] = [
  {
    icon: PieChartIcon,
    name: "المخططات",
    subItems: [
      { name: "مخطط خطي", path: "/line-chart", pro: false },
      { name: "مخطط شريطي", path: "/bar-chart", pro: false },
    ],
  },
  {
    icon: BoxCubeIcon,
    name: "عناصر الواجهة",
    subItems: [
      { name: "التنبيهات", path: "/alerts", pro: false },
      { name: "الصورة الرمزية", path: "/avatars", pro: false },
      { name: "شارة", path: "/badge", pro: false },
      { name: "أزرار", path: "/buttons", pro: false },
      { name: "الصور", path: "/images", pro: false },
    ],
  },
  {
    icon: PlugInIcon,
    name: "المصادقة",
    subItems: [
      { name: "تسجيل الدخول", path: "/signin", pro: false },
      { name: "تسجيل جديد", path: "/signup", pro: false },
    ],
  },
];
