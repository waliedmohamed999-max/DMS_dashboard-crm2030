import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { logAudit } from "@/lib/audit";
import { getAuthPayload } from "@/lib/auth-helpers";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const page = Math.max(Number(searchParams.get("page") || 1), 1);
  const pageSize = Math.min(Number(searchParams.get("pageSize") || 10), 100);
  const q = (searchParams.get("q") || "").trim();
  const country = (searchParams.get("country") || "").trim();
  const minOrders = Number(searchParams.get("minOrders") || "");
  const minSpent = Number(searchParams.get("minSpent") || "");
  const from = searchParams.get("from") || undefined;
  const to = searchParams.get("to") || undefined;

  const where: Record<string, unknown> = {};
  if (q) {
    where["OR"] = [
      { name: { contains: q } },
      { email: { contains: q } },
      { phone: { contains: q } },
    ];
  }
  if (country) {
    where["country"] = { contains: country };
  }
  if (Number.isFinite(minOrders) && minOrders > 0) {
    where["totalOrders"] = { gte: minOrders };
  }
  if (Number.isFinite(minSpent) && minSpent > 0) {
    where["totalSpent"] = { gte: minSpent };
  }
  if (from || to) {
    const createdAt: { gte?: Date; lte?: Date } = {};
    if (from) createdAt.gte = new Date(from);
    if (to) {
      const end = new Date(to);
      end.setHours(23, 59, 59, 999);
      createdAt.lte = end;
    }
    where["createdAt"] = createdAt;
  }

  const [total, customers, summary] = await Promise.all([
    prisma.customer.count({ where }),
    prisma.customer.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
    prisma.customer.aggregate({
      where,
      _sum: { totalOrders: true, totalSpent: true },
      _count: { _all: true },
    }),
  ]);

  return NextResponse.json({
    data: customers.map((customer) => ({
      id: customer.id,
      name: customer.name,
      phone: customer.phone || "",
      email: customer.email || "",
      country: customer.country || "",
      totalOrders: customer.totalOrders,
      totalSpent: customer.totalSpent,
    })),
    summary: {
      total: summary._count._all,
      totalOrders: summary._sum.totalOrders || 0,
      totalSpent: summary._sum.totalSpent || 0,
    },
    meta: { page, pageSize, total, totalPages: Math.ceil(total / pageSize) },
  });
}

export async function POST(request: Request) {
  const payload = getAuthPayload();
  const isDev = process.env.NODE_ENV !== "production";
  if (!payload && !isDev) {
    return NextResponse.json({ error: "غير مصرح." }, { status: 401 });
  }

  const body = await request.json();
  const { name, phone, email, country } = body || {};
  if (!name) {
    return NextResponse.json({ error: "الاسم مطلوب." }, { status: 400 });
  }

  const customer = await prisma.customer.create({
    data: { name, phone, email, country },
  });

  if (payload) {
    await logAudit({
      userId: payload.userId,
      action: "CREATE",
      entity: "Customer",
      entityId: customer.id,
    });
  }

  return NextResponse.json(customer, { status: 201 });
}
