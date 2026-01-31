import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getAuthPayload } from "@/lib/auth-helpers";
import { hashPassword } from "@/lib/auth";
import { logAudit } from "@/lib/audit";

type Params = { params: { id: string } };

export async function PATCH(request: Request, { params }: Params) {
  const payload = getAuthPayload();
  if (!payload || payload.role !== "ADMIN") {
    return NextResponse.json({ error: "غير مصرح." }, { status: 403 });
  }

  const body = await request.json();
  const { name, role, isActive, password } = body || {};

  const data: Record<string, unknown> = {};
  if (typeof name !== "undefined") data.name = name || null;
  if (typeof role !== "undefined") data.role = role;
  if (typeof isActive !== "undefined") {
    data.isActive = Boolean(isActive);
    data.disabledAt = isActive ? null : new Date();
  }
  if (typeof password !== "undefined" && password) {
    data.passwordHash = await hashPassword(password);
  }

  const updated = await prisma.user.update({
    where: { id: params.id },
    data,
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      isActive: true,
      lastLoginAt: true,
    },
  });

  await logAudit({
    userId: payload.userId,
    action: "UPDATE",
    entity: "User",
    entityId: updated.id,
    metadata: data,
  });

  return NextResponse.json(updated);
}

export async function DELETE(_request: Request, { params }: Params) {
  const payload = getAuthPayload();
  if (!payload || payload.role !== "ADMIN") {
    return NextResponse.json({ error: "غير مصرح." }, { status: 403 });
  }

  await prisma.user.update({
    where: { id: params.id },
    data: { isActive: false, disabledAt: new Date() },
  });

  await logAudit({
    userId: payload.userId,
    action: "DISABLE",
    entity: "User",
    entityId: params.id,
  });

  return NextResponse.json({ success: true });
}
