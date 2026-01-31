import React from "react";
import { Table, TableBody, TableCell, TableHeader, TableRow } from "../ui/table";
import { Customer } from "@/types/crm";

interface CustomersTableProps {
  customers: Customer[];
  onSelect?: (customer: Customer) => void;
}

export default function CustomersTable({ customers, onSelect }: CustomersTableProps) {
  return (
    <div className="max-w-full overflow-x-auto">
      <Table>
        <TableHeader className="border-gray-100 dark:border-gray-800 border-b">
          <TableRow>
            <TableCell isHeader className="py-3 font-medium text-gray-500 text-start text-theme-xs">
              العميل
            </TableCell>
            <TableCell isHeader className="py-3 font-medium text-gray-500 text-start text-theme-xs">
              الجوال
            </TableCell>
            <TableCell isHeader className="py-3 font-medium text-gray-500 text-start text-theme-xs">
              البريد الإلكتروني
            </TableCell>
            <TableCell isHeader className="py-3 font-medium text-gray-500 text-start text-theme-xs">
              الطلبات
            </TableCell>
            <TableCell isHeader className="py-3 font-medium text-gray-500 text-start text-theme-xs">
              إجمالي الصرف
            </TableCell>
          </TableRow>
        </TableHeader>

        <TableBody className="divide-y divide-gray-100 dark:divide-gray-800">
          {customers.map((customer) => (
            <TableRow
              key={customer.id}
              className={onSelect ? "cursor-pointer hover:bg-gray-50" : ""}
              onClick={() => onSelect?.(customer)}
            >
              <TableCell className="py-4 text-sm font-medium text-gray-800">{customer.name}</TableCell>
              <TableCell className="py-4 text-sm text-gray-600">{customer.phone}</TableCell>
              <TableCell className="py-4 text-sm text-gray-600">{customer.email}</TableCell>
              <TableCell className="py-4 text-sm text-gray-600">{customer.totalOrders}</TableCell>
              <TableCell className="py-4 text-sm text-gray-600">{customer.totalSpent} ر.س</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
