import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { hashPassword } from "@/lib/auth";
import { getAuthPayload } from "@/lib/auth-helpers";
import { logAudit } from "@/lib/audit";

export async function POST(request: Request) {
  const body = await request.json();
  const { name, email, password, role } = body || {};

  if (!email || !password) {
    return NextResponse.json(
      { error: "البريد الإلكتروني وكلمة المرور مطلوبة." },
      { status: 400 },
    );
  }

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    return NextResponse.json(
      { error: "البريد الإلكتروني مسجل مسبقاً." },
      { status: 409 },
    );
  }

  const usersCount = await prisma.user.count();
  if (usersCount > 0) {
    const payload = getAuthPayload();
    if (!payload || payload.role !== "ADMIN") {
      return NextResponse.json(
        { error: "غير مصرح بإنشاء مستخدم جديد." },
        { status: 403 },
      );
    }
  }

  const passwordHash = await hashPassword(password);
  const created = await prisma.user.create({
    data: {
      name: name || null,
      email,
      passwordHash,
      role: usersCount === 0 ? "ADMIN" : role || "AGENT",
    },
  });

  await logAudit({
    userId: usersCount === 0 ? created.id : getAuthPayload()?.userId,
    action: "CREATE",
    entity: "User",
    entityId: created.id,
    metadata: { email: created.email, role: created.role },
  });

  return NextResponse.json({
    id: created.id,
    email: created.email,
    role: created.role,
  });
}
