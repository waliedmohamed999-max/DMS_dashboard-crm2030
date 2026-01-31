"use client";
import React, { useEffect, useState } from "react";
import { Modal } from "../ui/modal";

interface CampaignModalProps {
  isOpen: boolean;
  onClose: () => void;
  channels: { id: string; name: string }[];
  onCreate?: (payload: {
    name: string;
    channelId: string;
    message: string;
    status: string;
    sent: number;
    delivered: number;
    replied: number;
  }) => void;
  onUpdate?: (payload: {
    name: string;
    channelId: string;
    message: string;
    status: string;
    sent: number;
    delivered: number;
    replied: number;
  }) => void;
  initialValues?: {
    name?: string;
    channelId?: string;
    message?: string;
    status?: string;
    sent?: number;
    delivered?: number;
    replied?: number;
  };
  title?: string;
  submitLabel?: string;
}

export default function CampaignModal({
  isOpen,
  onClose,
  channels,
  onCreate,
  onUpdate,
  initialValues,
  title,
  submitLabel,
}: CampaignModalProps) {
  const [name, setName] = useState("");
  const [channelId, setChannelId] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("draft");
  const [sent, setSent] = useState("0");
  const [delivered, setDelivered] = useState("0");
  const [replied, setReplied] = useState("0");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isOpen) return;
    setError("");
    setName(initialValues?.name || "");
    setChannelId(initialValues?.channelId || channels[0]?.id || "");
    setMessage(initialValues?.message || "");
    setStatus(initialValues?.status || "draft");
    setSent(String(initialValues?.sent ?? 0));
    setDelivered(String(initialValues?.delivered ?? 0));
    setReplied(String(initialValues?.replied ?? 0));
  }, [isOpen, channels, initialValues]);

  const handleSubmit = () => {
    if (!name.trim()) {
      setError("اسم الحملة مطلوب.");
      return;
    }
    if (!channelId) {
      setError("يرجى اختيار القناة.");
      return;
    }

    const payload = {
      name: name.trim(),
      channelId,
      message,
      status,
      sent: Math.max(Number(sent) || 0, 0),
      delivered: Math.max(Number(delivered) || 0, 0),
      replied: Math.max(Number(replied) || 0, 0),
    };

    if (onUpdate) {
      onUpdate(payload);
    } else if (onCreate) {
      onCreate(payload);
    }
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} className="max-w-xl p-6">
      <div className="space-y-5">
        <div>
          <h2 className="text-lg font-semibold text-gray-800">
            {title || "إنشاء حملة"}
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            أدخل بيانات الحملة وحدد القناة وحالة الحملة.
          </p>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            اسم الحملة
          </label>
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            className="h-11 w-full rounded-lg border border-gray-300 bg-transparent px-3 text-sm text-gray-800 focus:border-brand-300 focus:outline-none focus:ring-3 focus:ring-brand-500/10"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            القناة
          </label>
          <select
            value={channelId}
            onChange={(event) => setChannelId(event.target.value)}
            className="h-11 w-full rounded-lg border border-gray-300 bg-transparent px-3 text-sm text-gray-800 focus:border-brand-300 focus:outline-none focus:ring-3 focus:ring-brand-500/10"
          >
            <option value="" disabled>
              اختر القناة
            </option>
            {channels.map((channel) => (
              <option key={channel.id} value={channel.id}>
                {channel.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            نص الرسالة
          </label>
          <textarea
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            rows={4}
            className="w-full rounded-lg border border-gray-300 bg-transparent px-3 py-2 text-sm text-gray-800 focus:border-brand-300 focus:outline-none focus:ring-3 focus:ring-brand-500/10"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              حالة الحملة
            </label>
            <select
              value={status}
              onChange={(event) => setStatus(event.target.value)}
              className="h-11 w-full rounded-lg border border-gray-300 bg-transparent px-3 text-sm text-gray-800 focus:border-brand-300 focus:outline-none focus:ring-3 focus:ring-brand-500/10"
            >
              <option value="draft">مسودة</option>
              <option value="running">جارية</option>
              <option value="paused">متوقفة</option>
              <option value="completed">منتهية</option>
            </select>
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              الرسائل المرسلة
            </label>
            <input
              type="number"
              min="0"
              value={sent}
              onChange={(event) => setSent(event.target.value)}
              className="h-11 w-full rounded-lg border border-gray-300 bg-transparent px-3 text-sm text-gray-800 focus:border-brand-300 focus:outline-none focus:ring-3 focus:ring-brand-500/10"
            />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              تم التسليم
            </label>
            <input
              type="number"
              min="0"
              value={delivered}
              onChange={(event) => setDelivered(event.target.value)}
              className="h-11 w-full rounded-lg border border-gray-300 bg-transparent px-3 text-sm text-gray-800 focus:border-brand-300 focus:outline-none focus:ring-3 focus:ring-brand-500/10"
            />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              الردود
            </label>
            <input
              type="number"
              min="0"
              value={replied}
              onChange={(event) => setReplied(event.target.value)}
              className="h-11 w-full rounded-lg border border-gray-300 bg-transparent px-3 text-sm text-gray-800 focus:border-brand-300 focus:outline-none focus:ring-3 focus:ring-brand-500/10"
            />
          </div>
        </div>

        {error && <p className="text-sm text-error-500">{error}</p>}

        <div className="flex justify-end gap-2">
          <button
            onClick={onClose}
            className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
            type="button"
          >
            إلغاء
          </button>
          <button
            onClick={handleSubmit}
            className="rounded-lg bg-brand-500 px-4 py-2 text-sm font-medium text-white hover:bg-brand-600"
            type="button"
          >
            {submitLabel || "حفظ"}
          </button>
        </div>
      </div>
    </Modal>
  );
}
