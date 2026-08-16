# Audit Report — Panggung Kreasi Attendance System

**Tanggal audit:** 7 Agustus 2026
**Metode:** Baca langsung source code backend (Laravel) & frontend (React), dibandingkan dengan PRD/ERD acuan.

---

## 🎯 Temuan Utama (TL;DR)

Project ini punya **2 arsitektur data yang berjalan paralel dan tidak saling terhubung**:

1. **Arsitektur lama**: `Guardian` sebagai tabel flat (1 wali = 1 baris, dengan kolom `student_name`, `attendance`, `invitation_code` langsung di situ)
2. **Arsitektur baru**: `Guardian` → punya banyak `Student` → tiap `Student` punya 1 `Invitation` (dengan `token`/`barcode`/`qr_code`/`attendance`/`note`)

Masalahnya: **halaman "Data Wali" di frontend masih 100% pakai arsitektur lama**, sementara **Scanner, Data Undangan, dan Dashboard sudah pakai arsitektur baru**. Akibatnya, wali yang didaftarkan lewat halaman Data Wali **tidak akan pernah punya barcode yang bisa di-scan** — dua fitur ini buta satu sama lain.

---

## 🔴 Kritis — Wajib Diperbaiki Duluan

### 1. Dua arsitektur data paralel yang tidak terhubung

**Bukti di backend** — `Guardian.php` masih fillable kolom lama:
```php
protected $fillable = ['name', 'student_name', 'phone', 'attendance', 'address', 'invitation_code'];
```
`GuardianController@store` generate kode undangannya sendiri secara terpisah dari sistem token di `InvitationController`:
```php
'invitation_code' => 'PK-2026-' . str_pad((Guardian::count() + 1), 4, '0', STR_PAD_LEFT),
```

**Bukti di frontend** — `useGuardians.ts` (dipakai halaman "Data Wali") import dari `src/api/guardians.api.ts`, yang mapping ke field-field lama (`studentName`, `invitationCode` langsung di guardian) — bukan ke `Student`/`Invitation` yang baru.

**Dampak:** Panitia input data wali via halaman "Data Wali" → data masuk ke `guardians` table dengan `invitation_code` palsu → tidak pernah membuat record `Student` & `Invitation` asli → **tidak ada barcode/QR asli yang bisa dicetak & di-scan** untuk wali tersebut.

### 2. Form "Tambah Murid" pasti gagal disubmit

Backend (`StoreStudentRequest.php`) mewajibkan:
```php
'guardian_id' => ['required', 'exists:guardians,id'],  // FK integer
'name', 'nis', 'class_name'
```

Frontend (`useStudentForm.ts`) malah kirim:
```ts
interface StudentFormData {
  guardianName: string;   // ← harusnya guardian_id (pilih dari dropdown, bukan ketik nama)
  name: string;
  nis: string;
  className: string;      // ← beda nama sama class_name di backend
  attendance: "Hadir" | "Menunggu" | "Ditolak";  // ← field ini bahkan tidak ada di tabel students
}
```
**Dampak:** setiap kali submit form "Tambah Murid", request akan ditolak backend (422 validation error) karena `guardian_id` tidak pernah dikirim.

---

## 🟡 Perlu Diperbaiki

### 3. Routing di `routes/api.php` duplikat & saling tabrak

- `/invitations/{barcode}` (GET) didefinisikan **2 kali**
- `/invitations` (GET) didefinisikan **2 kali**
- Di baris paling bawah ada `Route::apiResource('invitations', InvitationController::class)` yang otomatis generate route `GET/POST/PUT/DELETE /invitations` & `/invitations/{invitation}` — ini **bentrok** dengan route manual yang sudah didefinisikan duluan. Laravel pakai route yang match pertama, jadi sebagian route dari `apiResource` ini efektif tidak akan pernah terpanggil.

### 4. File API di frontend terduplikasi (sisa refactor)

Ditemukan beberapa file kosong/setengah jalan, sisa dari proses migrasi arsitektur lama→baru yang belum dibersihkan:
- `src/features/guardians/api/guardians.api.ts` → **kosong (0 baris)**
- `src/features/guardians/services/guardian.service.ts` → **kosong (0 baris)**
- `src/api/invitation.api.ts` (2 baris) vs `src/api/invitations.api.ts` (141 baris) vs `src/features/invitations/services/invitation.api.ts` (24 baris) — 3 file untuk 1 resource yang sama, belum saya cek satu-satu mana yang benar-benar dipakai.

### 5. Struktur data menyimpang dari ERD (bukan bug, tapi perlu disinkronkan)

Attendance & catatan disimpan langsung sebagai kolom di tabel `invitations` (`attendance`, `note`), **bukan** tabel terpisah `attendance` & `notes` seperti draft ERD kita sebelumnya. Ini valid sebagai simplifikasi MVP, tapi artinya **dokumen ERD kita yang perlu disesuaikan mengikuti kode yang sudah ada** — bukan sebaliknya.

---

## 🟢 Belum Ada (Missing, Bukan Bug)

### 6. Fitur Login/Autentikasi belum diimplementasikan

Tabel `users` sudah ada (default Laravel), tapi tidak ada `AuthController`, tidak ada route `/login` di `api.php`. Ini konsisten dengan cerita "project belum selesai" — bukan sesuatu yang rusak, tapi FR-01 di PRD belum terpenuhi.

---

## 📋 Rekomendasi Urutan Perbaikan

| Prioritas | Item | Alasan |
|---|---|---|
| 1 | Satukan arsitektur Guardian — hapus field lama (`student_name`, `attendance`, `invitation_code`) dari `guardians` table, migrasikan halaman "Data Wali" untuk pakai `Student`+`Invitation` | Ini akar masalah, semua fitur lain bergantung ke sini |
| 2 | Perbaiki form "Tambah Murid" — ganti `guardianName` jadi dropdown `guardian_id`, hapus field `attendance`, samakan `className`→`class_name` | Fitur ini secara teknis 100% rusak saat ini |
| 3 | Bersihkan `routes/api.php` — hapus duplikasi, taruh `apiResource` di atas lalu override manual di bawahnya (atau sebaliknya, jangan campur) | Mencegah bug tersembunyi di masa depan |
| 4 | Hapus file API frontend yang kosong/duplikat, pastikan 1 resource = 1 file API | Supaya vibe coding ke depan tidak makin bingung |
| 5 | Update `ERD-Database-Schema.md` supaya sesuai kode aktual | Dokumen harus jadi acuan yang benar |
| 6 | Implementasi Auth (login) | Fitur yang memang belum dikerjakan |
