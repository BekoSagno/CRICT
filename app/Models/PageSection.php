<?php

namespace App\Models;

use App\Traits\Auditable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class PageSection extends Model
{
    use Auditable;

    protected $fillable = [
        'section_key',
        'title',
        'subtitle',
        'content',
        'media_url',
        'meta_data',
        'updated_by',
    ];

    protected $casts = [
        'meta_data' => 'array',
    ];

    public function updater(): BelongsTo
    {
        return $this->belongsTo(User::class, 'updated_by');
    }
}
