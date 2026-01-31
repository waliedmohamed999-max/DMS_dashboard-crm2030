import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const page = Math.max(Number(searchParams.get("page") || 1), 1);
  const pageSize = Math.min(Number(searchParams.get("pageSize") || 20), 100);
  const q = (searchParams.get("q") || "").trim();

  const where: Record<string, unknown> = {};
  if (q) {
    where["OR"] = [
      { customer: { name: { contains: q } } },
      { channel: { name: { contains: q } } },
    ];
  }

  const [total, conversations] = await Promise.all([
    prisma.conversation.count({ where }),
    prisma.conversation.findMany({
      where,
      include: {
        channel: true,
        customer: true,
        messages: { orderBy: { timestamp: "desc" }, take: 1 },
      },
      orderBy: { updatedAt: "desc" },
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
  ]);

  return NextResponse.json({
    data: conversations.map((conversation) => ({
      id: conversation.id,
      channel: conversation.channel?.name || "",
      customerName: conversation.customer?.name || "",
      customerId: conversation.customerId,
      lastMessage: conversation.messages[0]?.text || "",
      updatedAt: conversation.updatedAt.toISOString(),
      status: conversation.status,
      unreadCount: 0,
    })),
    meta: { page, pageSize, total, totalPages: Math.ceil(total / pageSize) },
  });
}
