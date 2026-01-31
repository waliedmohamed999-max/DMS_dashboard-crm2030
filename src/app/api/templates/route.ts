import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const page = Math.max(Number(searchParams.get("page") || 1), 1);
  const pageSize = Math.min(Number(searchParams.get("pageSize") || 10), 100);
  const q = (searchParams.get("q") || "").trim();
  const status = searchParams.get("status") || undefined;

  const where: Record<string, unknown> = {};
  if (q) {
    where["name"] = { contains: q };
  }
  if (status) {
    where["status"] = status;
  }

  const [total, templates] = await Promise.all([
    prisma.template.count({ where }),
    prisma.template.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
  ]);

  return NextResponse.json({
    data: templates.map((template) => ({
      id: template.id,
      name: template.name,
      language: template.language,
      status: template.status,
      variablesCount: template.variablesCount,
      updatedAt: template.updatedAt,
    })),
    meta: { page, pageSize, total, totalPages: Math.ceil(total / pageSize) },
  });
}
