import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json([
    { id: 1, key: "اسم البوت", value: "بوت شفا ستور" },
    { id: 2, key: "اللغة الافتراضية", value: "عربي" },
    { id: 3, key: "مدة إنهاء المحادثة", value: "12 ساعة" },
  ]);
}
