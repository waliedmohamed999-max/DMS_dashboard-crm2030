import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getAuthPayload } from "@/lib/auth-helpers";
import { hashPassword } from "@/lib/auth";
import { logAudit } from "@/lib/audit";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const page = Math.max(Number(searchParams.get("page") || 1), 1);
  const pageSize = Math.min(Number(searchParams.get("pageSize") || 10), 100);
  const q = (searchParams.get("q") || "").trim();
  const role = searchParams.get("role") || undefined;
  const status = searchParams.get("status") || undefined;

  const where: Record<string, unknown> = {};
  if (q) {
    where["OR"] = [
      { name: { contains: q } },
      { email: { contains: q } },
    ];
  }
  if (role) {
    where["role"] = role;
  }
  if (status === "active") {
    where["isActive"] = true;
  }
  if (status === "disabled") {
    where["isActive"] = false;
  }

  const [total, data] = await Promise.all([
    prisma.user.count({ where }),
    prisma.user.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * pageSize,
      take: pageSize,
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        isActive: true,
        lastLoginAt: true,
        createdAt: true,
      },
    }),
  ]);

  return NextResponse.json({
    data,
    meta: { page, pageSize, total, totalPages: Math.ceil(total / pageSize) },
  });
}

export async function POST(request: Request) {
  const payload = getAuthPayload();
  if (!payload || payload.role !== "ADMIN") {
    return NextResponse.json({ error: "غير مصرح." }, { status: 403 });
  }

  const body = await request.json();
  const { name, email, password, role } = body || {};

  if (!email || !password || !role) {
    return NextResponse.json(
      { error: "البيانات المطلوبة غير مكتملة." },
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

  const passwordHash = await hashPassword(password);
  const created = await prisma.user.create({
    data: { name: name || null, email, passwordHash, role },
    select: { id: true, name: true, email: true, role: true, isActive: true },
  });

  await logAudit({
    userId: payload.userId,
    action: "CREATE",
    entity: "User",
    entityId: created.id,
    metadata: { email: created.email, role: created.role },
  });

  return NextResponse.json(created);
}
