# Revisi #3 — Fix Auth & Fitur Scanner Baru

## ⚠️ WAJIB DIJALANKAN — Ini Penyebab Semua Halaman Gagal Memuat Data

Root cause: `laravel/sanctum` sudah ditambahkan ke kode (`composer.json`, routes, model) di Revisi #1, tapi package-nya **belum pernah benar-benar diinstall**. Jalankan urut dari atas:

```bash
cd backend
composer require laravel/sanctum
php artisan migrate
php artisan db:seed
php artisan serve
```

Lalu **refresh browser dan login ulang** (jangan cuma refresh tanpa login ulang).

Kalau backend kamu jalan lewat XAMPP Apache (bukan `php artisan serve`), cukup jalankan 3 baris pertama saja, lalu pastikan Apache & MySQL di XAMPP Control Panel statusnya running.

---

## ✨ Fitur Baru — Scanner (sesuai referensi repo yang kamu berikan)

1. **Pemilihan kamera spesifik** — kalau di komputer ada lebih dari 1 kamera (misal webcam USB + kamera bawaan laptop), sekarang muncul dropdown untuk pilih mana yang mau dipakai. Sebelumnya sistem selalu otomatis pakai kamera pertama yang terdeteksi, tidak peduli device mana yang dipilih.
2. **Suara "bip"** saat barcode berhasil terdeteksi & valid — dibuat langsung lewat Web Audio API (oscillator), **tanpa file audio eksternal**, jadi tidak menambah beban loading apapun ke aplikasi.

Kedua fitur ini bekerja baik untuk sumber "Kamera" maupun "Barcode Scanner (USB/Bluetooth)" — suara bip berbunyi di manapun barcode valid terdeteksi.

### Catatan soal repo referensi (`ikhsan3adi/absensi-sekolah-qr-code`)

Repo itu pakai stack berbeda total (CodeIgniter 4 + ZXing JS), jadi saya tidak copy kode-nya langsung — saya terapkan ulang fitur & UX-nya ke arsitektur React + Laravel yang sudah kita bangun. Kalau ada bagian LAIN dari repo itu yang masih ingin ditiru, kabari lagi ke saya bagian spesifiknya.

---

## 🔴 Update — Bug Fix: Barcode Asli Selalu Ditolak Saat Scan

**Ini murni kesalahan sistem, bukan kesalahan kamu.** Ditemukan saat kamu coba scan barcode dari halaman Detail Undangan dan gagal terus.

**Penyebab:** Fungsi `isValidBarcode()` di frontend (`barcode.ts`) mengharuskan format token `PK-YYYY-XXXXXX` (6 karakter acak A-Z/0-9) — ini format yang saya tulis di draft ERD awal sebelum lihat kode aslinya. Tapi backend (`InvitationController@store`) ternyata generate token dengan format berbeda: `PK-YYYY-NNNN` (4 digit angka urut, misal `PK-2026-0001`). Akibatnya: **kamera berhasil membaca QR dengan benar, tapi validasi frontend sendiri yang menolaknya** karena formatnya tidak cocok dengan regex yang salah itu.

**Perbaikan:** Regex diganti jadi `/^PK-\d{4}-\d{4,}$/` — sesuai format asli yang benar-benar dipakai backend.

**Tips tambahan kalau masih susah ke-scan:** Screenshot kamu menunjukkan scan dari layar HP yang difoto pakai webcam laptop — ini secara teknis lebih sulit dibanding scan barcode kertas/cetak karena ada glare/pantulan layar. Kalau memungkinkan, coba: (1) redupkan sedikit brightness layar HP, (2) jaga jarak & sudut supaya tidak ada pantulan cahaya di QR, (3) pastikan QR mengisi penuh kotak pemindai.

---

## Verifikasi

Semua file yang diubah sudah dicek dengan `tsc --noEmit` (0 error) dan `esbuild` per file (4 file: sound.service.ts, useBarcodeScanner.ts, ScannerSourceSelector.tsx, ScannerPage.tsx — semua lolos).
