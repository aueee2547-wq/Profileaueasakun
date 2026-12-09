# Portfolio — เอื้อสกุล วรรณสาร (Aueasakun Wannasan)

เว็บสะสมผลงานวิศวกรรมเมคคาทรอนิกส์และหุ่นยนต์ โดยแยกหน้าแสดงโปรไฟล์ออกจากหน้าสร้าง QR Code อย่างชัดเจน

## โครงสร้างหน้าเว็บ
- `index.html` — หน้าโปรไฟล์และผลงานสาธารณะสำหรับ HR / ผู้สมัครงาน (โครงงาน, ประสบการณ์ฝึกงาน, การศึกษา, การฝึกอบรม, คุณวุฒิวิชาชีพ และทักษะ)
- `qr-generator.html` — หน้าสร้างและดาวน์โหลด QR Code (PNG / SVG) แยกต่างหากสำหรับเจ้าของเว็บ เพื่อนำไปใส่ในเรซูเม่

## วิธีนำขึ้น GitHub Pages (ไม่ต้องติดตั้ง Git บนเครื่อง)
1. เข้าสู่ระบบ [GitHub](https://github.com/) แล้วกด **+** มุมขวาบน -> **New repository**
2. ตั้งชื่อ Repository (แนะนำ `portfolio`) เลือก **Public** แล้วกด **Create repository**
3. กด **uploading an existing file** แล้วลากไฟล์ทั้งหมดในโฟลเดอร์ `portfolio-aueasakun` มาวาง จากนั้นกด **Commit changes**
4. ไปที่ **Settings** -> **Pages** -> เลือก Source เป็น **Deploy from a branch** -> เลือก **`main`** และ **`/ (root)`** แล้วกด **Save**
5. เมื่อได้ลิงก์ เช่น `https://<username>.github.io/portfolio/` ให้เปิด `https://<username>.github.io/portfolio/qr-generator.html` ระบบจะชี้ QR Code ไปที่หน้าโปรไฟล์ให้อัตโนมัติ กด **ดาวน์โหลด PNG (1024px)** เพื่อนำไปวางในเรซูเม่ได้เลย
