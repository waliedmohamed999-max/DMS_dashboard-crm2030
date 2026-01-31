"use client";
import React, { useMemo, useState } from "react";
import { usePermissions } from "@/hooks/usePermissions";

type PlatformStatus = "متصل" | "قيد المراجعة" | "غير متصل" | "متوقف";

type CampaignStatus = "نشطة" | "قيد المراجعة" | "متوقفة";

type CampaignRow = {
  name: string;
  status: CampaignStatus;
  spend: string;
  reach: string;
  platforms: string;
  updatedAt: string;
};

const platforms = [
  {
    id: "whatsapp",
    name: "WhatsApp Business",
    status: "متصل" as PlatformStatus,
    statusTone: "bg-emerald-50 text-emerald-700",
    hint: "آخر مزامنة قبل 2 دقيقة",
  },
  {
    id: "instagram",
    name: "Instagram Ads",
    status: "قيد المراجعة" as PlatformStatus,
    statusTone: "bg-amber-50 text-amber-700",
    hint: "يتم التحقق من صلاحيات الحساب",
  },
  {
    id: "facebook",
    name: "Facebook Ads",
    status: "متصل" as PlatformStatus,
    statusTone: "bg-emerald-50 text-emerald-700",
    hint: "جاهز للنشر",
  },
  {
    id: "tiktok",
    name: "TikTok Ads",
    status: "غير متصل" as PlatformStatus,
    statusTone: "bg-rose-50 text-rose-700",
    hint: "بحاجة لإعادة الربط",
  },
  {
    id: "snapchat",
    name: "Snapchat Ads",
    status: "متوقف" as PlatformStatus,
    statusTone: "bg-gray-100 text-gray-600",
    hint: "تم إيقاف القناة مؤقتاً",
  },
];

const initialCampaigns: CampaignRow[] = [
  {
    name: "حملة العودة للمدارس",
    status: "نشطة",
    spend: "12,400 ر.س",
    reach: "124k",
    platforms: "واتساب • انستغرام",
    updatedAt: "قبل 8 دقائق",
  },
  {
    name: "حملة نهاية الأسبوع",
    status: "قيد المراجعة",
    spend: "4,980 ر.س",
    reach: "52k",
    platforms: "فيسبوك • تيك توك",
    updatedAt: "قبل 40 دقيقة",
  },
  {
    name: "حملة سلات متروكة",
    status: "متوقفة",
    spend: "2,110 ر.س",
    reach: "18k",
    platforms: "واتساب",
    updatedAt: "قبل 4 ساعات",
  },
];

const alerts = [
  {
    title: "فشل مزامنة قناة TikTok",
    detail: "آخر محاولة قبل 18 دقيقة",
    tone: "border-rose-200 bg-rose-50 text-rose-700",
  },
  {
    title: "انتهاء صلاحيات Instagram Ads",
    detail: "يلزم تحديث توكن الوصول",
    tone: "border-amber-200 bg-amber-50 text-amber-700",
  },
  {
    title: "الحملات النشطة ضمن الحدود",
    detail: "لا توجد تنبيهات حرجة",
    tone: "border-emerald-200 bg-emerald-50 text-emerald-700",
  },
];

const platformFields: Record<string, { title: string; fields: { label: string; placeholder: string }[] }> = {
  facebook: {
    title: "حقول Facebook Ads",
    fields: [
      { label: "حساب الإعلانات", placeholder: "Business Manager ID" },
      { label: "Facebook Pixel", placeholder: "PIX-98231" },
      { label: "أماكن العرض", placeholder: "Feed • Stories" },
      { label: "الهدف الإعلاني", placeholder: "تحويلات الموقع" },
    ],
  },
  instagram: {
    title: "حقول Instagram Ads",
    fields: [
      { label: "الحساب المرتبط", placeholder: "@yourbrand" },
      { label: "نوع الإعلان", placeholder: "Story • Reel" },
      { label: "حساب المبدع", placeholder: "Influencer ID" },
      { label: "CTA", placeholder: "تسوق الآن" },
    ],
  },
  tiktok: {
    title: "حقول TikTok Ads",
    fields: [
      { label: "TikTok Pixel", placeholder: "TT-PIX-212" },
      { label: "Spark Ads", placeholder: "مفعل" },
      { label: "Objective", placeholder: "App Install" },
      { label: "Placement", placeholder: "For You" },
    ],
  },
  snapchat: {
    title: "حقول Snapchat Ads",
    fields: [
      { label: "Snap Pixel", placeholder: "SNAP-PIX-77" },
      { label: "Placement", placeholder: "Discover" },
      { label: "Goal", placeholder: "Swipe Up" },
      { label: "Creative Type", placeholder: "Story Ad" },
    ],
  },
  whatsapp: {
    title: "حقول WhatsApp Business",
    fields: [
      { label: "قالب الرسالة", placeholder: "عرض خصم" },
      { label: "نوع المحادثة", placeholder: "خدمة العملاء" },
      { label: "رقم الإرسال", placeholder: "+9665XXXXXXX" },
      { label: "موافقة القوالب", placeholder: "تمت" },
    ],
  },
};

