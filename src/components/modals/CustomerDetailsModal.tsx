"use client";
import React from "react";
import { Modal } from "../ui/modal";
import { Customer } from "@/types/crm";

interface CustomerDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  customer?: Customer | null;
}

export default function CustomerDetailsModal({
  isOpen,
  onClose,
  customer,
}: CustomerDetailsModalProps) {
  if (!customer) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} className="max-w-lg p-6">
      <div className="space-y-5">
        <div>
          <h2 className="text-lg font-semibold text-gray-800">
            تفاصيل العميل
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            معلومات أساسية وإحصائيات العميل.
          </p>
        </div>

        <div className="grid gap-4 rounded-2xl border border-gray-100 bg-gray-50 p-4">
          <div>
            <p className="text-xs text-gray-400">الاسم</p>
            <p className="text-sm font-semibold text-gray-800">
              {customer.name}
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-400">رقم الجوال</p>
            <p className="text-sm text-gray-700">{customer.phone}</p>
          </div>
          <div>
            <p className="text-xs text-gray-400">البريد الإلكتروني</p>
            <p className="text-sm text-gray-700">{customer.email}</p>
          </div>
          <div>
            <p className="text-xs text-gray-400">الدولة</p>
            <p className="text-sm text-gray-700">{customer.country}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-2xl border border-gray-100 p-4 text-center">
            <p className="text-xs text-gray-400">إجمالي الطلبات</p>
            <p className="mt-2 text-lg font-semibold text-gray-800">
              {customer.totalOrders}
            </p>
          </div>
          <div className="rounded-2xl border border-gray-100 p-4 text-center">
            <p className="text-xs text-gray-400">إجمالي الصرف</p>
            <p className="mt-2 text-lg font-semibold text-gray-800">
              {customer.totalSpent} ر.س
            </p>
          </div>
        </div>
      </div>
    </Modal>
  );
}
