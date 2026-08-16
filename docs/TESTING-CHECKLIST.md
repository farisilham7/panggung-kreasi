# Testing Checklist — Setelah Perbaikan

Jalankan urut dari atas ke bawah. Kalau ada yang gagal, catat di kolom "Hasil" dan laporkan balik.

## Setup

- [ ] `cd backend && composer require laravel/sanctum` berhasil
- [ ] `php artisan migrate` berhasil tanpa error
- [ ] `php artisan db:seed` berhasil (bikin akun panitia default — lihat `AUTH-IMPLEMENTATION.md`)
- [ ] `php artisan serve` jalan normal di `http://localhost:8000`
- [ ] `cd frontend && npm run dev` jalan normal di `http://localhost:5173`

## Login (FR-01) — WAJIB dites paling awal, karena semua fitur di bawah sekarang butuh login

- [ ] Buka `http://localhost:5173/` — muncul halaman Login
- [ ] Login pakai `admin@panggungkreasi.id` / `panggungkreasi2026` — berhasil masuk
- [ ] Buka tab baru/incognito, akses `/dashboard` langsung tanpa login — dilempar balik ke Login
- [ ] Login dengan password salah — muncul pesan error
- [ ] Menu Pengaturan menampilkan nama & email sesuai akun yang login
- [ ] Tombol "Keluar" di Pengaturan berhasil logout & kembali ke halaman Login

## Data Wali (Guardian)

- [ ] Buka halaman "Data Wali" — tidak error, tabel tampil (kosong kalau data lama sudah kehapus lewat migration)
- [ ] Klik "Tambah Wali" — form yang muncul: Nama Wali, Alamat, Nomor HP (**tidak ada** lagi "Nama Murid"/"Status Kehadiran")
- [ ] Submit dengan data valid — **berhasil tersimpan**, muncul di tabel
- [ ] Coba submit dengan Alamat kosong — muncul pesan error validasi

## Data Murid (Student)

- [ ] Buka halaman "Data Murid" — tidak error
- [ ] Klik "Tambah Murid" — field "Wali" sekarang berupa **dropdown**, bukan kotak teks
- [ ] Dropdown berisi wali yang barusan dibuat di langkah sebelumnya
- [ ] Submit dengan memilih wali dari dropdown — **berhasil tersimpan** (sebelumnya ini SELALU GAGAL — ini yang paling penting untuk dites)
- [ ] Coba submit tanpa pilih wali — muncul pesan error "Wali wajib dipilih"

## Data Undangan (Invitation)

- [ ] Buka halaman "Data Undangan" — tidak error
- [ ] Klik "Tambah Undangan" — field yang muncul: dropdown "Murid" (bukan 2 kotak teks nama wali & nama murid)
- [ ] Dropdown menampilkan murid yang barusan dibuat, format "Nama Murid — Nama Wali"
- [ ] Submit — **berhasil tersimpan**, dan ada **QR code otomatis ter-generate**
- [ ] Buka detail undangan, pastikan QR code bisa ditampilkan/didownload

## Scanner (paling kritis, ini inti dari sistem)

- [ ] Buka halaman "Scanner Barcode"
- [ ] Scan/upload QR code dari undangan yang baru dibuat
- [ ] Muncul kartu preview info wali & murid (**sebelum** dikonfirmasi — jangan langsung ter-absen)
- [ ] Klik "Konfirmasi Hadir" — status berubah jadi Hadir
- [ ] Scan barcode YANG SAMA lagi — sistem menolak / muncul pesan "sudah pernah absen" (BR-07 di PRD, cek ini penting)
- [ ] Scan barcode yang TIDAK ADA di database — muncul pesan "Barcode Tidak Valid" / "Undangan tidak ditemukan"

## Dashboard

- [ ] Buka halaman Dashboard
- [ ] Angka statistik (jumlah undangan, jumlah hadir) sesuai dengan data yang baru dites
- [ ] Setelah scan & konfirmasi kehadiran di langkah Scanner, dashboard ter-update (boleh refresh manual kalau belum realtime)

## Kalau Semua di Atas Lolos

Berarti alur inti PRD (§10 Core User Flow) sudah berjalan sesuai rencana dari ujung ke ujung: **Data Wali → Data Murid → Data Undangan → Scan → Konfirmasi → Dashboard**.

Langkah selanjutnya yang disarankan: implementasi Login (lihat `FIX-REPORT.md` §4).
