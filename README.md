# N&N Laundromat

ระบบจัดการบริการร้านซักรีดผ่านเว็บไซต์ (Web-based Laundry Order and Management System) พัฒนาขึ้นเพื่อช่วยจัดการขั้นตอนการให้บริการ ตั้งแต่การจองบริการ การจัดการคำสั่งซื้อ การชำระเงิน การรับ-ส่งผ้า และการติดตามสถานะการให้บริการ

## 1. ภาพรวมของระบบ

ระบบแบ่งการใช้งานออกเป็น 3 กลุ่ม ได้แก่

### Customer (ลูกค้า)
- สมัครสมาชิกและเข้าสู่ระบบ
- สร้างคำสั่งซื้อและเลือกประเภทบริการ
- ระบุที่อยู่และพิกัดสำหรับรับ-ส่งผ้า
- อัปโหลดหลักฐานการชำระเงิน
- ดูรายการคำสั่งซื้อและติดตามสถานะ
- ดูรายละเอียดคำสั่งซื้อ การแจ้งเตือน และข้อมูลส่วนตัว

### Rider (พนักงานรับ-ส่งผ้า)
- เข้าสู่ระบบสำหรับพนักงาน
- ดูรายการงานรับและส่งผ้า
- ดูรายละเอียดคำสั่งซื้อและข้อมูลสถานที่
- อัปเดตสถานะการปฏิบัติงาน
- อัปโหลดรูปภาพหลักฐานการปฏิบัติงาน

### Admin (ผู้ดูแลระบบ)
- เข้าสู่ระบบผู้ดูแลระบบ
- ดูภาพรวมและจัดการคำสั่งซื้อ
- ตรวจสอบและยืนยันหรือปฏิเสธการชำระเงิน
- จัดการข้อมูลบริการและราคา
- จัดการการตั้งค่าร้านและเวลาทำการ
- ดูรายงานและข้อมูลสรุปที่ระบบรองรับ

> หมายเหตุ: รายการข้างต้นสรุปจากหน้าเว็บและ API ที่พบใน Source Code ที่ส่งมา รายละเอียดการทำงานบางส่วนอาจขึ้นอยู่กับการตั้งค่าฐานข้อมูลและบริการภายนอก

## 2. เทคโนโลยีที่ใช้

| ส่วนประกอบ | เทคโนโลยี |
|---|---|
| Frontend | React, Vite |
| UI / Styling | Tailwind CSS, styled-components |
| Routing | React Router |
| HTTP Client | Axios |
| Backend | Node.js, Express |
| Database | MySQL |
| Database Driver | mysql2 |
| Authentication | JSON Web Token (JWT), bcryptjs |
| Image Storage | Cloudinary |
| Map | Google Maps API และ Leaflet |
| Frontend Deployment | Vercel (ตามการตั้งค่าในโปรเจกต์) |
| Backend Deployment | Render (ตาม URL API ที่กำหนดใน Frontend) |
| Database Hosting | กำหนดค่าผ่าน MySQL Environment Variables |

## 3. โครงสร้างโปรเจกต์

```text
nn-laundromat/
├── backend/
│   ├── src/
│   │   ├── config/          # การตั้งค่าการเชื่อมต่อฐานข้อมูล
│   │   ├── controllers/     # Logic สำหรับจัดการข้อมูล
│   │   ├── middleware/      # Middleware เช่น การตรวจสอบสิทธิ์
│   │   ├── routes/          # API Routes
│   │   └── utils/           # ฟังก์ชันช่วยเหลือ เช่น Cloudinary และการคำนวณราคา
│   ├── database.sql         # โครงสร้างตารางและข้อมูลตั้งต้น
│   ├── package.json
│   └── server.js            # จุดเริ่มต้น Backend
│
├── frontend/
│   ├── src/
│   │   ├── api/             # การเรียกใช้งาน Backend API
│   │   ├── components/      # Components ที่ใช้ร่วมกัน
│   │   ├── constants/       # ค่าคงที่ของระบบ เช่น สถานะคำสั่งซื้อ
│   │   ├── context/         # Context สำหรับจัดการ State
│   │   ├── pages/           # หน้า Customer, Rider และ Admin
│   │   ├── routes/          # การกำหนดเส้นทางหน้าเว็บ
│   │   └── utils/           # ฟังก์ชันช่วยเหลือ
│   ├── package.json
│   ├── vite.config.js
│   └── index.html
│
└── README.md
```

