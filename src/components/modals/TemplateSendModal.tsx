"use client";
import React, { useEffect, useMemo, useState } from "react";
import { Modal } from "../ui/modal";
import { Customer, Template, TemplateSendRequest } from "@/types/crm";

interface TemplateSendModalProps {
  isOpen: boolean;
  onClose: () => void;
  templates: Template[];
  customers?: Customer[];
  defaultTemplateId?: string;
  defaultCustomerId?: string;
  onSend: (payload: TemplateSendRequest) => Promise<void> | void;
}

export default function TemplateSendModal({
  isOpen,
  onClose,
  templates,
  customers,
  defaultTemplateId,
  defaultCustomerId,
  onSend,
}: TemplateSendModalProps) {
  const [templateId, setTemplateId] = useState("");
  const [customerId, setCustomerId] = useState("");
  const [variables, setVariables] = useState<string[]>([]);
  const [submitting, setSubmitting] = useState(false);

  const selectedTemplate = useMemo(
    () => templates.find((template) => template.id === templateId),
    [templates, templateId]
  );

  useEffect(() => {
    if (!isOpen) return;
    setTemplateId(defaultTemplateId || templates[0]?.id || "");
    setCustomerId(defaultCustomerId || customers?.[0]?.id || "");
  }, [isOpen, defaultTemplateId, defaultCustomerId, templates, customers]);

  useEffect(() => {
    const count = selectedTemplate?.variablesCount || 0;
    setVariables((prev) => {
      if (prev.length === count) return prev;
      return Array.from({ length: count }, (_, index) => prev[index] || "");
    });
  }, [selectedTemplate]);

  const handleSend = async () => {
    if (!templateId) return;
    const resolvedCustomerId = customerId || defaultCustomerId || "";
    if (customers && !resolvedCustomerId) return;

    const payload: TemplateSendRequest = {
      templateId,
      customerId: resolvedCustomerId,
      variables: variables.reduce<Record<string, string>>(
        (acc, value, index) => {
          acc[`var${index + 1}`] = value;
          return acc;
        },
        {}
      ),
    };

    setSubmitting(true);
    try {
      await onSend(payload);
      onClose();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} className="max-w-xl p-6">
      <div className="space-y-5">
        <div>
          <h2 className="text-lg font-semibold text-gray-800">إرسال قالب</h2>
          <p className="mt-1 text-sm text-gray-500">
            اختر القالب واملأ المتغيرات المطلوبة.
          </p>
        </div>

        {customers && (
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">العميل</label>
            <select
              value={customerId}
              onChange={(event) => setCustomerId(event.target.value)}
              className="h-11 w-full rounded-lg border border-gray-300 bg-transparent px-3 text-sm text-gray-800 focus:border-brand-300 focus:outline-none focus:ring-3 focus:ring-brand-500/10"
            >
              {customers.map((customer) => (
                <option key={customer.id} value={customer.id}>
                  {customer.name}
                </option>
              ))}
            </select>
          </div>
        )}

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">القالب</label>
          <select
            value={templateId}
            onChange={(event) => setTemplateId(event.target.value)}
            className="h-11 w-full rounded-lg border border-gray-300 bg-transparent px-3 text-sm text-gray-800 focus:border-brand-300 focus:outline-none focus:ring-3 focus:ring-brand-500/10"
          >
            {templates.map((template) => (
              <option key={template.id} value={template.id}>
                {template.name}
              </option>
            ))}
          </select>
        </div>

        {variables.length > 0 && (
          <div className="space-y-3">
            {variables.map((value, index) => (
              <div key={`var-${index}`}>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  المتغير {index + 1}
                </label>
                <input
                  value={value}
                  onChange={(event) => {
                    const next = [...variables];
                    next[index] = event.target.value;
                    setVariables(next);
                  }}
                  className="h-11 w-full rounded-lg border border-gray-300 bg-transparent px-3 text-sm text-gray-800 focus:border-brand-300 focus:outline-none focus:ring-3 focus:ring-brand-500/10"
                />
              </div>
            ))}
          </div>
        )}

        <div className="flex justify-end gap-2">
          <button
            onClick={onClose}
            className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
            type="button"
          >
            إلغاء
          </button>
          <button
            onClick={handleSend}
            className="rounded-lg bg-brand-500 px-4 py-2 text-sm font-medium text-white hover:bg-brand-600 disabled:cursor-not-allowed disabled:bg-gray-300"
            type="button"
            disabled={submitting || !templateId}
          >
            {submitting ? "جارٍ الإرسال..." : "إرسال"}
          </button>
        </div>
      </div>
    </Modal>
  );
}
