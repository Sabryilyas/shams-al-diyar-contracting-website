<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Client\Response;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Http;
use Illuminate\View\View;
use Throwable;

class GoogleAuthController
{
    private const ACTIVE_ROLES = ['admin', 'editor', 'hr_reviewer'];

    public function redirect(Request $request): RedirectResponse
    {
        $supabaseUrl = rtrim((string) config('services.supabase.url', ''), '/');
        if ($supabaseUrl === '') {
            return $this->failRedirect('Google sign-in is not configured.');
        }

        $verifier = rtrim(strtr(base64_encode(random_bytes(48)), '+/', '-_'), '=');
        $request->session()->put('google_oauth_verifier', $verifier);

        $challenge = rtrim(strtr(base64_encode(hash('sha256', $verifier, true)), '+/', '-_'), '=');
        $query = http_build_query([
            'provider' => 'google',
            'redirect_to' => $request->getSchemeAndHttpHost().'/admin-preview/auth/callback',
            'code_challenge' => $challenge,
            'code_challenge_method' => 's256',
        ]);

        return redirect()->away("{$supabaseUrl}/auth/v1/authorize?{$query}");
    }

    public function callback(Request $request): RedirectResponse|View
    {
        if ($request->filled('error') || $request->filled('error_description')) {
            $request->session()->forget('google_oauth_verifier');
            $detail = trim((string) ($request->query('error_description') ?: $request->query('error')));

            return $this->failRedirect(
                $detail !== '' ? 'Google sign-in failed: '.$detail : 'Google sign-in was cancelled or failed.'
            );
        }

        $code = trim((string) $request->query('code', ''));
        if ($code === '') {
            return view('auth-callback');
        }

        $verifier = (string) $request->session()->pull('google_oauth_verifier', '');
        if ($verifier === '') {
            return $this->failRedirect('Your Google sign-in session expired. Please try again.');
        }

        $supabaseUrl = rtrim((string) config('services.supabase.url', ''), '/');
        $apiKey = (string) (config('services.supabase.publishable_key') ?: config('services.supabase.secret_key', ''));
        if ($supabaseUrl === '' || $apiKey === '') {
            return $this->failRedirect('Google sign-in is not configured.');
        }

        try {
            $tokenResponse = Http::withHeaders(['apikey' => $apiKey])
                ->acceptJson()
                ->timeout(10)
                ->post("{$supabaseUrl}/auth/v1/token?grant_type=pkce", [
                    'auth_code' => $code,
                    'code_verifier' => $verifier,
                ]);
        } catch (Throwable) {
            return $this->failRedirect('Could not reach the authentication service. Please try again.');
        }

        if (! $tokenResponse->successful()) {
            return $this->failRedirect(
                $this->extractSupabaseError($tokenResponse, 'Google authorization code exchange failed. Please try again.')
            );
        }

        $accessToken = trim((string) $tokenResponse->json('access_token', ''));
        if ($accessToken === '') {
            return $this->failRedirect('No access token was returned by the authentication service.');
        }

        $error = $this->verifyAndAuthorizeToken($accessToken);
        if ($error !== null) {
            return $this->failRedirect($error);
        }

        $request->session()->regenerate();

        return redirect('/admin-preview');
    }

    public function token(Request $request): JsonResponse
    {
        $data = $request->validate([
            'access_token' => 'required|string|max:4096',
        ]);

        $error = $this->verifyAndAuthorizeToken(trim($data['access_token']));
        if ($error !== null) {
            return response()->json([
                'message' => $error,
                'errors' => ['email' => [$error]],
            ], 422);
        }

        $request->session()->regenerate();

        return response()->json(['redirect' => '/admin-preview']);
    }

