import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { logAudit } from "@/lib/audit";
import { getAuthPayload } from "@/lib/auth-helpers";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const page = Math.max(Number(searchParams.get("page") || 1), 1);
  const pageSize = Math.min(Number(searchParams.get("pageSize") || 10), 100);
  const q = (searchParams.get("q") || "").trim();
  const status = searchParams.get("status") || undefined;
  const channelId = searchParams.get("channelId") || undefined;
  const from = searchParams.get("from") || undefined;
  const to = searchParams.get("to") || undefined;

  const where: Record<string, unknown> = {};
  if (q) {
    where["name"] = { contains: q };
  }
  if (status) {
    where["status"] = status;
  }
  if (channelId) {
    where["channelId"] = channelId;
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

  const [total, campaigns, summary] = await Promise.all([
    prisma.campaign.count({ where }),
    prisma.campaign.findMany({
      where,
      include: { channel: true },
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
    prisma.campaign.aggregate({
      where,
      _sum: { sent: true, delivered: true, replied: true },
      _count: { _all: true },
    }),
  ]);

  return NextResponse.json({
    data: campaigns.map((campaign) => ({
      id: campaign.id,
      name: campaign.name,
      channel: campaign.channel?.name || "",
      channelId: campaign.channelId,
      status: campaign.status,
      createdAt: campaign.createdAt,
      stats: {
        sent: campaign.sent,
        delivered: campaign.delivered,
        replied: campaign.replied,
      },
    })),
    summary: {
      total: summary._count._all,
      sent: summary._sum.sent || 0,
      delivered: summary._sum.delivered || 0,
      replied: summary._sum.replied || 0,
    },
    meta: { page, pageSize, total, totalPages: Math.ceil(total / pageSize) },
  });
}

export async function POST(request: Request) {
  const payload = getAuthPayload();
  if (!payload) {
    return NextResponse.json({ error: "غير مصرح." }, { status: 401 });
  }

  let body: any = null;
  try {
    body = await request.json();
  } catch {
    body = null;
  }
  const { name, channelId, status, sent, delivered, replied } = body || {};

  if (!name || !channelId) {
    return NextResponse.json(
      { error: "البيانات المطلوبة غير مكتملة." },
      { status: 400 },
    );
  }

  try {
    const channel = await prisma.channel.findUnique({
      where: { id: channelId },
      select: { id: true },
    });
    if (!channel) {
      return NextResponse.json(
        { error: "القناة غير موجودة." },
        { status: 400 },
      );
    }

    const campaign = await prisma.campaign.create({
      data: {
        name,
        channelId,
        status: status || "draft",
        sent: Number.isFinite(sent) ? Number(sent) : 0,
        delivered: Number.isFinite(delivered) ? Number(delivered) : 0,
        replied: Number.isFinite(replied) ? Number(replied) : 0,
      },
      include: { channel: true },
    });

    await logAudit({
      userId: payload.userId,
      action: "CREATE",
      entity: "Campaign",
      entityId: campaign.id,
    });

    return NextResponse.json({
      id: campaign.id,
      name: campaign.name,
      channel: campaign.channel?.name || "",
      channelId: campaign.channelId,
      status: campaign.status,
      createdAt: campaign.createdAt,
      stats: {
        sent: campaign.sent,
        delivered: campaign.delivered,
        replied: campaign.replied,
      },
    });
  } catch (error) {
    console.error("Campaign create error:", error);
    return NextResponse.json(
      { error: "تعذر إنشاء الحملة. تأكد من قاعدة البيانات." },
      { status: 500 },
    );
  }
}
