# Implementasi Autentikasi (FR-01)

## Cara Kerja

- Login berbasis **Bearer token** (Laravel Sanctum Personal Access Tokens) — **bukan** cookie/session.
- Kenapa bukan cookie-session (Sanctum SPA mode)? Karena itu butuh setup CORS + `SESSION_DOMAIN` + `SANCTUM_STATEFUL_DOMAINS` yang presisi, dan gampang salah kalau backend & frontend jalan di port berbeda (XAMPP `:8000` vs Vite `:5173`) — sering jadi sumber error susah dilacak untuk setup lokal. Bearer token jauh lebih simpel: tinggal kirim header `Authorization: Bearer <token>`, tidak butuh config CORS tambahan sama sekali.
- Alur: `POST /api/login` → dapat token → token disimpan di `localStorage` browser → tiap request API berikutnya otomatis menyisipkan token itu di header (lihat `src/api/api.ts`).
- Kalau token invalid/expired, backend balas `401` → frontend otomatis hapus token & lempar ke halaman login (tidak perlu logout manual).

## Setup yang WAJIB Dijalankan

```bash
cd backend
composer require laravel/sanctum   # install package (belum ke-install otomatis)
php artisan migrate                # bikin tabel personal_access_tokens
php artisan db:seed                # bikin akun panitia default
php artisan serve
```

```bash
cd frontend
npm run dev
```

## Akun Default (dari `UserSeeder.php`)

| Email | Password |
|---|---|
| `admin@panggungkreasi.id` | `panggungkreasi2026` |

**Ganti password ini** sebelum dipakai di acara sungguhan — caranya lewat `php artisan tinker` lalu:
```php
$user = App\Models\User::where('email', 'admin@panggungkreasi.id')->first();
$user->password = Hash::make('password-baru-kamu');
$user->save();
```
(Belum ada halaman "Ganti Password" di UI — itu di luar scope FR-01, bisa jadi pengembangan lanjutan.)

## Route yang Sekarang Dilindungi Login

Semua route API **kecuali** `/login` dan `/health` sekarang wajib menyertakan token yang valid — termasuk Data Wali, Data Murid, Data Undangan, Scanner, Dashboard, Kehadiran, dan Laporan. Kalau kamu test API langsung lewat Postman/Insomnia (bukan lewat frontend), jangan lupa set header `Authorization: Bearer <token-hasil-login>`.

## Yang Perlu Ditambahkan ke Testing Checklist

- [ ] Buka `http://localhost:5173/` — muncul halaman Login (bukan langsung dashboard)
- [ ] Login pakai akun di atas — berhasil masuk ke Dashboard
- [ ] Coba akses `http://localhost:5173/dashboard` langsung tanpa login (buka di tab baru/incognito) — otomatis dilempar balik ke halaman Login
- [ ] Login salah password — muncul pesan error, tidak masuk
- [ ] Setelah login, buka menu **Pengaturan** — nama & email yang tampil sesuai akun yang dipakai login (bukan lagi teks statis)
- [ ] Klik tombol **Keluar** di Pengaturan — berhasil logout, dilempar ke halaman Login, dan sidebar/menu lain tidak bisa diakses lagi sampai login ulang
