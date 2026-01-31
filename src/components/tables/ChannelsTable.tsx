import React from "react";
import Badge from "../ui/badge/Badge";
import { Table, TableBody, TableCell, TableHeader, TableRow } from "../ui/table";
import { Channel } from "@/types/crm";

interface ChannelsTableProps {
  channels: Channel[];
  canManage?: boolean;
}

const statusLabels: Record<string, { label: string; color: "success" | "error" | "warning" }> = {
  connected: { label: "متصل", color: "success" },
  disconnected: { label: "غير متصل", color: "error" },
  beta: { label: "نسخة تجريبية", color: "warning" },
};

export default function ChannelsTable({ channels, canManage }: ChannelsTableProps) {
  return (
    <div className="max-w-full overflow-x-auto">
      <Table>
        <TableHeader className="border-gray-100 dark:border-gray-800 border-b">
          <TableRow>
            <TableCell isHeader className="py-3 font-medium text-gray-500 text-start text-theme-xs">
              القناة
            </TableCell>
            <TableCell isHeader className="py-3 font-medium text-gray-500 text-start text-theme-xs">
              الحالة
            </TableCell>
            <TableCell isHeader className="py-3 font-medium text-gray-500 text-start text-theme-xs">
              الإجراءات
            </TableCell>
          </TableRow>
        </TableHeader>

        <TableBody className="divide-y divide-gray-100 dark:divide-gray-800">
          {channels.map((channel) => {
            const status = statusLabels[channel.status];
            return (
              <TableRow key={channel.id}>
                <TableCell className="py-4 text-sm text-gray-700">{channel.name}</TableCell>
                <TableCell className="py-4">
                  <Badge size="sm" color={status?.color || "light"}>
                    {status?.label || channel.status}
                  </Badge>
                </TableCell>
                <TableCell className="py-4">
                  <button
                    className={`inline-flex items-center rounded-lg border px-3 py-1.5 text-sm shadow-theme-xs ${
                      canManage
                        ? "border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
                        : "cursor-not-allowed border-gray-200 bg-gray-100 text-gray-400"
                    }`}
                    disabled={!canManage}
                  >
                    إعادة ربط
                  </button>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}
