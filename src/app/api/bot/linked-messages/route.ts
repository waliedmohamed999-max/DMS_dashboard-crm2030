import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json([
    { id: 1, code: "471", action: "إرسال صورة", position: "قبل", enabled: true },
    { id: 2, code: "475", action: "إرسال صورة", position: "قبل", enabled: false },
    { id: 3, code: "481", action: "إرسال فيديو", position: "بعد", enabled: true },
  ]);
}