## 4. สิ่งที่ต้องติดตั้งก่อนเริ่มใช้งาน

- Node.js และ npm
- MySQL Server หรือบริการ MySQL ที่สามารถเชื่อมต่อได้
- โปรแกรมจัดการฐานข้อมูล เช่น MySQL Workbench (เลือกใช้ได้)
- Git สำหรับ Clone Repository

ตรวจสอบการติดตั้ง Node.js และ npm ด้วยคำสั่ง

```bash
node -v
npm -v
```

## 5. การติดตั้งและตั้งค่าระบบ

### 5.1 ดาวน์โหลด Source Code

Clone Repository จาก GitHub แล้วเข้าไปยังโฟลเดอร์โปรเจกต์

```bash
git clone <REPOSITORY_URL>
cd nn-laundromat
```

หากดาวน์โหลด Source Code เป็น ZIP ให้แตกไฟล์ก่อน แล้วเปิด Terminal ในโฟลเดอร์โปรเจกต์

### 5.2 ตั้งค่าฐานข้อมูล MySQL

1. สร้างฐานข้อมูลสำหรับระบบใน MySQL
2. เปิดไฟล์ `backend/database.sql`
3. เลือกฐานข้อมูลที่สร้างไว้ แล้ว Import หรือรันคำสั่ง SQL ทั้งหมดในไฟล์
4. ตรวจสอบว่าตารางและข้อมูลตั้งต้นถูกสร้างเรียบร้อยแล้ว

ตัวอย่างการสร้างฐานข้อมูล

```sql
CREATE DATABASE nn_laundromat
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;
```

จากนั้นเลือกฐานข้อมูล `nn_laundromat` ก่อนรันคำสั่งใน `database.sql`

### 5.3 ตั้งค่า Backend

เปิด Terminal แล้วเข้าโฟลเดอร์ Backend

```bash
cd backend
npm install
```

สร้างไฟล์ `.env` ภายในโฟลเดอร์ `backend/` และกำหนดค่าตามรูปแบบต่อไปนี้ โดยใช้ค่าจริงจากผู้ดูแลระบบหรือผู้ให้บริการที่เกี่ยวข้อง

```env
PORT=5001

DB_HOST=localhost
DB_USER=your_mysql_username
DB_PASSWORD=your_mysql_password
DB_NAME=nn_laundromat
DB_PORT=3306

JWT_SECRET=replace_with_a_random_secret_at_least_32_characters

FRONTEND_URL=http://localhost:5173

CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

PROMPTPAY_ID=your_promptpay_id

THAIBULKSMS_API_KEY=your_sms_api_key
THAIBULKSMS_API_SECRET=your_sms_api_secret
```

**ข้อควรทราบ**
- `JWT_SECRET` ต้องมีความยาวอย่างน้อย 32 ตัวอักษรตามเงื่อนไขใน `server.js`
- ค่า Cloudinary ใช้สำหรับอัปโหลดรูปภาพ
- ค่า PromptPay และ ThaiBulkSMS ให้กำหนดเมื่อใช้งานฟังก์ชันที่เกี่ยวข้อง
- หากไม่ได้ใช้บริการภายนอกบางรายการ ให้ตรวจสอบ Controller/Utility ที่เกี่ยวข้องก่อนเริ่มระบบ เพราะบางฟังก์ชันอาจต้องใช้ค่าดังกล่าว
- ห้ามนำไฟล์ `.env` หรือ Secret/API Secret ขึ้น GitHub

เริ่ม Backend ในโหมดพัฒนา

```bash
npm run dev
```

หรือเริ่มด้วยคำสั่ง

```bash
npm start
```

Backend ใช้พอร์ต `5001` เป็นค่าเริ่มต้น และมี Health Check ที่

```text
http://localhost:5001/api/health
```

หากทำงานปกติ ระบบจะตอบกลับ JSON ที่มีสถานะ `ok`

### 5.4 ตั้งค่า Frontend

เปิด Terminal อีกหน้าต่าง แล้วเข้าโฟลเดอร์ Frontend

```bash
cd frontend
npm install
```

สร้างไฟล์ `.env` ภายในโฟลเดอร์ `frontend/`

