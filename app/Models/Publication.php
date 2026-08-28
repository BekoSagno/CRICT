<?php

namespace App\Models;

use App\Traits\Auditable;
use Illuminate\Database\Eloquent\Model;

class Publication extends Model
{
    use Auditable;

    protected $fillable = [
        'title',
        'type',
        'description',
        'file_url',
        'order',
        'is_featured',
        'published_at',
        'is_active',
    ];

    protected $casts = [
        'published_at' => 'datetime',
        'is_featured' => 'boolean',
        'is_active' => 'boolean',
    ];
}
