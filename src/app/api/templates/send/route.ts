import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function POST(request: Request) {
  const body = await request.json();
  const { templateId, customerId, variables } = body || {};

  if (!templateId || !customerId) {
    return NextResponse.json(
      { error: "البيانات المطلوبة غير مكتملة." },
      { status: 400 }
    );
  }

  const send = await prisma.templateSend.create({
    data: {
      templateId,
      customerId,
      variables: variables || {},
    },
  });

  return NextResponse.json({
    success: true,
    requestId: send.id,
    sentAt: send.sentAt,
  });
}
