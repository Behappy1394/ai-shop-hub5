# 🚀 AI Shop Hub — Deploy Qilish Qo'llanmasi

## Sayt nima qiladi?
- Kliyent mahsulotlarni ko'radi va tanlaydi
- To'lov qiladi (FreeKassa orqali)
- Buyurtmalarini kuzatadi
- Admin panel: mahsulot, foydalanuvchi, buyurtmalarni boshqarish

---

## ✅ Eng Oson Yo'l: Railway (Tavsiya etiladi)

### 1. GitHub'ga yuklang
```bash
git init
git add .
git commit -m "initial commit"
# GitHub'da yangi repo yarating va push qiling
git remote add origin https://github.com/USERNAME/ai-shop-hub.git
git push -u origin main
```

### 2. Railway'da deploy qiling
1. https://railway.app ga kiring (GitHub bilan)
2. **"New Project"** → **"Deploy from GitHub repo"**
3. Repongizni tanlang
4. Railway avtomatik **Dockerfile** ni topadi

### 3. PostgreSQL qo'shing
1. Proyekt ichida **"+ New"** → **"Database"** → **"PostgreSQL"**
2. PostgreSQL yaratilgandan keyin **DATABASE_URL** avtomatik qo'shiladi

### 4. Environment variables qo'shing
Railway dashboard → **Variables** bo'limiga quyidagilarni kiriting:

| O'zgaruvchi | Qiymat | Izoh |
|---|---|---|
| `PORT` | `3000` | Server porti |
| `NODE_ENV` | `production` | Muhit |
| `JWT_SECRET` | `uzun-tasodifiy-string` | Kamida 32 belgi |
| `DATABASE_URL` | (Railway avtomatik) | PostgreSQL URL |
| `FREEKASSA_MERCHANT_ID` | `70561` | FreeKassa ID |
| `FREEKASSA_SECRET1` | `...` | FreeKassa secret 1 |
| `FREEKASSA_SECRET2` | `...` | FreeKassa secret 2 |

### 5. Ma'lumotlar bazasini yarating
Railway terminal orqali yoki local:
```bash
# DATABASE_URL ni .env fayliga kiriting, keyin:
npx drizzle-kit push
```

### 6. Deploy tugadi! 🎉
Railway sizga URL beradi: `https://ai-shop-hub-xxx.railway.app`

---

## 🐳 Docker bilan Local Test

```bash
# 1. .env faylini yarating
cp .env.example .env
# .env faylini tahrirlang

# 2. Ishga tushiring
docker compose up --build

# 3. Brauzerda oching
# http://localhost:3000
```

---

## 🌐 Render.com'da Deploy

1. https://render.com → **New Web Service**
2. GitHub repo ulang
3. **Runtime**: Docker
4. **Plan**: Free yoki Starter
5. Environment variables qo'shing (yuqoridagi jadval)
6. PostgreSQL uchun: **New** → **PostgreSQL** → URL ni nusxalang

---

## 💳 FreeKassa Sozlash

1. https://fkwallet.com ga kiring
2. **Mening do'konlarim** → Do'kon yarating
3. **Sozlamalar** da:
   - **Success URL**: `https://SIZNING_DOMAIN/payment/success`
   - **Fail URL**: `https://SIZNING_DOMAIN/payment/fail`
   - **Notification URL**: `https://SIZNING_DOMAIN/api/payments/freekassa/webhook`
4. `MERCHANT_ID`, `SECRET1`, `SECRET2` ni .env ga kiriting

---

## 👤 Admin Account Yaratish

Deploy qilingandan keyin, birinchi ro'yxatdan o'tgan foydalanuvchini admin qilish:

```sql
-- PostgreSQL'da:
UPDATE users SET role = 'admin' WHERE email = 'sizning@email.com';
```

Railway yoki Render'da SQL konsolidan bajarishingiz mumkin.

---

## 📁 Papkalar tuzilishi

```
ai-shop-hub/        ← Frontend (React + Vite)
api-server/         ← Backend (Express + Node.js)
lib/
  db/               ← Ma'lumotlar bazasi sxemalari
  api-client-react/ ← API client (auto-generated)
  api-zod/          ← Validatsiya sxemalari
Dockerfile          ← Production container
docker-compose.yml  ← Local test uchun
.env.example        ← Environment o'zgaruvchilar namunasi
```
