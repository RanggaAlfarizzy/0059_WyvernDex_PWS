# WyvernDex PWS API

**Nama:** Rangga Alfarizzy  
**NIM:** 20240140059  
**Institusi:** Universitas Muhammadiyah Yogyakarta  

---

REST API ensiklopedia ekologi monster, rekomendasi *hunt loadout*, catatan rekor berburu (*hunt log*), dan asisten chatbot untuk game *Monster Hunter*. Dibangun menggunakan **Node.js**, **Express**, **Sequelize**, **PostgreSQL (Supabase)**, dan autentikasi **JWT + RBAC** (*Role-Based Access Control*).

## Link Live (Production)
* **Base URL:** https://0059-wyvern-dex-pws.vercel.app
* **Dokumentasi Swagger UI:** https://0059-wyvern-dex-pws.vercel.app/api-docs/
* **Asisten Chatbot:** https://0059-wyvern-dex-pws.vercel.app/chat.html

## Fitur Utama
* **Autentikasi & RBAC:** Register, Login, Refresh Token, dan Logout menggunakan JWT dengan pembagian hak akses (`HUNTER` & `ADMIN`).
* **Manajemen Data Master:** CRUD lengkap untuk `Game Series` dan `Monsters` (mendukung filter `?search=`, `?series_id=`, dan `?species_type=`).
* **Manajemen Personal Hunter:** CRUD `Hunt Loadouts` dan `Hunt Logs` per pengguna.
* **Manajemen User:** Melihat profil pengguna yang sedang login serta pengelolaan user oleh `ADMIN`.
* **Asisten Chatbot WyvernDex:** Endpoint `/api/chat` dan antarmuka web sederhana (`/chat.html`) untuk menanyakan kelemahan monster, daftar monster, dan seri game langsung dari database.
* **Dokumentasi Interaktif:** OpenAPI 3.0 / Swagger UI.

## Tech Stack
* **Runtime & Framework:** Node.js, Express.js
* **Database & ORM:** PostgreSQL (Supabase), Sequelize (`pg`)
* **Keamanan & Auth:** JSON Web Token (JWT), bcrypt
* **Dokumentasi:** OpenAPI 3.0 (`swagger-ui-express`)
* **Deployment:** Vercel (Serverless Functions)

## Daftar Endpoint

### Auth
| Method | Endpoint | Deskripsi | Akses |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Register user baru (role default: `HUNTER`) | Publik |
| `POST` | `/api/auth/login` | Login untuk mendapatkan Access Token & Refresh Token | Publik |
| `POST` | `/api/auth/refresh` | Dapatkan Access Token baru menggunakan Refresh Token | Publik |
| `POST` | `/api/auth/logout` | Logout & hapus Refresh Token dari database | Login |

### Game Series
| Method | Endpoint | Deskripsi | Akses |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/series` | Ambil semua seri game | Publik |
| `GET` | `/api/series/:id` | Ambil detail seri game berdasarkan ID | Publik |
| `POST` | `/api/series` | Tambah seri game baru | ADMIN |
| `PUT` | `/api/series/:id` | Perbarui seri game | ADMIN |
| `DELETE` | `/api/series/:id` | Hapus seri game | ADMIN |

### Monsters
| Method | Endpoint | Deskripsi | Akses |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/monsters` | Ambil semua monster (support `?search=`, `?series_id=`, `?species_type=`) | Publik |
| `GET` | `/api/monsters/:id` | Ambil detail monster berdasarkan ID | Publik |
| `POST` | `/api/monsters` | Tambah monster baru | ADMIN |
| `PUT` | `/api/monsters/:id` | Perbarui data monster | ADMIN |
| `DELETE` | `/api/monsters/:id` | Hapus monster | ADMIN |

### Hunt Loadouts
| Method | Endpoint | Deskripsi | Akses |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/loadouts` | Ambil daftar loadout milik user | Login |
| `GET` | `/api/loadouts/:id` | Ambil detail loadout berdasarkan ID | Login |
| `POST` | `/api/loadouts` | Buat loadout baru | Login |
| `PUT` | `/api/loadouts/:id` | Perbarui loadout | Login |
| `DELETE` | `/api/loadouts/:id` | Hapus loadout | Login |

### Hunt Logs
| Method | Endpoint | Deskripsi | Akses |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/hunt-logs` | Ambil daftar hunt log milik user | Login |
| `GET` | `/api/hunt-logs/:id` | Ambil detail hunt log berdasarkan ID | Login |
| `POST` | `/api/hunt-logs` | Catat hunt log baru | Login |
| `PUT` | `/api/hunt-logs/:id` | Perbarui hunt log | Login |
| `DELETE` | `/api/hunt-logs/:id` | Hapus hunt log | Login |

### Users
| Method | Endpoint | Deskripsi | Akses |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/users/profile` | Lihat profil user yang sedang login | Login |
| `GET` | `/api/users` | Ambil semua user | ADMIN |
| `GET` | `/api/users/:id` | Ambil detail user berdasarkan ID | ADMIN |
| `PUT` | `/api/users/:id` | Perbarui data user | Login |
| `DELETE` | `/api/users/:id` | Hapus user | ADMIN |

### Chatbot
| Method | Endpoint | Deskripsi | Akses |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/chat` | Tanya asisten WyvernDex soal monster, kelemahan, seri game, atau loadout | Publik |

## Cara Menjalankan di Lokal

## Cara Menjalankan di Lokal

1. **Clone repository**
   ```bash
   git clone https://github.com/RanggaAlfarizzy/0059_WyvernDex_PWS.git
   cd 0059_WyvernDex_PWS
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Konfigurasi Environment Variables**
   Buat file `.env` di root folder dan isi sesuai konfigurasi Supabase & JWT kamu:
   ```env
   NODE_ENV=development
   PORT=3000

   DATABASE_URL=postgresql://<user>:<password>@<host>:<port>/<database>
   DIRECT_URL=postgresql://<user>:<password>@<host>:<port>/<database>

   JWT_ACCESS_SECRET=rahasia_access_token_kamu
   JWT_REFRESH_SECRET=rahasia_refresh_token_kamu
   JWT_ACCESS_EXPIRES_IN=15m
   JWT_REFRESH_EXPIRES_IN=7d
   ```

4. **Jalankan server**
   ```bash
   node index.js
   ```
   Akses di `http://localhost:3000`, Swagger UI di `http://localhost:3000/api-docs`, dan Chatbot di `http://localhost:3000/chat.html`.
