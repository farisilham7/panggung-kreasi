<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasOne;

class Student extends Model
{
    use HasFactory;

    protected $fillable = [

        'guardian_id',

        'name',

        'nis',

        'class_name',

    ];

    protected $casts = [

        'created_at' => 'datetime',

        'updated_at' => 'datetime',

    ];

    /**
     * Student belongs to one Guardian.
     */
    public function guardian(): BelongsTo
    {
        return $this->belongsTo(
            Guardian::class
        );
    }
    public function invitation(): HasOne
{
    return $this->hasOne(
        Invitation::class
    );
}
}