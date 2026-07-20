# SmartLife Admin UI

โปรเจกต์นี้เป็น **UI-only workspace** สำหรับตกแต่งหน้าผู้ดูแลระบบ SmartLife โดยแยกออกจากแอปหลักเพื่อป้องกัน Firebase, OCR, Google OAuth และโค้ดระบบจริงได้รับผลกระทบ

## เริ่มใช้งาน

```bash
git clone https://github.com/faloxsgz5-oss/SmartLife-Admin-UI.git
cd SmartLife-Admin-UI
npm install
npx expo start
```

กด `w` เพื่อดูบนเว็บ หรือสแกน QR ด้วย Expo Go

## ไฟล์ที่ตกแต่งได้

- `src/screens/admin/admin-portal.tsx` หน้าจอ Admin ทั้งหมดและ StyleSheet
- `src/components/layout/responsive-safe-area.tsx` ระยะปลอดภัยรอบหน้าจอ
- `src/components/ui/material-icon.tsx` ตัวแสดงไอคอน
- `src/data/admin-mock-data.ts` ข้อมูลตัวอย่างสำหรับดู UI

## หน้าที่มีให้ตกแต่ง

- Dashboard ภาพรวมระบบ
- จัดการผู้ใช้
- จัดการหมวดหมู่
- AI Knowledge Monitor
- OCR / Import Log
- ประกาศ
- Feedback Center
- System Health

## ข้อกำหนดตอนส่งงานกลับ

แก้เฉพาะ UI, StyleSheet และ component ภายใน repository นี้ ไม่เพิ่ม Firebase SDK, `.env`, API key หรือไฟล์ credential เมื่อเสร็จแล้วให้ push branch ของตัวเองและเปิด Pull Request เพื่อให้นำ UI กลับเข้าแอปหลักอย่างปลอดภัย

โปรเจกต์นี้ใช้ mock data เท่านั้น ไม่มีการอ่านหรือเขียนฐานข้อมูลจริง
