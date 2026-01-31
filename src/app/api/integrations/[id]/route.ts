import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

type Params = { params: { id: string } };

export async function PATCH(request: Request, { params }: Params) {
  const body = await request.json();
  const integration = await prisma.integration.update({
    where: { id: params.id },
    data: body,
  });
  return NextResponse.json(integration);
}

export async function DELETE(_request: Request, { params }: Params) {
  await prisma.integration.delete({ where: { id: params.id } });
  return NextResponse.json({ success: true });
}
