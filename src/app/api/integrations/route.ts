import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET() {
  const integrations = await prisma.integration.findMany({
    include: { channel: true },
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json(integrations);
}

export async function POST(request: Request) {
  const body = await request.json();
  const {
    name,
    provider,
    status,
    apiKey,
    webhookUrl,
    channelId,
  } = body || {};

  if (!name || !provider) {
    return NextResponse.json(
      { error: "name and provider are required" },
      { status: 400 },
    );
  }

  const integration = await prisma.integration.create({
    data: {
      name,
      provider,
      status,
      apiKey,
      webhookUrl,
      channelId,
    },
  });

  return NextResponse.json(integration, { status: 201 });
}
