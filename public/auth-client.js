(() => {
  const nativeFetch = window.fetch.bind(window);
  const session = nativeFetch('/api/auth/session', { credentials: 'same-origin', cache: 'no-store' }).then(async response => {
    if (!response.ok) { location.replace('/login'); throw new Error('Please sign in.'); }
    const result = await response.json();
    if (!result.user.storageReady) { location.replace('/login?setup=required'); throw new Error('Owner setup required.'); }
    return result;
  });
  window.pgSession = session;
  window.addEventListener('pageshow', event => {
    if (event.persisted) {
      // A cached dashboard may belong to a logged-out or different owner.
      document.documentElement.style.visibility = 'hidden';
      location.reload();
    }
  });
  window.fetch = async (input, options = {}) => {
    const url = new URL(typeof input === 'string' ? input : input.url, location.href);
    if (url.origin !== location.origin || !url.pathname.startsWith('/api/')) return nativeFetch(input, options);
    const identity = await session;
    const headers = new Headers(input instanceof Request ? input.headers : undefined);
    new Headers(options.headers).forEach((value, key) => headers.set(key, value));
    if (!['GET', 'HEAD', 'OPTIONS'].includes(String(options.method || input.method || 'GET').toUpperCase())) headers.set('X-CSRF-Token', identity.csrfToken);
    const response = await nativeFetch(input, { ...options, credentials: 'same-origin', headers });
    if (response.status === 401) { location.replace('/login'); throw new Error('Your session has expired.'); }
    return response;
  };
  document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('logoutButton')?.addEventListener('click', async event => {
      const button = event.currentTarget;
      button.disabled = true;
      try {
        const response = await window.fetch('/api/auth/logout', { method: 'POST' });
        if (!response.ok) throw new Error('Logout failed.');
        // Remove cached owner-specific UI state before another account signs in.
        localStorage.removeItem('activeBuildingId');
        location.replace('/login');
      } catch { button.disabled = false; alert('Could not sign out. Please try again.'); }
    });
  });
})();
