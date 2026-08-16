<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Invitation extends Model
{
    protected $casts = [
        'registered_at' => 'datetime',
    ];

    protected $fillable = [

    'student_id',

    'token',

    'barcode',

    'qr_code',

    'attendance',

    'registered_at',

    'note',

];
public function student(): BelongsTo
{
    return $this->belongsTo(
        Student::class
    );
}
}