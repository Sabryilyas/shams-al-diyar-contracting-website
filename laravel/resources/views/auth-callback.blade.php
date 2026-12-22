<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Completing sign in · Shams Al Diyar</title>
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<meta name="csrf-token" content="{{ csrf_token() }}">
<link rel="icon" href="/images/brand/shams-al-diyar-logo.jpeg">
<link rel="stylesheet" href="/site.css">
<link rel="stylesheet" href="/controls.css">
<script defer src="/auth-callback.js"></script>
</head>
<body class="min-h-screen bg-[#061B2C] text-[#485563] antialiased">
<main class="mx-auto max-w-md px-4 py-16 sm:py-20">
<div class="auth-card">
<div class="flex items-center gap-3 border-b border-[#DCE2E8] pb-5">
<div class="h-10 w-10 shrink-0 overflow-hidden rounded-sm border border-[#C49A35] bg-white">
<img src="/images/brand/shams-al-diyar-logo.jpeg" alt="Shams Al Diyar Contracting" class="h-full w-full object-contain">
</div>
<div>
<p class="text-xs font-bold uppercase tracking-wider text-[#C49A35]">Staff Portal</p>
<h1 class="text-2xl font-bold text-[#082840]">Google Sign-In</h1>
</div>
</div>

<form id="auth-callback-csrf" hidden>@csrf</form>
<div id="callback-status" role="status" class="auth-status">Verifying your Google account and establishing an admin session…</div>
<div id="callback-actions" class="mt-6" hidden>
<a href="/admin-preview/login" class="auth-google-btn">Back to sign in</a>
</div>
</div>
</main>
</body>
</html>
