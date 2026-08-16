# Revisi #4 — Fix Waktu Registrasi, Catatan, & Scanner (Halaman Vital)

Tidak ada langkah `composer require` baru kali ini — cukup replace file & **restart `php artisan serve`** (karena ada perubahan di Model & Controller backend).

## 1-2. ✅ Waktu Registrasi & Catatan kosong

**Penyebab (bug beneran, dikonfirmasi dari kode):** Model `Invitation.php` tidak punya `$casts` untuk `registered_at`. Efeknya: begitu data diambil ULANG dari database (misalnya buka halaman Kehadiran setelah scan, bukan langsung dari hasil scan itu sendiri), Laravel gagal format tanggalnya dan diam-diam jadi `null` — makanya kelihatan "-" padahal di database datanya sebenarnya sudah tersimpan benar.

**Perbaikan:** Tambah `protected $casts = ['registered_at' => 'datetime'];` di model.

**Soal Catatan** — ternyata ini bukan cuma bug tampilan, tapi memang **fitur yang belum pernah dibangun** (PRD menyebutnya sebagai "panitia dapat menambahkan catatan bila perlu"). Sekarang sudah ditambahkan: saat konfirmasi kehadiran di halaman Scanner, muncul kolom "Catatan (opsional)" sebelum tombol konfirmasi.

## 3. ✅ Scanner tidak bisa baca QR dari layar HP (PALING PENTING)

Karena barcode akan dikirim via WhatsApp dan di-scan langsung dari layar HP (bukan kertas cetak), ini memang skenario yang secara teknis lebih menantang buat kamera: ada pantulan cahaya (glare), refresh rate layar HP bisa bikin pola aneh (moiré) waktu difoto kamera lain, dan jarak/fokus sering berubah-ubah saat dipegang tangan.

**Perbaikan (murni di file konfigurasi scanner — `barcode.service.ts` — tidak menyentuh arsitektur/struktur lain sama sekali):**

| Sebelum | Sesudah | Kenapa membantu |
|---|---|---|
| Kotak pemindai persegi panjang lebar (80% x 55%) | Kotak persegi (proporsional 70% sisi terpendek) | QR selalu persegi — kotak persegi panjang bikin user salah membingkai |
| Resolusi kamera default (kadang rendah) | Diminta resolusi tinggi (1920x1080 ideal) | Detail QR lebih jelas terbaca meski ada sedikit glare |
| Fokus kamera sekali di awal | Autofocus terus-menerus (`focusMode: continuous`) | Tetap fokus meski jarak HP berubah-ubah saat dipegang |
| Decoder JS murni (zxing bawaan library) | Prioritaskan `BarcodeDetector` API bawaan browser (Chrome/Edge) kalau didukung, fallback ke decoder lama kalau tidak | API native browser jauh lebih akurat & cepat untuk kondisi sulit seperti scan dari layar |
| FPS 10 | FPS 15 | Deteksi lebih responsif |

**Catatan jujur:** Perbaikan ini signifikan menaikkan peluang berhasil, tapi kualitas hasil akhir tetap bergantung sedikit pada kondisi fisik (kecerahan layar HP, jarak, kestabilan tangan). Kalau setelah update ini masih terasa sulit di kondisi tertentu, kabari saya — saya bisa tambahkan lagi mis. tombol zoom/senter (torch) di scanner.

---

## Cara Update

Cukup extract ulang zip, replace file yang berubah, lalu:

```bash
# Backend — restart supaya perubahan Model & Controller kebaca
php artisan serve
```

Tidak perlu migrate/seed/composer apapun untuk revisi ini.

## Verifikasi

Semua file frontend yang diubah (4 file) sudah dicek `esbuild` — lolos. File backend (2 file) sudah dicek keseimbangan sintaks manual (php tidak tersedia di sandbox saya).
