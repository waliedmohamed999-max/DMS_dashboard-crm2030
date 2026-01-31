"use client";
import React, { useEffect, useState } from "react";
import { fetchJson } from "@/lib/api";
import { Template } from "@/types/crm";

export default function InteractiveTemplateSendPage() {
  const [templates, setTemplates] = useState<Template[]>([]);

  useEffect(() => {
    fetchJson<{ data?: Template[] } | Template[]>("/api/templates").then((res) =>
      setTemplates(Array.isArray(res) ? res : res.data || [])
    );
  }, []);

  return (
    <section dir="rtl" className="space-y-4">
      <div>
        <h1 className="text-xl font-bold text-gray-800">إرسال نموذج تفاعلي</h1>
        <p className="mt-1 text-sm text-gray-500">اختر النموذج المناسب لإرسال الرسالة.</p>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-6">
        <select className="h-11 w-full rounded-lg border border-gray-300 px-3 text-sm">
          <option>-- اختر نموذج الرسالة --</option>
          {templates.map((tpl) => (
            <option key={tpl.id}>{tpl.name}</option>
          ))}
        </select>
      </div>
    </section>
  );
}
