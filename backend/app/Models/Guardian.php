<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Guardian extends Model
{
    use HasFactory;

    protected $fillable = [

'name',

'phone',

'address',

];

    protected $casts = [

        'created_at' => 'datetime',

        'updated_at' => 'datetime',

    ];

    public function students(): HasMany
    {
        return $this->hasMany(
            Student::class
        );
    }
}