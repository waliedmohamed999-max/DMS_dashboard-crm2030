import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json([
    {
      id: 1,
      keyword: "طلب",
      action: "تحويل لخدمة العملاء",
      message: "تم استلام طلبك وسيتم التواصل قريباً.",
      filter: "الكل",
      duration: "24 ساعة",
      enabled: true,
    },
    {
      id: 2,
      keyword: "استرجاع",
      action: "إرسال رسالة توضيحية",
      message: "نعتذر عن الإزعاج، يمكن تقديم طلب الاسترجاع من الرابط.",
      filter: "الكل",
      duration: "7 أيام",
      enabled: true,
    },
  ]);
}
