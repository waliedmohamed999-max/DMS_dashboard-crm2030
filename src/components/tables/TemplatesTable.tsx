import React from "react";
import Badge from "../ui/badge/Badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "../ui/table";
import { Template } from "@/types/crm";

interface TemplatesTableProps {
  templates: Template[];
  onQuickSend: (templateId: string) => void;
}

const statusMap: Record<string, { label: string; color: "success" | "warning" }> =
  {
    approved: { label: "معتمد", color: "success" },
    pending: { label: "قيد المراجعة", color: "warning" },
  };

export default function TemplatesTable({
  templates,
  onQuickSend,
}: TemplatesTableProps) {
  return (
    <div className="max-w-full overflow-x-auto">
      <Table>
        <TableHeader className="border-gray-100 dark:border-gray-800 border-b">
          <TableRow>
            <TableCell
              isHeader
              className="py-3 font-medium text-gray-500 text-start text-theme-xs"
            >
              القالب
            </TableCell>
            <TableCell
              isHeader
              className="py-3 font-medium text-gray-500 text-start text-theme-xs"
            >
              اللغة
            </TableCell>
            <TableCell
              isHeader
              className="py-3 font-medium text-gray-500 text-start text-theme-xs"
            >
              الحالة
            </TableCell>
            <TableCell
              isHeader
              className="py-3 font-medium text-gray-500 text-start text-theme-xs"
            >
              المتغيرات
            </TableCell>
            <TableCell
              isHeader
              className="py-3 font-medium text-gray-500 text-start text-theme-xs"
            >
              الإجراء
            </TableCell>
          </TableRow>
        </TableHeader>

        <TableBody className="divide-y divide-gray-100 dark:divide-gray-800">
          {templates.map((template) => {
            const status = statusMap[template.status];
            return (
              <TableRow key={template.id}>
                <TableCell className="py-4 text-sm font-medium text-gray-800">
                  {template.name}
                </TableCell>
                <TableCell className="py-4 text-sm text-gray-600">
                  {template.language.toUpperCase()}
                </TableCell>
                <TableCell className="py-4">
                  <Badge size="sm" color={status?.color || "light"}>
                    {status?.label || template.status}
                  </Badge>
                </TableCell>
                <TableCell className="py-4 text-sm text-gray-600">
                  {template.variablesCount}
                </TableCell>
                <TableCell className="py-4">
                  <button
                    onClick={() => onQuickSend(template.id)}
                    className="inline-flex items-center rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-sm text-gray-700 shadow-theme-xs hover:bg-gray-50"
                  >
                    إرسال سريع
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
