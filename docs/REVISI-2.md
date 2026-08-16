# Revisi #2 — Perbaikan Berdasarkan Testing Manual

Tanggal: 9 Agustus 2026. Berikut 6 temuan dari testing manual dan status perbaikannya.

## 1. ✅ Error "Rendered more hooks" saat klik Detail Undangan

**Penyebab:** `InvitationDetailModal.tsx` memanggil `useRef()` **setelah** ada kondisi `if (!invitation) return null` — ini melanggar Rules of Hooks React (semua hook wajib dipanggil di urutan yang sama setiap render, tidak boleh ada return sebelum hook selesai dipanggil semua).

**Perbaikan:** `useRef` dipindah ke atas, sebelum early return.

## 2. ✅ Tabel Dashboard masih data dummy

**Penyebab:** `DashboardPage.tsx` punya tabel "Registrasi Terbaru" dengan data hardcode (Ahmad Fauzi, Siti Rahma, dst) — bukan dari API.

**Perbaikan:** Diganti pakai data asli (5 undangan terbaru), dengan search & filter status yang benar-benar berfungsi. **Arsitektur tidak berubah** — cuma reuse hook `useAttendanceHistory` yang sudah ada dari modul Kehadiran.

## 3. ✅ "Belum ada data" + tombol "Tambah Data" yang aneh, filter "Admin"

**Penyebab:** Ternyata ini bagian dari **komponen yang sama** dengan poin #2 (`DashboardPage.tsx`) — ada `EmptyState` dan `DataTable` dummy yang render **bersamaan** (tidak ada kondisi if/else di antara keduanya), plus 4 `FilterChip` yang tidak fungsional (termasuk chip "Admin" yang tidak relevan sama sekali dengan status kehadiran).

**Perbaikan:** Dirapikan jadi satu alur kondisional yang benar: EmptyState **hanya** muncul kalau data kosong, tabel **hanya** muncul kalau ada data. Filter disederhanakan jadi 4 status yang valid (Semua/Hadir/Menunggu/Ditolak), "Admin" dihapus.

## 4. ✅ Export PDF/Excel/Print di Laporan

Sebelumnya tombol Export sengaja saya disable karena dianggap "Future Development" di PRD. Karena kamu konfirmasi ini boleh dikerjakan sekarang — sudah diimplementasikan pakai library yang **sudah terinstall** di project (`jspdf` sudah dipakai untuk kartu undangan, jadi tidak nambah dependency baru):

- **Excel** → generate file `.csv` (format yang Excel buka native, tanpa perlu library tambahan seperti SheetJS)
- **PDF** → pakai `jsPDF` yang sudah ada
- **Cetak** → `window.print()` native browser, sama seperti pola cetak kartu undangan yang sudah ada

Data yang di-export mengikuti filter/pencarian yang sedang aktif di halaman Laporan.

## 5. ✅ Preview Scanner tidak sesuai sumber yang dipilih

**Penyebab (bug utama):** Fungsi `start()` di `useBarcodeScanner.ts` **selalu** menjalankan kode akses kamera, **mengabaikan total** pilihan `source` — jadi apapun yang dipilih (Webcam/Barcode Scanner/Kamera HP), yang jalan selalu kamera laptop.

**Perbaikan (sesuai saranmu — disederhanakan jadi yang benar-benar dipakai):**
- Sumber sekarang cuma 2: **Kamera** (mencakup webcam USB & kamera bawaan laptop — device browser tidak membedakan keduanya, keduanya sama-sama "kamera" dari sisi kode) dan **Barcode Scanner (USB/Bluetooth)**. "Kamera HP" dihapus karena memang tidak dipakai.
- **Kamera** → preview video seperti biasa (tidak berubah).
- **Barcode Scanner** → preview-nya **BUKAN video**, tapi kolom input teks yang auto-focus. Ini sesuai cara kerja device barcode scanner USB/Bluetooth yang sebenarnya — perangkat itu bekerja sebagai *keyboard emulator* (dia "mengetik" hasil scan + Enter), bukan kamera. Jadi secara teknis memang tidak pernah butuh akses kamera sama sekali.

## 6. ✅ Tombol Detail Data Murid tidak berfungsi

**Penyebab:** `onDetail={(student) => console.log("Detail", student)}` — cuma `console.log`, tidak ada modal sama sekali. Belum pernah ada `StudentDetailModal.tsx` dibuat.

**Perbaikan:** Dibuat `StudentDetailModal.tsx` (mengikuti pola `GuardianDetailModal.tsx` yang sudah ada), plus `useStudentModal.ts` ditambah state `isDetailOpen`/`openDetail`/`closeDetail`.

**Bonus temuan sambil memperbaiki ini:** `StudentsPage.tsx` punya bug yang sama persis dengan `useDashboard.ts` sebelumnya — blok `if (loading)` dan `if (error)` diletakkan **setelah** `return`, jadi dead code (loading/error state tidak pernah tampil). Sudah diperbaiki sekalian.

---

Semua file yang diubah sudah diverifikasi dengan `tsc --noEmit` (seluruh project, 0 error) dan `esbuild` per file (13 file, semua lolos).
