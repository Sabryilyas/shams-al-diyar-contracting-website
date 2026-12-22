<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Admin sign in · Shams Al Diyar</title>
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<link rel="icon" href="/images/brand/shams-al-diyar-logo.jpeg">
<link rel="stylesheet" href="/site.css">
<link rel="stylesheet" href="/controls.css">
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
<h1 class="text-2xl font-bold text-[#082840]">Shams Al Diyar</h1>
</div>
</div>

@if($errors->any())
<div role="alert" class="auth-error">{{ $errors->first() }}</div>
@endif

<div class="mt-6">
<a href="/api/auth/google" class="auth-google-btn">
<svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
<path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
<path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
<path fill="#FBBC05" d="M10.53 28.59a14.5 14.5 0 0 1 0-9.18l-7.98-6.19a24.0 24.0 0 0 0 0 21.56l7.98-6.19z"/>
<path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
</svg>
<span>Continue with Google</span>
</a>
</div>

<div class="auth-divider"><span>Or sign in with email</span></div>

<form method="post" action="/api/auth/signin" class="panel">
@csrf
<label>Email
<input type="email" name="email" value="{{ old('email') }}" autocomplete="username" required>
</label>
<label>Password
<input type="password" name="password" autocomplete="current-password" required>
</label>
<button type="submit" class="auth-submit">Sign in</button>
</form>

<p class="mt-6 border-t border-[#DCE2E8] pt-4 text-xs text-[#485563]">Authorized Shams Al Diyar personnel only. <a href="/en" class="font-semibold text-[#082840] hover:text-[#C49A35]">Return to public site</a></p>
</div>
</main>
</body>
</html>
