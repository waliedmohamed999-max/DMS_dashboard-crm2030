import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const conversationId = searchParams.get("conversationId");
  const page = Math.max(Number(searchParams.get("page") || 1), 1);
  const pageSize = Math.min(Number(searchParams.get("pageSize") || 50), 200);

  if (!conversationId) {
    return NextResponse.json({ data: [], meta: { page, pageSize, total: 0, totalPages: 1 } });
  }

  const [total, messages] = await Promise.all([
    prisma.message.count({ where: { conversationId } }),
    prisma.message.findMany({
      where: { conversationId },
      orderBy: { timestamp: "asc" },
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
  ]);

  return NextResponse.json({
    data: messages.map((message) => ({
      id: message.id,
      sender: message.sender,
      text: message.text,
      type: message.type,
      mediaUrl: message.mediaUrl,
      timestamp: message.timestamp.toISOString(),
    })),
    meta: { page, pageSize, total, totalPages: Math.ceil(total / pageSize) },
  });
}

export async function POST(request: Request) {
  const body = await request.json();
  const { conversationId, text, sender, type, mediaUrl } = body || {};

  if (!conversationId || (!text && !mediaUrl)) {
    return NextResponse.json(
      { error: "البيانات المطلوبة غير مكتملة." },
      { status: 400 },
    );
  }

  const message = await prisma.message.create({
    data: {
      conversationId,
      sender: sender || "agent",
      text: text || "",
      type: type || "text",
      mediaUrl: mediaUrl || null,
    },
  });

  await prisma.conversation.update({
    where: { id: conversationId },
    data: { updatedAt: new Date() },
  });

  return NextResponse.json({
    id: message.id,
    sender: message.sender,
    text: message.text,
    type: message.type,
    mediaUrl: message.mediaUrl,
    timestamp: message.timestamp.toISOString(),
  });
}
