import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json([
    { id: 1, title: "رسالة ترحيب", code: "B001" },
    { id: 2, title: "رسالة إنهاء المحادثة", code: "B002" },
    { id: 3, title: "رسالة تحويل لخدمة العملاء", code: "B003" },
  ]);
}
