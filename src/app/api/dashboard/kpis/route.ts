import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET() {
  const customersCount = await prisma.customer.count();
  const totals = await prisma.customer.aggregate({
    _sum: { totalOrders: true, totalSpent: true },
  });

  const orders = totals._sum.totalOrders || 0;
  const revenue = totals._sum.totalSpent || 0;

  return NextResponse.json({
    orders,
    customers: customersCount,
    revenue,
    targetPercent: customersCount > 0 ? 75 : 0,
  });
}
