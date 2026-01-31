"use client";
import React, { useEffect, useMemo, useState } from "react";
import ConversationsList from "@/components/inbox/ConversationsList";
import MessageThread from "@/components/inbox/MessageThread";
import TemplateSendModal from "@/components/modals/TemplateSendModal";
import { fetchJson } from "@/lib/api";
import { Conversation, Customer, Message, Template, Channel } from "@/types/crm";
import { usePermissions } from "@/hooks/usePermissions";

type Paged<T> = {
  data: T[];
  meta: { page: number; pageSize: number; total: number; totalPages: number };
};

export default function InboxPage() {
  const { can } = usePermissions();
  const [conversations, setConversations] = useState<Paged<Conversation> | null>(null);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [templates, setTemplates] = useState<Template[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [isTemplateOpen, setIsTemplateOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [isUsingMock, setIsUsingMock] = useState(false);
  const [statusFilter, setStatusFilter] = useState<Conversation["status"] | "all">("all");
  const [channels, setChannels] = useState<Channel[]>([]);

  const mockConversations: Conversation[] = [
    {
      id: "wa-1001",
      channel: "WhatsApp",
      customerName: "أحمد الناصر",
      customerId: "cust-1",
      lastMessage: "السلام عليكم، هل الشحن مجاني؟",
      updatedAt: "قبل 4 دقائق",
      status: "open",
      unreadCount: 2,
    },
    {
      id: "wa-1002",
      channel: "WhatsApp",
      customerName: "نورة العتيبي",
      customerId: "cust-2",
      lastMessage: "تم الدفع لكن الحالة لم تتغير.",
      updatedAt: "قبل 12 دقيقة",
      status: "pending",
      unreadCount: 0,
    },
    {
      id: "wa-1003",
      channel: "WhatsApp",
      customerName: "Abubakr Dani",
      customerId: "cust-3",
      lastMessage: "أحتاج فاتورة ضريبية.",
      updatedAt: "قبل ساعة",
      status: "open",
      unreadCount: 1,
    },
    {
      id: "wa-1004",
      channel: "WhatsApp",
      customerName: "فواز كعبي",
      customerId: "cust-4",
      lastMessage: "هل يمكن تغيير العنوان؟",
      updatedAt: "أمس",
      status: "closed",
      unreadCount: 0,
    },
  ];

  const mockMessages: Record<string, Message[]> = {
    "wa-1001": [
      { id: "m-1", sender: "customer", text: "السلام عليكم، هل الشحن مجاني؟", timestamp: "10:12" },
      { id: "m-2", sender: "agent", text: "وعليكم السلام، الشحن مجاني للطلبات فوق 200 ر.س.", timestamp: "10:13" },
      { id: "m-3", sender: "customer", text: "تمام، شكراً لك.", timestamp: "10:14" },
    ],
    "wa-1002": [
      { id: "m-4", sender: "customer", text: "تم الدفع لكن الحالة لم تتغير.", timestamp: "09:52" },
      { id: "m-5", sender: "agent", text: "جاري المراجعة، هل لديك رقم الطلب؟", timestamp: "09:53" },
    ],
    "wa-1003": [
      { id: "m-6", sender: "customer", text: "أحتاج فاتورة ضريبية.", timestamp: "08:30" },
      { id: "m-7", sender: "agent", text: "تم، سيتم إرسالها عبر البريد خلال دقائق.", timestamp: "08:31" },
    ],
    "wa-1004": [
      { id: "m-8", sender: "customer", text: "هل يمكن تغيير العنوان؟", timestamp: "أمس 19:10" },
      { id: "m-9", sender: "agent", text: "نعم، شاركنا العنوان الجديد وسنحدثه فوراً.", timestamp: "أمس 19:12" },
    ],
  };

  const qs = useMemo(() => {
    const params = new URLSearchParams();
    params.set("page", String(page));
    params.set("pageSize", "20");
    if (query) params.set("q", query);
    if (statusFilter !== "all") params.set("status", statusFilter);
    return params.toString();
  }, [page, query, statusFilter]);

  useEffect(() => {
    fetchJson<Paged<Conversation>>(`/api/inbox/conversations?${qs}`)
      .then((res) => {
        if (!res.data?.length) {
          setIsUsingMock(true);
          setConversations({
            data: mockConversations,
            meta: { page: 1, pageSize: mockConversations.length, total: mockConversations.length, totalPages: 1 },
          });
          setActiveId(mockConversations[0]?.id || null);
          return;
        }
        setIsUsingMock(false);
        setConversations(res);
        setActiveId(res.data[0]?.id || null);
      })
      .catch(() => {
        setIsUsingMock(true);
        setConversations({
          data: mockConversations,
          meta: { page: 1, pageSize: mockConversations.length, total: mockConversations.length, totalPages: 1 },
        });
        setActiveId(mockConversations[0]?.id || null);
      });
    fetchJson<{ data?: Template[] } | Template[]>("/api/templates").then((res) =>
      setTemplates(Array.isArray(res) ? res : res.data || [])
    );
    fetchJson<{ data?: Customer[] } | Customer[]>("/api/customers").then((res) =>
      setCustomers(Array.isArray(res) ? res : res.data || [])
    );
    fetchJson<Channel[]>("/api/channels")
      .then(setChannels)
      .catch(() => setChannels([]));
  }, [qs]);

  useEffect(() => {
    if (!activeId) return;
    if (isUsingMock) {
      setMessages(mockMessages[activeId] || []);
      return;
    }
    fetchJson<{ data?: Message[] } | Message[]>(`/api/inbox/messages?conversationId=${activeId}`).then((res) =>
      setMessages(Array.isArray(res) ? res : res.data || [])
    );
  }, [activeId, isUsingMock]);

  const activeConversation = useMemo(
    () => conversations?.data.find((conv) => conv.id === activeId) || null,
    [conversations, activeId]
  );

  const connectionStatus = useMemo(() => {
    const list = Array.isArray(channels) ? channels : [];
    const wa = list.find((channel) => channel.name.includes("واتساب") || channel.name.includes("WhatsApp"));
    if (!wa) return "غير متصل";
    if (wa.status === "connected") return "متصل";
    if (wa.status === "beta") return "قيد التفعيل";
    return "غير متصل";
  }, [channels]);

  const connectionTone =
    connectionStatus === "متصل"
      ? "bg-emerald-50 text-emerald-700"
      : connectionStatus === "قيد التفعيل"
      ? "bg-amber-50 text-amber-700"
      : "bg-rose-50 text-rose-700";

  const filteredConversations = useMemo(() => {
    const base = conversations?.data || [];
    if (statusFilter === "all") return base;
    return base.filter((conv) => conv.status === statusFilter);
  }, [conversations, statusFilter]);

  return (
    <section dir="rtl" className="space-y-4">
      <div>
        <h1 className="text-xl font-bold text-gray-800">محادثات مباشرة</h1>
        <p className="mt-1 text-sm text-gray-500">إدارة محادثات واتساب المباشرة ومتابعة العملاء لحظياً.</p>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-4">
        <div className="flex flex-wrap items-center gap-2">
          <button className="rounded-full bg-brand-500 px-4 py-2 text-sm text-white">واتساب</button>
          <button
            className={`rounded-full px-4 py-2 text-sm ${
              statusFilter === "all" ? "bg-brand-500 text-white" : "border border-gray-200 text-gray-600"
            }`}
            onClick={() => {
              setStatusFilter("all");
              setPage(1);
            }}
          >
            الكل
          </button>
          <button
            className={`rounded-full px-4 py-2 text-sm ${
              statusFilter === "open" ? "bg-brand-500 text-white" : "border border-gray-200 text-gray-600"
            }`}
            onClick={() => {
              setStatusFilter("open");
              setPage(1);
            }}
          >
            مفتوحة
          </button>
          <button
            className={`rounded-full px-4 py-2 text-sm ${
              statusFilter === "pending" ? "bg-brand-500 text-white" : "border border-gray-200 text-gray-600"
            }`}
            onClick={() => {
              setStatusFilter("pending");
              setPage(1);
            }}
          >
            معلقة
          </button>
          <button
            className={`rounded-full px-4 py-2 text-sm ${
              statusFilter === "closed" ? "bg-brand-500 text-white" : "border border-gray-200 text-gray-600"
            }`}
            onClick={() => {
              setStatusFilter("closed");
              setPage(1);
            }}
          >
            مغلقة
          </button>
          <span className={`rounded-full px-3 py-1 text-xs ${connectionTone}`}>{connectionStatus}</span>
          <div className="ml-auto w-full sm:w-auto">
            <input
              className="h-10 w-full rounded-lg border border-gray-300 bg-transparent px-3 text-sm text-gray-700 sm:w-64"
              placeholder="بحث بالاسم أو رقم الجوال..."
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setPage(1);
              }}
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <ConversationsList
            conversations={filteredConversations}
            activeId={activeId}
            onSelect={setActiveId}
            title="محادثات واتساب"
          />
          {conversations && (
            <div className="mt-3 flex items-center justify-between text-xs text-gray-500">
              <span>
                الصفحة {conversations.meta.page} من {conversations.meta.totalPages}
              </span>
              <div className="flex gap-2">
                <button
                  className="rounded border border-gray-200 px-2 py-1"
                  disabled={conversations.meta.page <= 1}
                  onClick={() => setPage((p) => Math.max(p - 1, 1))}
                >
                  السابق
                </button>
                <button
                  className="rounded border border-gray-200 px-2 py-1"
                  disabled={conversations.meta.page >= conversations.meta.totalPages}
                  onClick={() => setPage((p) => p + 1)}
                >
                  التالي
                </button>
              </div>
            </div>
          )}
        </div>
        <div className="lg:col-span-8">
          <MessageThread
            conversation={activeConversation}
            messages={messages}
            onSend={async (payload) => {
              if (!activeConversation) return;
              if (!can("messages.send")) return;
              const created = await fetchJson<Message>("/api/inbox/messages", {
                method: "POST",
                body: JSON.stringify({
                  conversationId: activeConversation.id,
                  text: payload.text,
                  sender: "agent",
                  type: payload.type,
                  mediaUrl: payload.mediaUrl,
                }),
              });
              setMessages((prev) => [...prev, created]);
            }}
            onOpenTemplate={() => can("messages.send") && setIsTemplateOpen(true)}
          />
        </div>
      </div>

      <TemplateSendModal
        isOpen={isTemplateOpen}
        onClose={() => setIsTemplateOpen(false)}
        templates={templates}
        customers={customers}
        defaultCustomerId={activeConversation?.customerId}
        onSend={(payload) =>
          fetchJson("/api/templates/send", {
            method: "POST",
            body: JSON.stringify(payload),
          })
        }
      />
    </section>
  );
}
