<?php

$supabaseUrl = rtrim((string) env('SUPABASE_URL', ''), '/');
if ($supabaseUrl === '') {
    $dbUrl = (string) (env('DB_URL') ?: env('DATABASE_URL', ''));
    if (preg_match('/@db\.([a-z0-9]+)\.supabase\.co\b/i', $dbUrl, $matches)) {
        $supabaseUrl = 'https://'.strtolower($matches[1]).'.supabase.co';
    }
}

return [

    /*
    |--------------------------------------------------------------------------
    | Third Party Services
    |--------------------------------------------------------------------------
    |
    | This file is for storing the credentials for third party services such
    | as Resend, Postmark, AWS, and more. This file provides the de facto
    | location for this type of information, allowing packages to have
    | a conventional file to locate the various service credentials.
    |
    */

    'postmark' => [
        'key' => env('POSTMARK_API_KEY'),
    ],

    'resend' => [
        'key' => env('RESEND_API_KEY'),
    ],

    'ses' => [
        'key' => env('AWS_ACCESS_KEY_ID'),
        'secret' => env('AWS_SECRET_ACCESS_KEY'),
        'region' => env('AWS_DEFAULT_REGION', 'us-east-1'),
    ],

    'slack' => [
        'notifications' => [
            'bot_user_oauth_token' => env('SLACK_BOT_USER_OAUTH_TOKEN'),
            'channel' => env('SLACK_BOT_USER_DEFAULT_CHANNEL'),
        ],
    ],

    'supabase' => [
        'url' => $supabaseUrl,
        'publishable_key' => env('SUPABASE_PUBLISHABLE_KEY') ?: env('NEXT_PUBLIC_SUPABASE_ANON_KEY', ''),
        'secret_key' => env('SUPABASE_SECRET_KEY') ?: env('SUPABASE_SERVICE_ROLE_KEY', ''),
        'admin_emails' => array_values(array_filter(array_map(
            static fn (string $email): string => strtolower(trim($email)),
            explode(',', (string) env('ADMIN_GOOGLE_EMAILS', ''))
        ))),
    ],

];
