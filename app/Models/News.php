<?php

namespace App\Models;

use App\Traits\Auditable;
use Illuminate\Database\Eloquent\Model;

class News extends Model
{
    use Auditable;

    protected $fillable = [
        'title',
        'excerpt',
        'content',
        'image_url',
        'category',
        'published_at',
        'order',
        'is_active',
        'is_featured',
    ];

    protected $casts = [
        'published_at' => 'datetime',
        'is_active' => 'boolean',
        'is_featured' => 'boolean',
    ];
}
