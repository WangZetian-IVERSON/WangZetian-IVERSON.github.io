(function () {
  'use strict';
  // Both versions are rendered at build time from reviewed, stored content.
  // The link works without JavaScript and never calls a translation provider.
  const link = document.getElementById('site-language-toggle');
  if (!link) return;
  link.addEventListener('click', function () {
    try { localStorage.setItem('academic-language', link.getAttribute('hreflang') === 'zh-CN' ? 'zh-CN' : 'en'); } catch (_) {}
  });
})();
