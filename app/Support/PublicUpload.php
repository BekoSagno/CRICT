<?php

namespace App\Support;

use Illuminate\Support\Facades\Storage;

class PublicUpload
{
    public const PREFIX = '/uploads/';

    public const LEGACY_PREFIX = '/storage/';

    public static function url(string $path): string
    {
        return self::PREFIX.$path;
    }

    public static function delete(?string $url): void
    {
        $relative = self::relativePath($url);

        if ($relative) {
            Storage::disk('public')->delete($relative);
        }
    }

    public static function relativePath(?string $url): ?string
    {
        if (! $url) {
            return null;
        }

        foreach ([self::PREFIX, self::LEGACY_PREFIX] as $prefix) {
            if (str_starts_with($url, $prefix)) {
                return substr($url, strlen($prefix));
            }
        }

        return null;
    }
}
