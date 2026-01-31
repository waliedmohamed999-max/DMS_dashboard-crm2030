import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getAuthPayload } from "@/lib/auth-helpers";

export async function GET() {
  const payload = getAuthPayload();
  if (!payload) {
    return NextResponse.json({ user: null }, { status: 401 });
  }

  const user = await prisma.user.findUnique({
    where: { id: payload.userId },
    select: {
      id: true,
      email: true,
      role: true,
      name: true,
      isActive: true,
    },
  });

  if (!user) {
    return NextResponse.json({ user: null }, { status: 401 });
  }
  if (!user.isActive) {
    return NextResponse.json({ user: null }, { status: 403 });
  }

  return NextResponse.json({ user });
}
