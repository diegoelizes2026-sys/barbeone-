// The public landing page does not load the authenticated application.
// Forward auth callbacks without losing query parameters or URL fragments.
(() => {
  const query = new URLSearchParams(location.search);
  const hash = new URLSearchParams(location.hash.replace(/^#/, ''));
  const callback = query.get('password-recovery') === '1' ||
    [query, hash].some(params => params.get('type') === 'recovery' ||
      params.has('code') || params.has('access_token') ||
      params.has('error') || params.has('error_code'));
  if (!callback) return;
  const target = new URL('auth.html', location.href);
  target.search = location.search;
  target.hash = location.hash;
  location.replace(target.href);
})();