```env
VITE_API_BASE_URL=http://localhost:5001/api
VITE_GOOGLE_MAPS_API_KEY=your_google_maps_api_key
```

หมายเหตุ:
- Frontend ใช้ `VITE_API_BASE_URL` เป็น URL หลักสำหรับเรียก Backend API
- Google Maps API Key ต้องเปิดใช้ API ที่จำเป็นและควรจำกัดการใช้งาน Key ตามโดเมนที่อนุญาต
- อย่าใส่ Secret Key ของ Backend ลงใน Frontend เพราะค่าที่ขึ้นต้นด้วย `VITE_` จะถูกส่งไปยังส่วนที่ทำงานบน Browser

เริ่ม Frontend ในโหมดพัฒนา

```bash
npm run dev
```

โดยปกติ Vite จะแสดง URL สำหรับเปิดเว็บไซต์ เช่น

```text
http://localhost:5173
```

## 6. วิธีเปิดใช้งานระบบ

1. ตรวจสอบว่า MySQL Server ทำงานอยู่และมีฐานข้อมูลพร้อมใช้งาน
2. เปิด Backend ด้วย `npm run dev` ภายในโฟลเดอร์ `backend`
3. เปิด Frontend ด้วย `npm run dev` ภายในโฟลเดอร์ `frontend`
4. เปิด URL ที่ Vite แสดงใน Browser
5. เลือกเข้าสู่ระบบตามประเภทผู้ใช้งาน ได้แก่ Customer, Rider หรือ Admin
6. ทดลองใช้งานฟังก์ชันตามสิทธิ์ของแต่ละประเภทบัญชี

## 7. API Routes หลัก

Backend กำหนด Route หลักไว้ดังนี้

| Endpoint | หน้าที่ |
|---|---|
| `/api/auth` | การสมัครสมาชิกและเข้าสู่ระบบ |
| `/api/orders` | การจัดการคำสั่งซื้อ |
| `/api/payments` | การจัดการและตรวจสอบการชำระเงิน |
| `/api/settings` | การตั้งค่าร้าน |
| `/api/riders` | การจัดการข้อมูลและงานของพนักงานรับ-ส่งผ้า |
| `/api/health` | ตรวจสอบสถานะ Backend |

## 8. สถานะการให้บริการ

ระบบกำหนดสถานะการให้บริการหลักไว้ 7 ขั้นตอน ได้แก่

1. ตรวจสอบยอดเงิน
2. รอรับงาน
3. พนักงานกำลังไปรับผ้า
4. รับผ้าแล้วและนำส่งร้าน
5. กำลังซักอบ
6. อยู่ระหว่างส่งคืนผ้า
7. ส่งคืนผ้าสำเร็จ

## 9. การ Build Frontend

หากต้องการตรวจสอบหรือเตรียมไฟล์ Frontend สำหรับนำขึ้นระบบ Hosting ให้ใช้คำสั่งภายในโฟลเดอร์ `frontend`

```bash
npm run build
```

ไฟล์ที่ Build แล้วจะอยู่ในโฟลเดอร์ `frontend/dist`

สามารถทดสอบไฟล์ Build ในเครื่องด้วยคำสั่ง

```bash
npm run preview
```

## 10. ข้อควรระวังด้านความปลอดภัย

- ห้าม Commit ไฟล์ `.env` ที่มีรหัสผ่าน, Token, API Key หรือ Secret ลง GitHub
- หากเคยนำ Secret หรือ API Key ขึ้น Repository แล้ว ควรเปลี่ยนหรือยกเลิก Key เดิมทันที
- ควรจำกัดสิทธิ์ Google Maps API Key ตามโดเมนและ API ที่จำเป็น
- เปลี่ยนรหัสผ่านบัญชีเริ่มต้นในฐานข้อมูลก่อนนำระบบไปใช้งานจริง
- ควรสำรองข้อมูล MySQL ก่อนแก้ไขโครงสร้างฐานข้อมูลหรือข้อมูลจริง

## 11. ผู้พัฒนา

**Project:** N&N Laundromat  
**Project Type:** Web-based Laundry Order and Management System  
**Course:** CS403  
**Faculty:** Faculty of Science and Technology, Thammasat University

---

เอกสารนี้จัดทำขึ้นเพื่ออธิบายโครงสร้าง การติดตั้ง การตั้งค่า และวิธีเริ่มต้นใช้งานระบบ N&N Laundromat
