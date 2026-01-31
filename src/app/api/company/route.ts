import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getAuthPayload } from "@/lib/auth-helpers";
import { logAudit } from "@/lib/audit";

export async function GET() {
  const company = await prisma.company.findFirst({ orderBy: { createdAt: "desc" } });
  return NextResponse.json(company);
}

export async function POST(request: Request) {
  const payload = getAuthPayload();
  if (!payload || payload.role !== "ADMIN") {
    return NextResponse.json({ error: "غير مصرح." }, { status: 403 });
  }

  const body = await request.json();
  const company = await prisma.company.create({ data: body });

  await logAudit({
    userId: payload.userId,
    action: "CREATE",
    entity: "Company",
    entityId: company.id,
  });

  return NextResponse.json(company, { status: 201 });
}

export async function PATCH(request: Request) {
  const payload = getAuthPayload();
  if (!payload || payload.role !== "ADMIN") {
    return NextResponse.json({ error: "غير مصرح." }, { status: 403 });
  }

  const body = await request.json();
  const current = await prisma.company.findFirst({ orderBy: { createdAt: "desc" } });

  if (!current) {
    const created = await prisma.company.create({ data: body });
    return NextResponse.json(created);
  }

  const updated = await prisma.company.update({
    where: { id: current.id },
    data: body,
  });

  await logAudit({
    userId: payload.userId,
    action: "UPDATE",
    entity: "Company",
    entityId: updated.id,
  });

  return NextResponse.json(updated);
}
