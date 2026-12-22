<?php
namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class SiteHeaders
{
    public function handle(Request $request, Closure $next): Response
    {
        $response=$next($request);
        $response->headers->set('X-Frame-Options','DENY');
        $response->headers->set('X-Content-Type-Options','nosniff');
        $response->headers->set('Referrer-Policy','strict-origin-when-cross-origin');
        $response->headers->set('Content-Security-Policy',"default-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; object-src 'none'; frame-src https://maps.google.com https://www.google.com; frame-ancestors 'none'; form-action 'self'; base-uri 'none'");
        if($request->is('admin-preview*','api/*')) $response->headers->set('Cache-Control','private, no-store');
        return $response;
    }
}
