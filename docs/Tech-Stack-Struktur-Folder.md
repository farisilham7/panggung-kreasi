# Tech Stack & Struktur Folder — Panggung Kreasi Attendance System

## 1. Tech Stack Final

| Layer | Teknologi | Fungsi |
|---|---|---|
| Backend / API | **Laravel** (PHP) | Auth, CRUD, validasi barcode, business logic |
| Database | **MySQL** | Penyimpanan data (lihat `ERD-Database-Schema.md`) |
| Frontend | **React.js** | UI (dashboard, scanner, form) |
| Auth API↔SPA | **Laravel Sanctum** | Autentikasi berbasis token/cookie antara React & Laravel |
| Generate Barcode | **simplesoftwareio/simple-qrcode** (Laravel) | Generate QR code dari token |
| Scan Barcode | **html5-qrcode** (React) | Akses kamera browser & baca QR |
| Styling | **Tailwind CSS** (di React) | Styling cepat, responsive |

## 2. Struktur Project (2 Folder Terpisah)

```
panggung-kreasi/
├── backend/                  ← Laravel project (API only)
│   ├── app/
│   │   ├── Models/
│   │   │   ├── User.php
│   │   │   ├── Guardian.php
│   │   │   ├── Student.php
│   │   │   ├── Invitation.php
│   │   │   ├── Attendance.php
│   │   │   └── Note.php
│   │   ├── Http/
│   │   │   ├── Controllers/Api/
│   │   │   │   ├── AuthController.php
│   │   │   │   ├── GuardianController.php
│   │   │   │   ├── StudentController.php
│   │   │   │   ├── InvitationController.php
│   │   │   │   ├── ScanController.php        ← core: validasi token & konfirmasi hadir
│   │   │   │   └── DashboardController.php
│   │   │   └── Requests/                     ← form validation per endpoint
│   │   └── Services/
│   │       └── TokenGeneratorService.php     ← generate token unik barcode
│   ├── database/
│   │   └── migrations/
│   ├── routes/
│   │   └── api.php
│   └── .env
│
└── frontend/                 ← React project (Vite)
    ├── src/
    │   ├── pages/
    │   │   ├── Login.jsx
    │   │   ├── Dashboard.jsx
    │   │   ├── ScanKehadiran.jsx             ← halaman paling kritis (§18 PRD)
    │   │   ├── DataUndangan.jsx
    │   │   ├── DataWaliMurid.jsx
    │   │   ├── RiwayatKehadiran.jsx
    │   │   └── Laporan.jsx
    │   ├── components/
    │   │   ├── layout/
    │   │   │   ├── Sidebar.jsx
    │   │   │   └── Navbar.jsx
    │   │   ├── scanner/
    │   │   │   ├── CameraScanner.jsx
    │   │   │   └── GuestVerificationCard.jsx
    │   │   └── ui/                            ← komponen reusable (Button, Modal, Badge, dll)
    │   ├── services/
    │   │   └── api.js                         ← axios instance + semua call ke Laravel API
    │   ├── hooks/
    │   │   └── useAuth.js
    │   └── App.jsx
    ├── .env
    └── vite.config.js
```

## 3. Kenapa Dipisah jadi 2 Folder (Bukan 1 Repo Monolith)?

- Laravel dan React punya siklus deploy & dependency yang beda (`composer` vs `npm`) — dipisah lebih gampang di-deploy independen.
- Ini juga pola paling umum untuk kombinasi Laravel+React di Indonesia, jadi kalau nyari referensi/tutorial akan lebih mudah ketemu.
- *(Alternatif: pakai Laravel + Inertia.js supaya jadi 1 project saja — tapi ini menambah konsep baru untuk dipelajari, jadi saya tidak rekomendasikan untuk sekarang.)*

## 4. Environment Variables yang Dibutuhkan

**`backend/.env`** (tambahan di luar default Laravel):
```
FRONTEND_URL=http://localhost:5173
SANCTUM_STATEFUL_DOMAINS=localhost:5173
SESSION_DOMAIN=localhost
```

**`frontend/.env`**:
```
VITE_API_URL=http://localhost:8000/api
```

## 5. Urutan Setup Awal (Checklist)

1. `composer create-project laravel/laravel backend`
2. `composer require laravel/sanctum simplesoftwareio/simple-qrcode`
3. Setup `.env` backend (koneksi MySQL)
4. `php artisan migrate` (pakai migration dari `ERD-Database-Schema.md`)
5. `npm create vite@latest frontend -- --template react`
6. `cd frontend && npm install axios react-router-dom html5-qrcode`
7. `npm install -D tailwindcss postcss autoprefixer && npx tailwindcss init -p`
8. Konfigurasi Sanctum untuk SPA (`config/sanctum.php` + middleware `EnsureFrontendRequestsAreStateful`)

## 6. Konvensi Penamaan (Penting untuk Konsistensi Vibe Coding)

- **Backend**: PascalCase untuk Class/Model (`Guardian.php`), camelCase untuk method (`getInvitations()`), snake_case untuk kolom database & route (`/api/data-undangan`).
- **Frontend**: PascalCase untuk nama komponen & file (`ScanKehadiran.jsx`), camelCase untuk function/variable (`handleScanSuccess`).
- **API response**: selalu format konsisten `{ "success": true, "data": {...}, "message": "..." }` — supaya frontend bisa handle response dengan cara yang sama di semua endpoint.

---

*Selanjutnya: `CLAUDE.md` (coding guidelines untuk AI) supaya konvensi di atas otomatis diikuti tiap kali vibe coding.*
