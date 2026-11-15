# ขั้นตอน deploy (รันบนคอม ในโฟลเดอร์ `firebase/`)

1. ติดตั้ง CLI และล็อกอิน (ครั้งเดียว)
   ```
   npm install -g firebase-tools
   firebase login
   ```
2. เลือกโปรเจกต์
   ```
   firebase use uniform-order-da59c
   ```
3. ตั้งสิทธิ์แอดมิน (ดู `scripts/set-admin.mjs`)
   ```
   cd scripts
   npm install
   node set-admin.mjs C:\secrets\uniform-order-admin.json <UID>
   cd ..
   ```
4. deploy กฎและเว็บ
   ```
   firebase deploy --only firestore:rules,storage,hosting
   ```
5. เว็บจะอยู่ที่ลิงก์ที่ Firebase แสดงหลัง deploy (รูปแบบ `https://uniform-order-da59c.web.app/app/`)
   - ลิงก์แอดมิน: `.../app/?o=รหัสออเดอร์&admin=1`
   - ลิงก์สมาชิก: `.../app/?o=รหัสออเดอร์&m=รหัสสมาชิก`

> ก่อน deploy ควรทดสอบกับ Emulator ตามคำแนะนำใน README