const statusToneMap: Record<CampaignStatus, string> = {
  نشطة: "text-emerald-600",
  "قيد المراجعة": "text-amber-600",
  متوقفة: "text-gray-500",
};

const statusStepMap: Record<CampaignStatus, number> = {
  "قيد المراجعة": 1,
  نشطة: 2,
  متوقفة: 3,
};

export default function ChannelsPage() {
  const { can } = usePermissions();
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>(["whatsapp", "facebook"]);
  const [activeTab, setActiveTab] = useState("template");
  const [isAdModalOpen, setIsAdModalOpen] = useState(false);
  const [adPlatform, setAdPlatform] = useState<string | null>(null);
  const [campaignRows, setCampaignRows] = useState<CampaignRow[]>(initialCampaigns);

  const stats = useMemo(() => {
    const total = platforms.length;
    const connected = platforms.filter((p) => p.status === "متصل").length;
    const running = campaignRows.filter((c) => c.status === "نشطة").length;
    const pending = campaignRows.filter((c) => c.status === "قيد المراجعة").length;
    return { total, connected, running, pending };
  }, [campaignRows]);

  const platformName = useMemo(() => {
    return platforms.find((item) => item.id === adPlatform)?.name || "منصة إعلانية";
  }, [adPlatform]);

  const platformFieldPack = useMemo(() => {
    if (!adPlatform) return platformFields.whatsapp;
    return platformFields[adPlatform] || platformFields.whatsapp;
  }, [adPlatform]);

  const openAdModal = (platformId?: string) => {
    setAdPlatform(platformId || null);
    setIsAdModalOpen(true);
  };

  const updateCampaignStatus = (name: string, status: CampaignStatus) => {
    setCampaignRows((prev) =>
      prev.map((campaign) =>
        campaign.name === name ? { ...campaign, status, updatedAt: "الآن" } : campaign
      )
    );
  };

  return (
    <section dir="rtl" className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-gray-800">إدارة القنوات</h1>
          <p className="mt-1 text-sm text-gray-500">
            مركز تحكم موحّد لإدارة الربط والإعلانات عبر منصات التواصل.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            className="rounded-lg bg-brand-500 px-4 py-2 text-sm font-medium text-white"
            onClick={() => openAdModal()}
          >
            ربط قناة جديدة
          </button>
          <button className="rounded-lg border border-gray-200 px-4 py-2 text-sm text-gray-700">
            مزامنة جميع القنوات
          </button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <div className="rounded-2xl border border-gray-200 bg-white p-4">
          <p className="text-xs text-gray-500">إجمالي القنوات</p>
          <p className="mt-2 text-lg font-semibold text-gray-800">{stats.total}</p>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-4">
          <p className="text-xs text-gray-500">قنوات متصلة</p>
          <p className="mt-2 text-lg font-semibold text-emerald-600">{stats.connected}</p>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-4">
          <p className="text-xs text-gray-500">حملات نشطة</p>
          <p className="mt-2 text-lg font-semibold text-gray-800">{stats.running}</p>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-4">
          <p className="text-xs text-gray-500">قيد المراجعة</p>
          <p className="mt-2 text-lg font-semibold text-amber-600">{stats.pending}</p>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="rounded-2xl border border-gray-200 bg-white p-4 lg:col-span-2">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-gray-800">القنوات المتصلة</h2>
            <span className="text-xs text-gray-500">واجهة موحّدة لكل المنصات</span>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {platforms.map((platform) => (
              <div key={platform.id} className="rounded-xl border border-gray-100 bg-gray-50 p-3">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-gray-800">{platform.name}</p>
                  <span className={`rounded-full px-3 py-1 text-xs ${platform.statusTone}`}>
                    {platform.status}
                  </span>
                </div>
                <p className="mt-2 text-xs text-gray-500">{platform.hint}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <button
                    className={`rounded-lg px-3 py-1 text-xs ${
                      can("integrations.manage")
                        ? "bg-white text-gray-700 border border-gray-200"
                        : "cursor-not-allowed bg-gray-100 text-gray-400"
                    }`}
                    disabled={!can("integrations.manage")}
                  >
                    إدارة الربط
                  </button>
                  <button
                    className="rounded-lg bg-brand-500 px-3 py-1 text-xs text-white"
                    onClick={() => openAdModal(platform.id)}
                  >
                    إنشاء إعلان
                  </button>
                  <button className="rounded-lg border border-gray-200 px-3 py-1 text-xs text-gray-700">
                    قالب إعلان
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-2xl border border-gray-200 bg-white p-4">
            <h3 className="text-sm font-semibold text-gray-800">تنبيهات القنوات</h3>
            <div className="mt-3 space-y-2">
              {alerts.map((alert) => (
                <div key={alert.title} className={`rounded-lg border px-3 py-2 text-xs ${alert.tone}`}>
                  <p className="font-semibold">{alert.title}</p>
                  <p className="mt-1 text-[11px]">{alert.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-4">
            <h3 className="text-sm font-semibold text-gray-800">إعدادات الإعلانات الموحدة</h3>
            <div className="mt-3 space-y-2 text-xs text-gray-600">
              <p>• إنشاء إعلان واحد واختيار المنصات المستهدفة.</p>
              <p>• تخصيص بسيط لكل منصة دون الخروج من النظام.</p>
              <p>• مزامنة فورية للحملات والحالات.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-sm font-semibold text-gray-800">إطلاق إعلان موحّد</h2>
            <p className="mt-1 text-xs text-gray-500">حدد المنصات وأنشئ إعلاناً موحداً مع تخصيص لكل قناة.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {["template", "ads"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`rounded-full px-4 py-1 text-xs ${
                  activeTab === tab ? "bg-brand-500 text-white" : "border border-gray-200 text-gray-600"
                }`}
              >
                {tab === "template" ? "القالب الموحد" : "البيانات المتقدمة"}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-3">
          <div className="rounded-xl border border-gray-100 bg-gray-50 p-4 lg:col-span-2">
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="text-xs text-gray-500">عنوان الحملة</label>
                <input className="mt-1 h-10 w-full rounded-lg border border-gray-200 px-3 text-sm" placeholder="اسم الإعلان" />
              </div>
              <div>
                <label className="text-xs text-gray-500">الميزانية اليومية</label>
                <input className="mt-1 h-10 w-full rounded-lg border border-gray-200 px-3 text-sm" placeholder="مثال: 1,000 ر.س" />
              </div>
              <div>
                <label className="text-xs text-gray-500">الفترة الزمنية</label>
                <input className="mt-1 h-10 w-full rounded-lg border border-gray-200 px-3 text-sm" placeholder="10 أيام" />
              </div>
              <div>
                <label className="text-xs text-gray-500">الجمهور المستهدف</label>
                <input className="mt-1 h-10 w-full rounded-lg border border-gray-200 px-3 text-sm" placeholder="السعودية • 18-40" />
              </div>
            </div>
            <div className="mt-3">
              <label className="text-xs text-gray-500">نص الإعلان</label>
              <textarea className="mt-1 h-24 w-full rounded-lg border border-gray-200 px-3 py-2 text-sm" placeholder="اكتب رسالة الإعلان هنا..."></textarea>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              <button className="rounded-lg border border-gray-200 px-3 py-2 text-xs text-gray-700">رفع صورة</button>
              <button className="rounded-lg border border-gray-200 px-3 py-2 text-xs text-gray-700">رفع فيديو</button>
              <button className="rounded-lg bg-brand-500 px-3 py-2 text-xs text-white">معاينة الإعلان</button>
            </div>
          </div>

          <div className="rounded-xl border border-gray-100 bg-gray-50 p-4">
            <h3 className="text-sm font-semibold text-gray-800">اختيار المنصات</h3>
            <div className="mt-3 space-y-2">
              {platforms.map((platform) => (
                <label key={platform.id} className="flex items-center gap-2 text-sm text-gray-600">
                  <input
                    type="checkbox"
                    checked={selectedPlatforms.includes(platform.id)}
                    onChange={() => {
                      setSelectedPlatforms((prev) =>
                        prev.includes(platform.id)
                          ? prev.filter((id) => id !== platform.id)
                          : [...prev, platform.id]
                      );
                    }}
                  />
                  {platform.name}
                </label>
              ))}
            </div>
            <button className="mt-4 w-full rounded-lg bg-brand-500 px-4 py-2 text-sm text-white">
              إطلاق الحملة
            </button>
            <p className="mt-2 text-xs text-gray-500">سيتم تطبيق نفس القالب مع إمكانية تخصيص لكل منصة.</p>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold text-gray-800">الحملات الحالية</h2>
          <button className="text-xs text-brand-500">تحديث النتائج</button>
        </div>
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {campaignRows.map((campaign) => (
            <div key={campaign.name} className="rounded-xl border border-gray-100 p-3">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-gray-800">{campaign.name}</p>
                <span className={`text-xs font-semibold ${statusToneMap[campaign.status]}`}>{campaign.status}</span>
              </div>
              <p className="mt-2 text-xs text-gray-500">المنصات: {campaign.platforms}</p>
              <div className="mt-2 flex items-center justify-between text-xs text-gray-500">
                <span>الإنفاق: {campaign.spend}</span>
                <span>الوصول: {campaign.reach}</span>
              </div>
              <div className="mt-2 text-[11px] text-gray-400">آخر تحديث: {campaign.updatedAt}</div>
              <div className="mt-3 flex flex-wrap gap-2 text-xs">
                <button
                  className="rounded-lg border border-gray-200 px-3 py-1 text-gray-700"
                  onClick={() => updateCampaignStatus(campaign.name, "نشطة")}
                >
                  تشغيل
                </button>
                <button
                  className="rounded-lg border border-gray-200 px-3 py-1 text-gray-700"
                  onClick={() => updateCampaignStatus(campaign.name, "قيد المراجعة")}
                >
                  إرسال للمراجعة
                </button>
                <button
                  className="rounded-lg border border-gray-200 px-3 py-1 text-gray-700"
                  onClick={() => updateCampaignStatus(campaign.name, "متوقفة")}
                >
                  إيقاف
                </button>
                <button className="rounded-lg bg-brand-500 px-3 py-1 text-white">متابعة الأداء</button>
              </div>
              <div className="mt-3">
                <div className="flex items-center justify-between text-[11px] text-gray-500">
                  <span>قيد المراجعة</span>
                  <span>نشطة</span>
                  <span>متوقفة</span>
                </div>
                <div className="mt-1 h-2 rounded-full bg-gray-100">
                  <div
                    className={`h-2 rounded-full bg-brand-500 ${
                      statusStepMap[campaign.status] === 1
                        ? "w-1/3"
                        : statusStepMap[campaign.status] === 2
                        ? "w-2/3"
                        : "w-full"
                    }`}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {isAdModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4 py-6">
          <div className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl bg-white p-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold text-gray-800">إنشاء إعلان - {platformName}</h2>
                <p className="mt-1 text-xs text-gray-500">
                  نفس حقول المنصة الأصلية مع توحيد البيانات داخل النظام.
                </p>
              </div>
              <button
                className="rounded-lg border border-gray-200 px-3 py-1 text-sm text-gray-600"
                onClick={() => setIsAdModalOpen(false)}
              >
                إغلاق
              </button>
            </div>

            <div className="mt-6 grid gap-4 lg:grid-cols-3">
              <div className="rounded-xl border border-gray-100 bg-gray-50 p-4 lg:col-span-2">
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="text-xs text-gray-500">اسم الإعلان</label>
                    <input className="mt-1 h-10 w-full rounded-lg border border-gray-200 px-3 text-sm" placeholder="حملة رمضان 2026" />
                  </div>
                  <div>
                    <label className="text-xs text-gray-500">هدف الحملة</label>
                    <select className="mt-1 h-10 w-full rounded-lg border border-gray-200 px-3 text-sm">
                      <option>زيادة المبيعات</option>
                      <option>زيارات المتجر</option>
                      <option>رسائل مباشرة</option>
                      <option>تحويلات الموقع</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs text-gray-500">الميزانية اليومية</label>
                    <input className="mt-1 h-10 w-full rounded-lg border border-gray-200 px-3 text-sm" placeholder="2,000 ر.س" />
                  </div>
                  <div>
                    <label className="text-xs text-gray-500">مدة الحملة</label>
                    <input className="mt-1 h-10 w-full rounded-lg border border-gray-200 px-3 text-sm" placeholder="14 يوم" />
                  </div>
                  <div>
                    <label className="text-xs text-gray-500">المنطقة المستهدفة</label>
                    <input className="mt-1 h-10 w-full rounded-lg border border-gray-200 px-3 text-sm" placeholder="السعودية • الرياض" />
                  </div>
                  <div>
                    <label className="text-xs text-gray-500">الفئة العمرية</label>
                    <input className="mt-1 h-10 w-full rounded-lg border border-gray-200 px-3 text-sm" placeholder="18 - 40" />
                  </div>
                </div>

                <div className="mt-3">
                  <label className="text-xs text-gray-500">نص الإعلان</label>
                  <textarea className="mt-1 h-24 w-full rounded-lg border border-gray-200 px-3 py-2 text-sm" placeholder="اكتب نص الإعلان..."></textarea>
                </div>

                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="text-xs text-gray-500">رابط الوجهة</label>
                    <input className="mt-1 h-10 w-full rounded-lg border border-gray-200 px-3 text-sm" placeholder="https://example.com" />
                  </div>
                  <div>
                    <label className="text-xs text-gray-500">Call To Action</label>
                    <select className="mt-1 h-10 w-full rounded-lg border border-gray-200 px-3 text-sm">
                      <option>تسوق الآن</option>
                      <option>أرسل رسالة</option>
                      <option>اطلب الآن</option>
                      <option>تحميل التطبيق</option>
                    </select>
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap gap-2">
                  <button className="rounded-lg border border-gray-200 px-3 py-2 text-xs text-gray-700">رفع صورة</button>
                  <button className="rounded-lg border border-gray-200 px-3 py-2 text-xs text-gray-700">رفع فيديو</button>
                  <button className="rounded-lg bg-brand-500 px-3 py-2 text-xs text-white">معاينة الإعلان</button>
                </div>
              </div>

              <div className="space-y-3">
                <div className="rounded-xl border border-gray-100 bg-gray-50 p-4">
                  <h3 className="text-sm font-semibold text-gray-800">اختيار المنصات</h3>
                  <div className="mt-3 space-y-2">
                    {platforms.map((platform) => (
                      <label key={platform.id} className="flex items-center gap-2 text-sm text-gray-600">
                        <input
                          type="checkbox"
                          checked={selectedPlatforms.includes(platform.id)}
                          onChange={() => {
                            setSelectedPlatforms((prev) =>
                              prev.includes(platform.id)
                                ? prev.filter((id) => id !== platform.id)
                                : [...prev, platform.id]
                            );
                          }}
                        />
                        {platform.name}
                      </label>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl border border-gray-100 bg-gray-50 p-4">
                  <h3 className="text-sm font-semibold text-gray-800">حقول المنصة المختارة</h3>
                  <p className="mt-1 text-xs text-gray-500">{platformFieldPack.title}</p>
                  <div className="mt-3 space-y-2">
                    {platformFieldPack.fields.map((field) => (
                      <div key={field.label}>
                        <label className="text-[11px] text-gray-500">{field.label}</label>
                        <input className="mt-1 h-9 w-full rounded-lg border border-gray-200 px-3 text-xs" placeholder={field.placeholder} />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl border border-gray-100 bg-gray-50 p-4">
                  <h3 className="text-sm font-semibold text-gray-800">حالة المراجعة</h3>
                  <p className="mt-2 text-xs text-gray-500">سيتم إرسال الإعلان للمراجعة فور الإطلاق.</p>
                  <button className="mt-3 w-full rounded-lg bg-brand-500 px-4 py-2 text-sm text-white">
                    إطلاق الإعلان
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
