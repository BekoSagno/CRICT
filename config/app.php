<?php

return [

    // Nom affiché de l'application.
    'name' => env('APP_NAME', 'Laravel'),

    // Environnement : local, production, etc.
    'env' => env('APP_ENV', 'production'),

    // Affiche les erreurs détaillées (à désactiver en production).
    'debug' => (bool) env('APP_DEBUG', false),

    // URL racine du site.
    'url' => env('APP_URL', 'http://localhost'),

    // Fuseau horaire des dates PHP.
    'timezone' => env('APP_TIMEZONE', 'UTC'),

    // Langue de l'application.
    'locale' => env('APP_LOCALE', 'fr'),

    'fallback_locale' => env('APP_FALLBACK_LOCALE', 'fr'),

    'faker_locale' => env('APP_FAKER_LOCALE', 'fr_FR'),

    // Clé de chiffrement (définie dans .env).
    'cipher' => 'AES-256-CBC',

    'key' => env('APP_KEY'),

    'previous_keys' => [
        ...array_filter(
            explode(',', env('APP_PREVIOUS_KEYS', ''))
        ),
    ],

    // Mode maintenance (fichier ou cache).
    'maintenance' => [
        'driver' => env('APP_MAINTENANCE_DRIVER', 'file'),
        'store' => env('APP_MAINTENANCE_STORE', 'database'),
    ],

];
