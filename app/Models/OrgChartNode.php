<?php

namespace App\Models;

use App\Traits\Auditable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class OrgChartNode extends Model
{
    use Auditable;

    protected $fillable = [
        'parent_id',
        'title',
        'subtitle',
        'is_highlight',
        'order',
    ];

    protected $casts = [
        'is_highlight' => 'boolean',
    ];

    public function parent(): BelongsTo
    {
        return $this->belongsTo(self::class, 'parent_id');
    }

    public function children(): HasMany
    {
        return $this->hasMany(self::class, 'parent_id')->orderBy('order');
    }

    /** @param \Illuminate\Support\Collection<int, self> $nodes */
    public static function buildTree($nodes, ?int $parentId = null): array
    {
        return $nodes
            ->where('parent_id', $parentId)
            ->sortBy('order')
            ->values()
            ->map(fn (self $node) => [
                'id' => (string) $node->id,
                'title' => $node->title,
                'subtitle' => $node->subtitle,
                'highlight' => $node->is_highlight,
                'children' => self::buildTree($nodes, $node->id),
            ])
            ->all();
    }
}
