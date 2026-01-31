import React from "react";
import Badge from "../ui/badge/Badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "../ui/table";
import { Campaign } from "@/types/crm";

interface CampaignsTableProps {
  campaigns: Campaign[];
}

const statusMap: Record<
  string,
  { label: string; color: "info" | "warning" | "success" | "dark" }
> = {
  draft: { label: "مسودة", color: "dark" },
  running: { label: "جارية", color: "success" },
  paused: { label: "متوقفة", color: "warning" },
  completed: { label: "مكتملة", color: "info" },
};

export default function CampaignsTable({ campaigns }: CampaignsTableProps) {
  return (
    <div className="max-w-full overflow-x-auto">
      <Table>
        <TableHeader className="border-gray-100 dark:border-gray-800 border-b">
          <TableRow>
            <TableCell
              isHeader
              className="py-3 font-medium text-gray-500 text-start text-theme-xs"
            >
              الحملة
            </TableCell>
            <TableCell
              isHeader
              className="py-3 font-medium text-gray-500 text-start text-theme-xs"
            >
              القناة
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
              الأداء
            </TableCell>
          </TableRow>
        </TableHeader>

        <TableBody className="divide-y divide-gray-100 dark:divide-gray-800">
          {campaigns.map((campaign) => {
            const status = statusMap[campaign.status];
            return (
              <TableRow key={campaign.id}>
                <TableCell className="py-4 text-sm font-medium text-gray-800">
                  {campaign.name}
                </TableCell>
                <TableCell className="py-4 text-sm text-gray-600">
                  {campaign.channel}
                </TableCell>
                <TableCell className="py-4">
                  <Badge size="sm" color={status?.color || "light"}>
                    {status?.label || campaign.status}
                  </Badge>
                </TableCell>
                <TableCell className="py-4 text-xs text-gray-500">
                  {campaign.stats.sent} إرسال · {campaign.stats.delivered} تم
                  التسليم · {campaign.stats.replied} رد
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}
