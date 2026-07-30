# تشغيل AURA VR Landing محليًا على Windows

## 1. افتح PowerShell في مجلد المشروع

```powershell
Set-Location 'C:\Codex\Aura_VR_Landing'
Get-Location
```

يجب أن يعرض الأمر `C:\Codex\Aura_VR_Landing`، وليس
`C:\Codex\Medical CRM`.

## 2. ثبّت الاعتماديات

```powershell
npm install
```

## 3. شغّل وضع التطوير

```powershell
npm run dev -- --port 3000
```

افتح `http://localhost:3000`. إذا كان المنفذ 3000 مستخدمًا، شغّل:

```powershell
npm run dev -- --port 3002
```

ثم افتح `http://localhost:3002`.

## 4. أوقف الخادم

ارجع إلى نافذة PowerShell التي تشغّل الخادم واضغط `Ctrl+C`.

## 5. ابنِ نسخة الإنتاج

```powershell
npm run lint
npm run typecheck
npm run test
npm run build
```

## 6. شغّل نسخة الإنتاج محليًا

```powershell
npm run start -- --port 3003
```

ثم افتح `http://localhost:3003`. اضغط `Ctrl+C` لإيقاف الخادم.

## 7. إذا كان المنفذ مستخدمًا

اعرض العملية المالكة للمنفذ قبل اتخاذ أي إجراء:

```powershell
Get-NetTCPConnection -LocalPort 3000 -State Listen |
  Select-Object LocalAddress, LocalPort, OwningProcess
```

استخدم المنفذ 3002 للتطوير بدلًا من إيقاف عملية لا تخص هذا المشروع.