    private function verifyAndAuthorizeToken(string $accessToken): ?string
    {
        if ($accessToken === '') {
            return 'Missing authentication token.';
        }

        $supabaseUrl = rtrim((string) config('services.supabase.url', ''), '/');
        $apiKey = (string) (config('services.supabase.secret_key') ?: config('services.supabase.publishable_key', ''));
        if ($supabaseUrl === '' || $apiKey === '') {
            return 'Google sign-in is not configured.';
        }

        try {
            $userResponse = Http::withHeaders([
                'Authorization' => "Bearer {$accessToken}",
                'apikey' => $apiKey,
            ])->acceptJson()->timeout(10)->get("{$supabaseUrl}/auth/v1/user");
        } catch (Throwable) {
            return 'Could not verify your Google session. Please try again.';
        }

        $userData = $userResponse->json();
        if (! $userResponse->successful() || ! is_array($userData)) {
            return $this->extractSupabaseError($userResponse, 'Unable to verify your Google session. Please try again.');
        }

        return $this->authorizeSupabaseUser($userData);
    }

    private function authorizeSupabaseUser(array $supabaseUser): ?string
    {
        $email = strtolower(trim((string) ($supabaseUser['email'] ?? '')));
        if ($email === '' || ! filter_var($email, FILTER_VALIDATE_EMAIL)) {
            return 'Google did not return a valid email address.';
        }

        $emailConfirmed = ! empty($supabaseUser['email_confirmed_at'])
            || ! empty($supabaseUser['confirmed_at'])
            || (($supabaseUser['user_metadata']['email_verified'] ?? false) === true);

        $hasGoogleIdentity = (($supabaseUser['app_metadata']['provider'] ?? null) === 'google')
            || in_array('google', (array) ($supabaseUser['app_metadata']['providers'] ?? []), true);

        foreach ((array) ($supabaseUser['identities'] ?? []) as $identity) {
            if (($identity['provider'] ?? null) === 'google') {
                $hasGoogleIdentity = true;
                if (($identity['identity_data']['email_verified'] ?? false) === true) {
                    $emailConfirmed = true;
                }
            }
        }

        $hasProviderInfo = ! empty($supabaseUser['app_metadata']) || ! empty($supabaseUser['identities']);
        if ($hasProviderInfo && ! $hasGoogleIdentity) {
            return 'Please sign in using a Google-authenticated account.';
        }

        if (! $emailConfirmed) {
            return 'Your Google email address must be verified before signing in.';
        }

        $user = User::where('email', $email)->first();
        if ($user !== null) {
            if ($user->role === 'disabled') {
                return 'This staff account has been disabled.';
            }

            if (in_array($user->role, self::ACTIVE_ROLES, true)) {
                if ($user->email_verified_at === null) {
                    $user->email_verified_at = now();
                    $user->save();
                }

                Auth::login($user);

                return null;
            }
        }

        $adminEmails = (array) config('services.supabase.admin_emails', []);
        if (in_array($email, $adminEmails, true)) {
            $displayName = trim((string) (
                $supabaseUser['user_metadata']['full_name']
                ?? $supabaseUser['user_metadata']['name']
                ?? ''
            ));

            if ($user === null) {
                $user = new User();
                $user->email = $email;
            }

            $user->name = $displayName !== '' ? mb_substr($displayName, 0, 255) : ($user->name ?: $email);
            $user->role = 'admin';
            $user->password = Hash::make(base64_encode(random_bytes(48)));
            $user->email_verified_at = now();
            $user->save();

            Auth::login($user);

            return null;
        }

        return "The Google account {$email} is not authorized for staff access. Ask an administrator to provision it or add it to ADMIN_GOOGLE_EMAILS.";
    }

    private function extractSupabaseError(Response $response, string $fallback): string
    {
        $body = $response->json();
        if (is_array($body)) {
            foreach (['error_description', 'msg', 'message'] as $key) {
                if (! empty($body[$key]) && is_string($body[$key])) {
                    return trim($body[$key]);
                }
            }
        }

        return $fallback;
    }

    private function failRedirect(string $message): RedirectResponse
    {
        return redirect('/admin-preview/login')->withErrors(['email' => $message]);
    }
}
