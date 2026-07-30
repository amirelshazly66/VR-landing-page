# AURA — تجارب المشروعات قبل التنفيذ

صفحة هبوط عربية باتجاه RTL تعرض تجارب AURA التفاعلية للمشروعات المعمارية
والتصميمات الداخلية قبل التنفيذ. بُنيت باستخدام Next.js 16 وReact 19 وTypeScript
وTailwind CSS.

## التشغيل المحلي

المتطلبات: Node.js 20.9 أو أحدث وnpm.

```powershell
npm ci --legacy-peer-deps
npm run dev
```

يفتح المشروع افتراضيًا على `http://localhost:3000`.

## متغيرات البيئة

- `NEXT_PUBLIC_SITE_URL`: الرابط العام الكامل للموقع، دون شرطة مائلة أخيرة. يُستخدم
  للرابط الأساسي وبيانات المشاركة وملف خريطة الموقع.
- `NEXT_PUBLIC_AURA_MAIN_SITE_URL`: اختياري؛ يُظهر رابط موقع AURA الرئيسي في
  التذييل.
- `NEXT_PUBLIC_ANALYTICS_PROVIDER=gtag`: اختياري؛ يفعّل إرسال الأحداث إلى
  `window.gtag` إذا كانت الأداة مُهيأة خارجيًا.

## التحقق قبل النشر

```powershell
npm run lint
npm run typecheck
npm run test
npm run build
```

## سير العمل

هذا المشروع مضبوط للعمل المحلي فقط. تعليمات Windows الكاملة للتطوير والبناء
والتشغيل المحلي موجودة في `README_LOCAL.md`.

## ملفات الوسائط

النسخ المحسّنة فقط موجودة في `public/media/vr/`. ملفات المصدر الأصلية تحت
`media-source/` و`brand-source/` محمية بواسطة `.gitignore` ولا يجب إضافتها إلى
Git. تقرير الفحص والمعالجة موجود في `reports/media-inspection.json`.
