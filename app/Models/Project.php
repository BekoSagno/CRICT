<?php

namespace App\Models;

use App\Traits\Auditable;
use Illuminate\Database\Eloquent\Model;

class Project extends Model
{
    use Auditable;

    protected $fillable = [
        'title',
        'description',
        'status',
        'website_url',
        'progress',
        'is_featured',
        'order',
    ];

    protected $casts = [
        'is_featured' => 'boolean',
        'progress' => 'integer',
    ];
}
