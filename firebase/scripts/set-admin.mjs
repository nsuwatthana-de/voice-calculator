// ตั้งสิทธิ์แอดมินให้บัญชี Firebase หนึ่งบัญชี (รันบนคอมของคุณเท่านั้น)
//
// วิธีใช้:
//   1. Project settings → Service accounts → Generate new private key
//      บันทึกไฟล์ JSON ไว้นอกโฟลเดอร์โปรเจกต์ เช่น C:\secrets\uniform-order-admin.json (ห้าม commit)
//   2. npm install firebase-admin   (ในโฟลเดอร์ firebase/scripts)
//   3. node set-admin.mjs C:\secrets\uniform-order-admin.json <UID ของแอดมิน>
//
// UID หาได้จากหน้า Authentication → Users หลังแอดมินล็อกอินด้วยอีเมลครั้งแรก

import { readFileSync } from "node:fs";
import { initializeApp, cert } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";

const [keyPath, uid] = process.argv.slice(2);
if (!keyPath || !uid) {
  console.error("ใช้: node set-admin.mjs <path-to-service-account.json> <uid>");
  process.exit(1);
}
const serviceAccount = JSON.parse(readFileSync(keyPath, "utf8"));
initializeApp({ credential: cert(serviceAccount) });
await getAuth().setCustomUserClaims(uid, { teacher: true });
console.log(`ตั้งสิทธิ์แอดมินให้ ${uid} แล้ว ให้ผู้ใช้ล็อกอินใหม่เพื่อให้มีผล`);
