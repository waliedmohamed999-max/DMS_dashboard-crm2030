import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json([
    { id: 1, label: "تفعيل قائمة منسدلة", enabled: true },
    { id: 2, label: "تفعيل القوائم الفرعية", enabled: true },
    { id: 3, label: "تفعيل الكلمات التفاعلية", enabled: false },
    { id: 4, label: "تفعيل رسائل البوت", enabled: true },
  ]);
}
