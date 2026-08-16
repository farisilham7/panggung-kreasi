# Fix Report — Panggung Kreasi Attendance System

**Acuan:** `AUDIT-REPORT.md` + PRD v1.0
**Status:** Prioritas 1 & 2 (arsitektur Guardian + form Undangan) **selesai**. Prioritas 6 (Auth) **belum** — lihat §4.

---

## 1. Apa yang Sudah Diperbaiki

### Backend (Laravel)

| File | Perubahan |
|---|---|
| `database/migrations/2026_08_07_000010_...php` **(baru)** | Hapus kolom `student_name`, `attendance`, `invitation_code` dari `guardians` |
| `app/Models/Guardian.php` | `fillable` disederhanakan jadi `name`, `phone`, `address` |
| `app/Http/Controllers/GuardianController.php` | Hapus logic generate `invitation_code` sendiri; hanya kelola data wali murni |
| `app/Http/Requests/StoreGuardianRequest.php` & `UpdateGuardianRequest.php` | Validasi disesuaikan: `name`, `phone`, `address` (address kini wajib) |
| `app/Http/Resources/GuardianResource.php` | Output API disederhanakan, tanpa field lama |
| `routes/api.php` | Hapus duplikasi route; endpoint scan dipindah ke `/invitations/scan/{barcode}` supaya tidak bentrok dengan `apiResource` |

### Frontend (React)

| File | Perubahan |
|---|---|
| `features/guardians/types/guardian.types.ts` | `Guardian` type disederhanakan (`name`, `phone`, `address`) |
| `api/guardians.api.ts` | Mapper & payload disesuaikan ke field baru |
| `features/guardians/hooks/useGuardianForm.ts` | Form jadi `name`, `phone`, `address` |
| `features/guardians/components/GuardianModal.tsx` | Field "Nama Murid" & "Status Kehadiran" diganti jadi "Alamat" |
| `features/guardians/hooks/useGuardians.ts` | Filter status kehadiran dihapus (tidak relevan lagi), search tetap ada |
| `features/guardians/components/GuardianToolbar.tsx` | Dropdown filter status dihapus |
| `features/guardians/pages/GuardiansPage.tsx` | Disesuaikan dengan hook yang sudah disederhanakan |
| `features/guardians/components/GuardianTable.tsx` | Kolom "Murid"/"Token"/"Status" diganti "Alamat" |
| `features/guardians/components/GuardianDetailModal.tsx` | Detail item disesuaikan |
| `features/students/hooks/useStudentForm.ts` | `guardianName` (teks bebas) → `guardianId` (pilih dari data asli) |
| `features/students/components/StudentModal.tsx` | Input teks jadi `<select>` dropdown wali (fetch dari API), field "Status Kehadiran" dihapus |
| `api/students.api.ts` | Kirim `guardian_id` langsung, hapus hack `resolveGuardianId` |
| `features/invitations/hooks/useInvitationForm.ts` | `guardianName`+`studentName` (teks bebas) → `studentId` (pilih dari data asli) |
| `features/invitations/components/InvitationModal.tsx` | Input teks jadi `<select>` dropdown murid (fetch dari API) |
| `features/invitations/types/invitation.types.ts` | Tambah field `studentId` |
| `api/invitations.api.ts` | Kirim `student_id` langsung ke backend |
| `features/invitations/services/invitation.api.ts` | Endpoint scan diperbarui ke `/invitations/scan/{barcode}` |
| `features/invitations/hooks/useInvitations.ts` | Disesuaikan dengan payload `studentId` |

**Verifikasi yang sudah dilakukan:** `npx tsc --noEmit` di frontend — **lolos tanpa error** (hanya 1 warning konfigurasi lama yang tidak terkait perubahan ini). Backend tidak bisa di-lint di sandbox ini (PHP tidak tersedia), jadi **wajib** dites manual (lihat §3).

## 2. Alur yang Sekarang Benar (Sesuai PRD)

```
1. Tambah data Wali (nama, HP, alamat)         → halaman "Data Wali"
2. Tambah data Murid, PILIH wali dari dropdown  → halaman "Data Murid"
3. Buat Undangan, PILIH murid dari dropdown     → halaman "Data Undangan"
   → sistem generate token + QR code otomatis
4. Hari-H: Scanner baca QR → tampilkan info     → verifikasi → konfirmasi hadir
```

Tidak ada lagi input manual "nama wali"/"nama murid" sebagai teks bebas di form manapun — semua pakai relasi data asli.

## 3. WAJIB Dites Manual Sebelum Dipakai

Saya tidak bisa menjalankan Laravel/MySQL/npm run dev di sandbox ini, jadi langkah berikut **wajib** kamu jalankan sendiri:

```bash
# Backend
cd backend
php artisan migrate        # jalankan migration baru (hapus kolom lama)
php artisan serve

# Frontend
cd frontend
npm run dev
```

Lalu tes manual sesuai `TESTING-CHECKLIST.md` (file terpisah, lihat di bawah).

## 4. Update — Autentikasi (Login) Sudah Diimplementasikan

**FR-01 selesai.** Detail lengkap ada di `AUTH-IMPLEMENTATION.md` (file terpisah).

- Login pakai Laravel Sanctum (Bearer token, bukan cookie-session) — pilihan ini supaya tidak perlu konfigurasi CORS/cookie-domain yang rawan error di setup lokal (XAMPP + Vite beda port).
- Semua route API (kecuali `/login` dan `/health`) sekarang **wajib login**.
- Akun default: lihat `AUTH-IMPLEMENTATION.md`.
- **Bonus fix:** `GuardianFactory.php` ternyata masih pakai kolom lama (`student_name`, `attendance`, `invitation_code`) yang sudah dihapus dari migration — kalau tidak diperbaiki, `php artisan db:seed` akan error. Sudah diperbaiki sekalian.

## 5. Yang Masih Di Luar Scope

- Pembersihan file API kosong (`features/guardians/api/guardians.api.ts`, dll) — aman dihapus manual kapan saja, tidak mengganggu jalannya aplikasi.
- Role/permission granular (admin vs petugas) — PRD menyebut ini sebagai Future Development, bukan MVP.
