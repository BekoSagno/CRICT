<?php

namespace App\Models;

use App\Traits\Auditable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Laboratory extends Model
{
    use Auditable;

    protected $fillable = [
        'department_id',
        'name',
        'description',
        'head_person',
        'order',
    ];

    public function department(): BelongsTo
    {
        return $this->belongsTo(Department::class);
    }
}
