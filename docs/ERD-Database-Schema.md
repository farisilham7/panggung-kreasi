# ERD & Database Schema — Panggung Kreasi Attendance System

**Acuan:** PRD v1.0 (token-based barcode architecture)
**Stack:** Laravel + MySQL (Eloquent ORM)

---

## 1. Ringkasan Entitas

| Entitas | Fungsi |
|---|---|
| `users` | Akun panitia (login, siapa yang scan) |
| `guardians` | Data wali murid |
| `students` | Data murid, terhubung ke wali |
| `invitations` | Data undangan — 1 undangan = 1 token/barcode unik |
| `attendance` | Catatan kehadiran hasil scan (1 undangan → maks. 1 record) |
| `notes` | Catatan tambahan panitia terkait 1 kehadiran |

Relasi utama: **1 wali bisa punya banyak murid & banyak undangan** → **1 undangan menghasilkan maks. 1 kehadiran** → **1 kehadiran bisa punya banyak catatan**.

## 2. Detail Skema (Laravel Migration)

Jalankan `php artisan make:migration` untuk masing-masing berikut ini (urutan penting, karena ada foreign key):

```php
// database/migrations/xxxx_create_users_table.php
Schema::create('users', function (Blueprint $table) {
    $table->uuid('id')->primary();
    $table->string('nama');
    $table->string('email')->unique();
    $table->string('password'); // otomatis di-hash oleh Laravel
    $table->enum('role', ['admin', 'panitia'])->default('panitia');
    $table->timestamps();
});

// database/migrations/xxxx_create_guardians_table.php
Schema::create('guardians', function (Blueprint $table) {
    $table->uuid('id')->primary();
    $table->string('nama_wali');
    $table->text('alamat');
    $table->string('no_hp');
    $table->timestamps();
});

// database/migrations/xxxx_create_students_table.php
Schema::create('students', function (Blueprint $table) {
    $table->uuid('id')->primary();
    $table->foreignUuid('guardian_id')->constrained('guardians')->cascadeOnDelete();
    $table->string('nama_murid');
    $table->string('kelas')->nullable();
    $table->timestamps();
});

// database/migrations/xxxx_create_invitations_table.php
Schema::create('invitations', function (Blueprint $table) {
    $table->uuid('id')->primary();
    $table->foreignUuid('guardian_id')->constrained('guardians');
    $table->foreignUuid('student_id')->constrained('students');
    $table->string('token')->unique(); // contoh: PK-2026-A8F21X — inilah isi barcode
    $table->enum('status', ['BELUM_HADIR', 'HADIR'])->default('BELUM_HADIR');
    $table->timestamps();

    $table->index('token'); // wajib, ini yang di-query tiap kali scan
});

// database/migrations/xxxx_create_attendance_table.php
Schema::create('attendance', function (Blueprint $table) {
    $table->uuid('id')->primary();
    $table->foreignUuid('invitation_id')->unique()->constrained('invitations'); // unique = cegah kehadiran ganda
    $table->foreignUuid('scanned_by')->constrained('users');
    $table->timestamp('checked_in_at')->useCurrent();
    $table->timestamps();
});

// database/migrations/xxxx_create_notes_table.php
Schema::create('notes', function (Blueprint $table) {
    $table->uuid('id')->primary();
    $table->foreignUuid('attendance_id')->constrained('attendance')->cascadeOnDelete();
    $table->text('isi_catatan');
    $table->timestamps();
});
```

**Eloquent Model (relasi):**

```php
// app/Models/Guardian.php
class Guardian extends Model {
    public function students() { return $this->hasMany(Student::class); }
    public function invitations() { return $this->hasMany(Invitation::class); }
}

// app/Models/Student.php
class Student extends Model {
    public function guardian() { return $this->belongsTo(Guardian::class); }
}

// app/Models/Invitation.php
class Invitation extends Model {
    public function guardian() { return $this->belongsTo(Guardian::class); }
    public function student() { return $this->belongsTo(Student::class); }
    public function attendance() { return $this->hasOne(Attendance::class); }
}

// app/Models/Attendance.php
class Attendance extends Model {
    public function invitation() { return $this->belongsTo(Invitation::class); }
    public function scannedBy() { return $this->belongsTo(User::class, 'scanned_by'); }
    public function notes() { return $this->hasMany(Note::class); }
}

// app/Models/Note.php
class Note extends Model {
    public function attendance() { return $this->belongsTo(Attendance::class); }
}
```

*Catatan: karena pakai UUID sebagai primary key (bukan auto-increment default Laravel), tambahkan trait `HasUuids` di tiap model (`use Illuminate\Database\Eloquent\Concerns\HasUuids;`).*

## 3. Catatan Teknis Penting

- **`invitations.token` harus `unique()`** — ini kolom yang dipakai untuk lookup saat scan (§FR-08 di PRD). Sudah ditambahkan index karena akan sering di-query dan harus cepat.
- **`attendance.invitation_id` juga `unique()`** — ini yang secara teknis mengimplementasikan BR-07 (satu undangan tidak boleh generate 2 kehadiran). Kalau ada percobaan insert kedua, database akan reject otomatis lewat exception `QueryException` (bukan cuma dicek di kode PHP).
- **Status di `invitations`, bukan hitung dari ada/tidaknya `attendance`** — supaya query dashboard (jumlah hadir/belum) tetap cepat tanpa perlu JOIN besar. Tapi tetap harus disinkronkan: begitu record `attendance` dibuat, `invitations.status` diupdate jadi `"HADIR"` dalam 1 `DB::transaction()`.
- **Token generation**: sebaiknya gabungan prefix event + random string (contoh: `PK-2026-` + 6 karakter acak base32 via `Str::random()`), supaya tidak gampang ditebak orang lain (hindari sekadar auto-increment angka 1,2,3...).
- **`guardians.no_hp`** disimpan sebagai `string()`, bukan `integer()` — supaya angka `0` di depan nomor HP Indonesia tidak hilang.

## 4. Yang Belum Termasuk (bisa menyusul)

- Soft delete (`softDeletes()` — tinggal tambah `$table->softDeletes()` di migration) — kalau butuh data yang dihapus tetap bisa direcover.
- Audit log terpisah (siapa mengubah data apa, kapan) — disebut di §23 Future Development PRD.
- Multi-event support — sengaja tidak dibuat karena scope MVP cuma 1 event.
