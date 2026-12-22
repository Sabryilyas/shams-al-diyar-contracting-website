'use strict';
(async function () {
    const statusEl = document.getElementById('callback-status');
    const actionsEl = document.getElementById('callback-actions');
    const showError = (message) => {
        if (statusEl) {
            statusEl.className = 'auth-error';
            statusEl.setAttribute('role', 'alert');
            statusEl.textContent = message;
        }
        if (actionsEl) {
            actionsEl.hidden = false;
        }
    };

    const rawHash = window.location.hash ? window.location.hash.replace(/^#/, '') : '';
    const params = new URLSearchParams(rawHash);
    const errorDescription = params.get('error_description') || params.get('error');
    if (errorDescription) {
        history.replaceState(null, '', window.location.pathname);
        showError('Google sign-in failed: ' + errorDescription);
        return;
    }

    const accessToken = params.get('access_token');
    if (!accessToken) {
        showError('No authentication token was received. Please try signing in again.');
        return;
    }

    history.replaceState(null, '', window.location.pathname);

    const metaToken = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || '';
    const inputToken = document.querySelector('#auth-callback-csrf input[name="_token"]')?.value || '';
    const csrfToken = metaToken || inputToken;

    try {
        const response = await fetch('/api/auth/google/token', {
            method: 'POST',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
                'X-CSRF-TOKEN': csrfToken,
            },
            body: JSON.stringify({ access_token: accessToken }),
        });
        const payload = await response.json().catch(() => ({}));
        if (!response.ok) {
            const firstError = payload.errors ? Object.values(payload.errors).flat()[0] : '';
            showError(firstError || payload.message || 'Your Google account could not be verified for staff access.');
            return;
        }
        window.location.replace(payload.redirect || '/admin-preview');
    } catch {
        showError('Network error while completing Google sign-in. Please try again.');
    }
})();
