import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { signToken, verifyPassword } from "@/lib/auth";
import { logAudit } from "@/lib/audit";

export async function POST(request: Request) {
  let body: { email?: string; password?: string } | null = null;
  try {
    body = await request.json();
  } catch {
    body = null;
  }
  const { email, password } = body || {};

  if (!email || !password) {
    return NextResponse.json(
      { error: "البريد الإلكتروني وكلمة المرور مطلوبة." },
      { status: 400 },
    );
  }

  try {
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      return NextResponse.json(
        { error: "بيانات الدخول غير صحيحة." },
        { status: 401 },
      );
    }

    if (!user.isActive) {
      return NextResponse.json(
        { error: "تم تعطيل الحساب. الرجاء التواصل مع الإدارة." },
        { status: 403 },
      );
    }

    const valid = await verifyPassword(password, user.passwordHash);
    if (!valid) {
      return NextResponse.json(
        { error: "بيانات الدخول غير صحيحة." },
        { status: 401 },
      );
    }

    await prisma.user.update({
      where: { id: user.id },
      data: { lastLoginAt: new Date() },
    });

    await logAudit({
      userId: user.id,
      action: "LOGIN",
      entity: "User",
      entityId: user.id,
    });

    const token = signToken({
      userId: user.id,
      role: user.role,
      email: user.email,
    });

    const response = NextResponse.json({
      id: user.id,
      email: user.email,
      role: user.role,
    });
    response.cookies.set("dms_token", token, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
    });
    return response;
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json(
      {
        error:
          "تعذر الاتصال بقاعدة البيانات. تأكد أن MySQL يعمل وأن بيانات الاتصال صحيحة.",
      },
      { status: 500 },
    );
  }
}
