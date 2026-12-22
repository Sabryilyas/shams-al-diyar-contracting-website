<!doctype html><html lang="en"><head><title>Admin sign in</title><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><link rel="stylesheet" href="/site.css"><link rel="stylesheet" href="/controls.css"></head>
<body class="bg-[#061B2C]"><main class="mx-auto max-w-md px-4 py-20">
<form method="post" action="/api/auth/signin" class="panel bg-white p-8">@csrf
<h1 class="text-2xl font-bold">Shams Al Diyar</h1><p>Admin sign in</p>
@if($errors->any())<p role="alert">{{ $errors->first() }}</p>@endif
<label>Email<input type="email" name="email" autocomplete="username" required></label>
<label>Password<input type="password" name="password" autocomplete="current-password" required></label>
<button>Sign in</button></form></main></body></html>
