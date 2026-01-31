import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import type { IntegrationProvider, MessageType } from "@prisma/client";

type Params = { params: { provider: string } };

type WebhookPayload = {
  eventType?: string;
  channelName?: string;
  customer?: {
    name?: string;
    phone?: string;
    email?: string;
    country?: string;
  };
  message?: {
    text?: string;
    type?: MessageType | string;
    mediaUrl?: string;
  };
  text?: string;
  mediaUrl?: string;
  type?: MessageType | string;
  customerName?: string;
  customerPhone?: string;
  customerEmail?: string;
};

function normalizeType(type?: string): MessageType {
  switch ((type || "text").toLowerCase()) {
    case "image":
      return "image";
    case "video":
      return "video";
    case "audio":
      return "audio";
    case "document":
      return "document";
    default:
      return "text";
  }
}

export async function POST(request: Request, { params }: Params) {
  const provider = params.provider as IntegrationProvider;
  const payload = (await request.json()) as WebhookPayload;
  const eventType = payload?.eventType || "message";

  const integration = await prisma.integration.findFirst({ where: { provider } });

  const event = await prisma.webhookEvent.create({
    data: {
      provider,
      eventType,
      payload,
      integrationId: integration?.id,
    },
  });

  if (eventType === "message") {
    const channelName = payload.channelName || provider;
    const channel = await prisma.channel.upsert({
      where: { name: channelName },
      update: {},
      create: { name: channelName, provider },
    });

    const customerName =
      payload.customer?.name || payload.customerName || "عميل";
    const customerPhone = payload.customer?.phone || payload.customerPhone || null;
    const customerEmail = payload.customer?.email || payload.customerEmail || null;
    const customerCountry = payload.customer?.country || null;

    let customer = null;
    if (customerEmail) {
      customer = await prisma.customer.findFirst({ where: { email: customerEmail } });
    }
    if (!customer && customerPhone) {
      customer = await prisma.customer.findFirst({ where: { phone: customerPhone } });
    }
    if (!customer) {
      customer = await prisma.customer.create({
        data: {
          name: customerName,
          email: customerEmail || undefined,
          phone: customerPhone || undefined,
          country: customerCountry || undefined,
        },
      });
    }

    const conversation = await prisma.conversation.upsert({
      where: {
        id: `${channel.id}_${customer.id}`,
      },
      update: {},
      create: {
        id: `${channel.id}_${customer.id}`,
        channelId: channel.id,
        customerId: customer.id,
      },
    });

    const text = payload.message?.text || payload.text || "";
    const type = normalizeType(
      String(payload.message?.type || payload.type || "text"),
    );
    const mediaUrl = payload.message?.mediaUrl || payload.mediaUrl || null;

    await prisma.message.create({
      data: {
        conversationId: conversation.id,
        sender: "customer",
        text,
        type,
        mediaUrl,
      },
    });
  }

  return NextResponse.json({ success: true, eventId: event.id });
}
