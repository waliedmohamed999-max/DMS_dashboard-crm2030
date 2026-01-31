"use client";
import React, { useMemo, useRef, useState } from "react";
import { Conversation, Message, MessageType } from "@/types/crm";

interface MessageThreadProps {
  conversation?: Conversation | null;
  messages: Message[];
  onSend: (payload: { text?: string; type?: MessageType; mediaUrl?: string | null }) => void;
  onOpenTemplate: () => void;
}

export default function MessageThread({
  conversation,
  messages,
  onSend,
  onOpenTemplate,
}: MessageThreadProps) {
  const [draft, setDraft] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const canSend = draft.trim().length > 0 || !!selectedFile;
  const lastMessage = messages[messages.length - 1];
  const lastAgentMessage = [...messages].reverse().find((message) => message.sender === "agent");

  const headerStatus = useMemo(() => {
    if (!conversation) return "";
    if (conversation.status === "open") return "مفتوحة";
    if (conversation.status === "pending") return "معلقة";
    return "مغلقة";
  }, [conversation]);

  const priorityLabel = useMemo(() => {
    if (!conversation) return "--";
    if (conversation.status === "pending") return "مرتفعة";
    if (conversation.status === "open") return "متوسطة";
    return "منخفضة";
  }, [conversation]);

  const slaLabel = useMemo(() => {
    if (!conversation) return "--";
    if (conversation.status === "pending") return "بحاجة متابعة";
    if (conversation.status === "open") return "ضمن SLA";
    return "مغلق";
  }, [conversation]);

  const uploadFile = async (file: File) => {
    const formData = new FormData();
    formData.append("file", file);
    const response = await fetch("/api/uploads", { method: "POST", body: formData });
    if (!response.ok) {
      throw new Error("فشل رفع الملف");
    }
    return (await response.json()) as { url: string };
  };

  const inferType = (file: File): MessageType => {
    if (file.type.startsWith("image/")) return "image";
    if (file.type.startsWith("video/")) return "video";
    if (file.type.startsWith("audio/")) return "audio";
    return "document";
  };

  return (
    <div className="flex h-full flex-col rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
      <div className="border-b border-gray-100 px-4 py-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold text-gray-800 dark:text-white/90">
              {conversation?.customerName || "اختر محادثة"}
            </h2>
            {conversation && (
              <p className="mt-1 text-xs text-gray-500">الحالة: {headerStatus}</p>
            )}
          </div>
          <button
            onClick={onOpenTemplate}
            className="inline-flex items-center gap-2 rounded-lg border border-brand-500 bg-brand-500 px-4 py-2 text-sm font-medium text-white shadow-theme-xs hover:bg-brand-600"
          >
            إرسال قالب
          </button>
        </div>
        {conversation && (
          <div className="mt-3 grid grid-cols-2 gap-2 rounded-xl bg-gray-50 px-3 py-2 text-xs text-gray-600 sm:grid-cols-4">
            <div className="space-y-1">
              <span className="block text-[11px] text-gray-400">القناة</span>
              <span className="font-semibold text-gray-700">{conversation.channel}</span>
            </div>
            <div className="space-y-1">
              <span className="block text-[11px] text-gray-400">آخر تحديث</span>
              <span className="font-semibold text-gray-700">{conversation.updatedAt}</span>
            </div>
            <div className="space-y-1">
              <span className="block text-[11px] text-gray-400">آخر رد من الفريق</span>
              <span className="font-semibold text-gray-700">
                {lastAgentMessage?.timestamp || "غير متوفر"}
              </span>
            </div>
            <div className="space-y-1">
              <span className="block text-[11px] text-gray-400">SLA</span>
              <span className="font-semibold text-gray-700">{slaLabel}</span>
            </div>
            <div className="space-y-1">
              <span className="block text-[11px] text-gray-400">الأولوية</span>
              <span className="font-semibold text-gray-700">{priorityLabel}</span>
            </div>
            <div className="space-y-1">
              <span className="block text-[11px] text-gray-400">آخر رسالة</span>
              <span className="font-semibold text-gray-700">{lastMessage?.timestamp || "--"}</span>
            </div>
            <div className="space-y-1">
              <span className="block text-[11px] text-gray-400">التصنيف</span>
              <span className="font-semibold text-gray-700">خدمة العملاء</span>
            </div>
            <div className="space-y-1">
              <span className="block text-[11px] text-gray-400">المسؤول</span>
              <span className="font-semibold text-gray-700">فريق الدعم</span>
            </div>
          </div>
        )}
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto px-4 py-6">
        {messages.length === 0 && (
          <p className="text-center text-sm text-gray-400">لا توجد رسائل حالياً.</p>
        )}
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.sender === "agent" ? "justify-start" : "justify-end"}`}
          >
            <div
              className={`max-w-[70%] rounded-2xl px-4 py-3 text-sm ${
                message.sender === "agent"
                  ? "bg-gray-100 text-gray-700"
                  : "bg-brand-500 text-white"
              }`}
            >
              {!!message.text && <p>{message.text}</p>}
              {message.mediaUrl && message.type === "image" && (
                <img
                  src={message.mediaUrl}
                  alt="مرفق"
                  className="mt-2 max-h-48 rounded-lg border border-white/10"
                />
              )}
              {message.mediaUrl && message.type === "video" && (
                <video
                  src={message.mediaUrl}
                  controls
                  className="mt-2 max-h-48 rounded-lg border border-white/10"
                />
              )}
              {message.mediaUrl && message.type === "audio" && (
                <audio src={message.mediaUrl} controls className="mt-2 w-full" />
              )}
              {message.mediaUrl && message.type === "document" && (
                <a
                  href={message.mediaUrl}
                  className="mt-2 inline-flex items-center gap-2 text-xs underline"
                  target="_blank"
                  rel="noreferrer"
                >
                  عرض المرفق
                </a>
              )}
              <span className="mt-2 block text-[10px] opacity-70">{message.timestamp}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-gray-100 px-4 py-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <input
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder="اكتب رسالة..."
            className="h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 text-sm text-gray-800 placeholder:text-gray-400 focus:border-brand-300 focus:outline-none focus:ring-3 focus:ring-brand-500/10"
          />
          <input
            ref={fileInputRef}
            type="file"
            className="hidden"
            onChange={(event) => {
              const file = event.target.files?.[0] || null;
              setSelectedFile(file);
            }}
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center justify-center rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-700"
          >
            إرفاق
          </button>
          <button
            onClick={async () => {
              if (!canSend || uploading) return;
              setUploading(true);
              try {
                let mediaUrl: string | null = null;
                let type: MessageType | undefined = "text";
                if (selectedFile) {
                  const upload = await uploadFile(selectedFile);
                  mediaUrl = upload.url;
                  type = inferType(selectedFile);
                }
                onSend({ text: draft.trim(), type, mediaUrl });
                setDraft("");
                setSelectedFile(null);
                if (fileInputRef.current) fileInputRef.current.value = "";
              } finally {
                setUploading(false);
              }
            }}
            className={`inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-medium shadow-theme-xs ${
              canSend && !uploading
                ? "bg-brand-500 text-white hover:bg-brand-600"
                : "cursor-not-allowed bg-gray-200 text-gray-400"
            }`}
            disabled={!canSend || uploading}
          >
            {uploading ? "جارٍ الإرسال..." : "إرسال"}
          </button>
        </div>
        {selectedFile && (
          <div className="mt-2 flex items-center justify-between rounded-lg border border-gray-200 px-3 py-2 text-xs text-gray-600">
            <span>مرفق: {selectedFile.name}</span>
            <button
              type="button"
              className="text-xs text-red-500"
              onClick={() => {
                setSelectedFile(null);
                if (fileInputRef.current) fileInputRef.current.value = "";
              }}
            >
              إزالة
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
