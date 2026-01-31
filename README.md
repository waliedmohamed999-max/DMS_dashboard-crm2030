# DMS CRM

منصة DMS لإدارة علاقات العملاء والرسائل الموحدة (Next.js + Tailwind CSS).

## التشغيل

1) انسخ ملف البيئة:

```
copy .env.example .env.local
```

2) حدّث `DATABASE_URL` و `JWT_SECRET` في `.env.local`.

3) إنشاء قاعدة البيانات والموديلات:

```
npm run prisma:migrate
npm run prisma:generate
```

4) إضافة بيانات أولية (قنوات افتراضية):

```
npm run prisma:seed
```

5) التشغيل:

```
npm run dev
```

## تسجيل الدخول

- افتح `/signup` لإنشاء أول حساب (Admin).
- بعد ذلك يتم إنشاء المستخدمين من داخل صفحة الإعدادات.
