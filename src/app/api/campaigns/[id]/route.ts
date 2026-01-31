import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { logAudit } from "@/lib/audit";
import { getAuthPayload } from "@/lib/auth-helpers";

export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  const payload = getAuthPayload();
  if (!payload) {
    return NextResponse.json({ error: "غير مصرح." }, { status: 401 });
  }

  const body = await request.json();
  const { name, channelId, status, sent, delivered, replied } = body || {};

  const campaign = await prisma.campaign.update({
    where: { id: params.id },
    data: {
      ...(name !== undefined ? { name } : {}),
      ...(channelId ? { channelId } : {}),
      ...(status ? { status } : {}),
      ...(Number.isFinite(sent) ? { sent: Number(sent) } : {}),
      ...(Number.isFinite(delivered) ? { delivered: Number(delivered) } : {}),
      ...(Number.isFinite(replied) ? { replied: Number(replied) } : {}),
    },
    include: { channel: true },
  });

  await logAudit({
    userId: payload.userId,
    action: "UPDATE",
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
}
