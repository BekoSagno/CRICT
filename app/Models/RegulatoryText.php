<?php

namespace App\Models;

use App\Traits\Auditable;
use Illuminate\Database\Eloquent\Model;

class RegulatoryText extends Model
{
    use Auditable;

    protected $fillable = [
        'title',
        'type',
        'description',
        'file_url',
        'order',
    ];
}
