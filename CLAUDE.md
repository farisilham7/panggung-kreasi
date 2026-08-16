# CLAUDE.md — Panggung Kreasi Attendance System

## Konteks Project

Project ini **sudah pernah dikerjakan sebelumnya dan sebagian besar fitur sudah berjalan**, tapi sempat mandek karena perubahan arsitektur di tengah jalan. Akibatnya: struktur folder tidak konsisten, ada fitur yang error, dan migration tidak sinkron dengan database.

**Mode saat ini: AUDIT & RECOVERY** — bukan membangun dari nol. Prioritaskan pemahaman kondisi existing sebelum mengubah apapun.

## Dokumen Acuan (WAJIB dibaca sebelum mengubah kode)

Semua ada di folder `/docs`:
- `PRD.md` — requirement lengkap, scope fitur, business rules
- `ERD-Database-Schema.md` — skema database yang seharusnya (migration + model)
- `Tech-Stack-Struktur-Folder.md` — struktur folder & konvensi penamaan yang seharusnya

## Aturan Kerja

1. **Jangan langsung rewrite/refactor besar.** Diagnosa dulu, laporkan temuan, baru minta konfirmasi sebelum eksekusi perubahan besar.
2. **Setiap menemukan ketidaksesuaian** antara kode aktual vs dokumen acuan di `/docs`, catat dulu — jangan otomatis "diperbaiki" tanpa dikonfirmasi ke saya (Ertee), terutama kalau menyangkut perubahan struktur database atau folder.
3. **Ikuti konvensi penamaan** di `Tech-Stack-Struktur-Folder.md` §6 untuk kode baru — snake_case untuk kolom/route Laravel, PascalCase untuk komponen React.
4. **Jangan hapus kode/file** tanpa konfirmasi, meskipun terlihat seperti "sisa arsitektur lama" — bisa jadi masih dipakai di tempat lain yang belum ketahuan.
5. **Setelah perubahan pada backend (migration/model), selalu jalankan** `php artisan migrate:status` untuk verifikasi sebelum lanjut.

## Gaya Komunikasi

- Jelaskan temuan/perubahan dalam Bahasa Indonesia, santai, to the point.
- Kalau ada ambiguitas (misalnya 2 kemungkinan penyebab bug), tanyakan dulu, jangan asumsi sendiri.
- Ringkasan di awal, action items di akhir setiap laporan audit.

## Struktur Project

```
panggung-kreasi/
├── docs/                  ← dokumen acuan (PRD, ERD, tech stack)
├── backend/               ← Laravel (API)
└── frontend/              ← React (Vite)
```

## Belum Diketahui (isi setelah audit pertama)

- [ ] Fitur mana saja dari PRD §6 yang sudah 100% jalan
- [ ] Fitur mana yang error, dan penyebabnya
- [ ] Apakah migration di kode sudah reflect struktur database aktual
- [ ] Sisa kode/folder dari arsitektur lama yang sudah terkonfirmasi aman dihapus
