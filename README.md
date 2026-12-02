# Uzum Market API (NestJS)

Uzum Market ga o'xshash oddiy REST server: **Register / Login (JWT)**, **mahsulotlar ro'yxati**, **ID bo'yicha mahsulot**, **mahsulot qo'shish**. Swagger UI va Jest testlari bilan.

## Texnologiyalar
NestJS 12 · TypeScript · JWT (`@nestjs/jwt`) · bcryptjs · class-validator · Swagger (`@nestjs/swagger`) · Jest + Supertest

> Ma'lumotlar xotirada (in-memory) saqlanadi — server qayta ishga tushganda tozalanadi. Boshlang'ich 3 ta mahsulot mavjud.

## Ishga tushirish
```bash
npm install
npm run start:dev        # http://localhost:3000/api
```
Swagger UI: **http://localhost:3000/api/docs**

Port band bo'lsa: `PORT=3005 npm run start:dev`

## Endpointlar

| Method | URL | Tavsif | Token |
|---|---|---|---|
| POST | `/api/auth/register` | Ro'yxatdan o'tish → `accessToken` | — |
| POST | `/api/auth/login` | Tizimga kirish → `accessToken` | — |
| GET | `/api/products?search=&category=&page=&limit=` | Mahsulotlar ro'yxati (qidiruv, filtr, sahifalash) | — |
| GET | `/api/products/:id` | ID bo'yicha mahsulot (yo'q bo'lsa 404) | — |
| POST | `/api/products` | Yangi mahsulot qo'shish | ✅ Bearer |

### Swagger da test qilish
1. `POST /api/auth/register` → **Try it out** → **Execute**
2. Javobdagi `accessToken` ni nusxalang
3. Yuqoridagi **Authorize 🔒** tugmasi → tokenni qo'ying → **Authorize**
4. `POST /api/products`, `GET /api/products`, `GET /api/products/{id}` ni sinab ko'ring

## Testlar (Jest)
```bash
npm test           # unit testlar  (22 ta)
npm run test:e2e   # e2e testlar   (10 ta, HTTP orqali)
npm run test:cov   # coverage
```

## Screenshotlar

### Jest natijalari
![Jest](screenshots/06-jest-tests.png)

### Swagger
| | |
|---|---|
| Umumiy ko'rinish | ![](screenshots/00-swagger-overview.png) |
| Register (201) | ![](screenshots/01-register.png) |
| Login (200) | ![](screenshots/02-login.png) |
| Get Products (200) | ![](screenshots/03-get-products.png) |
| Get Product By Id (200) | ![](screenshots/04-get-product-by-id.png) |
| Post Product (201) | ![](screenshots/05-post-product.png) |

## Loyiha tuzilmasi
```
src/
├── auth/        register, login, JWT guard (+ testlar)
├── users/       foydalanuvchilar servisi (+ test)
├── products/    GET / GET :id / POST (+ testlar)
├── setup.ts     ValidationPipe + Swagger
└── main.ts
test/app.e2e-spec.ts   to'liq HTTP oqimi testi
```
