import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json([
    { id: 1, name: "القائمة الرئيسية", code: "5110" },
    { id: 2, name: "تتبع الطلب", code: "6590" },
    { id: 3, name: "آخر عروضنا", code: "6591" },
    { id: 4, name: "التوصيل وطرق الدفع", code: "6597" },
    { id: 5, name: "الاستبدال والاسترجاع", code: "6599" },
    { id: 6, name: "كود خصم", code: "6592" },
    { id: 7, name: "إنشاء طلب", code: "6593" },
    { id: 8, name: "منتجاتنا", code: "6594" },
    { id: 9, name: "صفحات السوشيال ميديا", code: "6595" },
    { id: 10, name: "سياسة المتجر", code: "6596" },
  ]);
}
