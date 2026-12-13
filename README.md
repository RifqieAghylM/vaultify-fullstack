## Dokumentasi & Hasil Pengujian (Week 10)

### 1. Skema & Migrasi Prisma ORM
![Migrasi Prisma](docs/screenshots/week-10/01-migrasi-prisma.png)

### 2. Pengujian REST API & Query Lanjutan (Postman)
![Postman API 1](docs/screenshots/week-10/02-postman-api.png)
![Postman API 2](docs/screenshots/week-10/02-postman-api-part2.png)
![Postman API 3](docs/screenshots/week-10/02-postman-api-part3.png)

### 3. Data Tersimpan Permanen di PostgreSQL (pgAdmin)
![Tabel PostgreSQL](docs/screenshots/week-10/03-tabel-pgadmin.png)

### 4. Tampilan Web Desktop
![Tampilan Desktop](docs/screenshots/week-10/04-tampilan-desktop.png)

### 5. Tampilan Web Mobile
![Tampilan Mobile](docs/screenshots/week-10/05-tampilan-mobile.png)



### Dokumentasi & Hasil Pengujian (Week 11)

#### 1. Tabel `User` Ter-hash di PostgreSQL (`bcrypt`)
![Tabel User Bcrypt](docs/screenshots/week-11/01-tabel-user-bcrypt.png)

#### 2. Response Login Berisi `accessToken` JWT
![Login Access Token](docs/screenshots/week-11/02-login-access-token.png)

#### 3. Header `Authorization: Bearer` pada Endpoint Privat
![Header Bearer Token](docs/screenshots/week-11/03-header-bearer-token.png)

#### 4. Security Headers Aktif (`Helmet`)
![Header Helmet 1](docs/screenshots/week-11/03-header-helmet-part1.png)
![Header Helmet 2](docs/screenshots/week-11/03-header-helmet-part2.png)

#### 5. Penolakan Akses Tanpa Token (`401 Unauthorized`)
![Unauthorized 401](docs/screenshots/week-11/04-unauthorized-401.png)

#### 6. Rate Limiting Endpoint Login (`429 Too Many Requests`)
![Rate Limit 429](docs/screenshots/week-11/05-rate-limit-429.png)



### Dokumentasi & Hasil Pengujian (Week 12)

#### 1. Hasil Unit Testing dengan Vitest (9 Passed)
![Unit Test Vitest](docs/screenshots/week-12/01-unit-test-vitest.png)

#### 2. Audit Performa Lighthouse (Sebelum Optimisasi)
![Lighthouse Before](docs/screenshots/week-12/02-lighthouse-before.png)

#### 3. Audit Performa Lighthouse (Sesudah Optimisasi)
![Lighthouse After](docs/screenshots/week-12/03-lighthouse-after.png)

#### 4. Tampilan Web Desktop
![Tampilan Desktop](docs/screenshots/week-12/04-tampilan-desktopweek12.png)

#### 5. Tampilan Web Mobile
![Tampilan Mobile](docs/screenshots/week-12/05-tampilan-mobileweek12.png)


---

## Pembaruan Tugas Week 13 (Integrasi Layanan AI Berbasis API)

### 1. Rancangan Arsitektur & Trust Boundary
* **Alur Sistem:** `Frontend (React)` $\rightarrow$ `Backend (NestJS + JwtAuthGuard + ValidationPipe)` $\rightarrow$ `Groq API (openai/gpt-oss-20b)` $\rightarrow$ `normalizeCollectionDraft()` $\rightarrow$ `Frontend (Draft Form)`.
* **Penyimpanan API Key:** `GROQ_API_KEY` disimpan secara eksklusif di environment variable server (`backend/.env`) dan tidak pernah terekspos ke kode frontend.
* **Trust Boundary:**
  1. **Frontend $\leftrightarrow$ Backend:** Diproteksi menggunakan `JwtAuthGuard` (autentikasi JWT), `ThrottlerGuard` (rate limiting), dan `ParseCollectionDto` (`class-validator`).
  2. **Backend $\leftrightarrow$ Provider AI:** Keluaran mentah model AI divalidasi ulang melalui fungsi deterministik `normalizeCollectionDraft()` (sanitasi karakter HTML, validasi *whitelist* enum kategori/kondisi, serta *fallback* tipe data) sebelum dikirim ke frontend.

### 2. Prinsip Human-in-the-Loop
* Hasil ekstraksi AI hanya mengisi kolom form sebagai **draf sementara** dengan indikator peringatan visual. Pengguna wajib meninjau kebenaran draf dan menekan tombol **Tambah Koleksi** secara sadar sebelum data disimpan ke database PostgreSQL.

### 3. Dokumentasi & Hasil Pengujian (Week 13)

#### 1. Skenario Sukses: Draf AI Terisi (Human-in-the-Loop)
![AI Draft Human in the Loop](docs/screenshots/week-13/01-ai-draft-human-in-the-loop.png)

#### 2. Konfirmasi Tersimpan ke Database PostgreSQL
![AI Saved to DB](docs/screenshots/week-13/02-ai-saved-to-db.png)

#### 3. Penanganan Error saat API Key Tidak Valid
![AI API Key Error](docs/screenshots/week-13/03-ai-api-key-error.png)

#### 4. Ketahanan Normalisasi terhadap Percobaan Prompt Injection
![AI Prompt Injection](docs/screenshots/week-13/04-ai-prompt-injection.png)