import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getAuthPayload } from "@/lib/auth-helpers";
import { logAudit } from "@/lib/audit";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const page = Math.max(Number(searchParams.get("page") || 1), 1);
  const pageSize = Math.min(Number(searchParams.get("pageSize") || 10), 100);
  const q = (searchParams.get("q") || "").trim();

  const where: Record<string, unknown> = {};
  if (q) {
    where["name"] = { contains: q };
  }

  const [total, channels] = await Promise.all([
    prisma.channel.count({ where }),
    prisma.channel.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
  ]);

  return NextResponse.json({
    data: channels.map((channel) => ({
      id: channel.id,
      name: channel.name,
      status: channel.status,
    })),
    meta: { page, pageSize, total, totalPages: Math.ceil(total / pageSize) },
  });
}

export async function POST(request: Request) {
  const payload = getAuthPayload();
  if (!payload) {
    return NextResponse.json({ error: "غير مصرح." }, { status: 401 });
  }

  const body = await request.json();
  const { name, status, provider } = body || {};
  if (!name) {
    return NextResponse.json({ error: "الاسم مطلوب." }, { status: 400 });
  }

  const channel = await prisma.channel.create({
    data: { name, status: status || "connected", provider },
  });

  await logAudit({
    userId: payload.userId,
    action: "CREATE",
    entity: "Channel",
    entityId: channel.id,
  });

  return NextResponse.json(channel, { status: 201 });
}
