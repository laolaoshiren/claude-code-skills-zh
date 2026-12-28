/* Shared lightweight theme synchronization for claude-code-skills-zh category hubs.
 * Syncs with docs/index.html via localStorage['ccsz-theme'] ('dark' | 'light', default 'dark').
 * Safe DOM updates only (attributes & textContent). */
(function () {
  var STORAGE_KEY = 'ccsz-theme';

  function readTheme() {
    try {
      var v = localStorage.getItem(STORAGE_KEY);
      if (v === 'light' || v === 'dark') return v;
    } catch (e) {}
    return 'dark';
  }

  function applyTheme(theme) {
    var normalized = theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', normalized);
    var meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) {
      meta.setAttribute('content', normalized);
    }
    var buttons = document.querySelectorAll('[data-theme-toggle]');
    buttons.forEach(function (btn) {
      var isLight = normalized === 'light';
      btn.setAttribute('aria-label', isLight ? '切换深色主题' : '切换浅色主题');
      btn.setAttribute('title', isLight ? '切换为深色主题' : '切换为浅色主题');
      var icon = btn.querySelector('.theme-toggle-icon');
      var label = btn.querySelector('.theme-toggle-label');
      if (icon) icon.textContent = isLight ? '🌙' : '☀️';
      if (label) label.textContent = isLight ? '深色' : '浅色';
    });
  }

  function setTheme(theme) {
    var normalized = theme === 'light' ? 'light' : 'dark';
    applyTheme(normalized);
    try {
      localStorage.setItem(STORAGE_KEY, normalized);
    } catch (e) {}
  }

  function init() {
    applyTheme(readTheme());
    document.querySelectorAll('[data-theme-toggle]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var current = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
        setTheme(current === 'light' ? 'dark' : 'light');
      });
    });
  }

  window.addEventListener('storage', function (e) {
    if (e.key === STORAGE_KEY) {
      applyTheme(e.newValue === 'light' ? 'light' : 'dark');
    }
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
