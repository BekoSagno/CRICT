<?php

use Illuminate\Support\Str;

return [

    // Sessions enregistrées en base (table sessions).
    'driver' => env('SESSION_DRIVER', 'database'),

    // Durée d'inactivité avant déconnexion (minutes).
    'lifetime' => env('SESSION_LIFETIME', 120),

    'expire_on_close' => env('SESSION_EXPIRE_ON_CLOSE', false),

    // Chiffre les données de session.
    'encrypt' => env('SESSION_ENCRYPT', false),

    'connection' => env('SESSION_CONNECTION'),

    'table' => env('SESSION_TABLE', 'sessions'),

    // Probabilité de nettoyer les vieilles sessions (2 sur 100).
    'lottery' => [2, 100],

    'cookie' => env(
        'SESSION_COOKIE',
        Str::slug(env('APP_NAME', 'CRICT'), '_').'_session'
    ),

    'path' => env('SESSION_PATH', '/'),

    'domain' => env('SESSION_DOMAIN'),

    // Cookie envoyé seulement en HTTPS.
    'secure' => env('SESSION_SECURE_COOKIE'),

    // Cookie inaccessible en JavaScript.
    'http_only' => env('SESSION_HTTP_ONLY', true),

    'same_site' => env('SESSION_SAME_SITE', 'lax'),

    'partitioned' => env('SESSION_PARTITIONED_COOKIE', false),

];
