/* ==========================================================================
   thongdat.space — Theme Toggle & Smooth Navigation Interactions
   ========================================================================== */

(function () {
  const THEME_KEY = 'thongdat-theme';
  const root = document.documentElement;

  function getPreferredTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'light' || saved === 'dark') {
      return saved;
    }
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';
  }

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    const toggleBtn = document.getElementById('theme-toggle');
    const label = document.getElementById('theme-label');
    if (toggleBtn) {
      const isDark = theme === 'dark';
      toggleBtn.setAttribute('aria-pressed', String(isDark));
      toggleBtn.setAttribute(
        'aria-label',
        isDark ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối'
      );
    }
    if (label) {
      label.textContent = theme === 'dark' ? 'Sáng' : 'Tối';
    }
  }

  // Sync button state once DOM is ready
  applyTheme(getPreferredTheme());

  document.addEventListener('DOMContentLoaded', () => {
    applyTheme(getPreferredTheme());

    const toggleBtn = document.getElementById('theme-toggle');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        const current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
        const next = current === 'dark' ? 'light' : 'dark';
        localStorage.setItem(THEME_KEY, next);
        applyTheme(next);
      });
    }

    // Smooth transition when navigating between internal pages
    const navLinks = document.querySelectorAll('a[data-transition-link]');
    navLinks.forEach((link) => {
      link.addEventListener('click', (event) => {
        const href = link.getAttribute('href');
        if (
          !href ||
          href.startsWith('#') ||
          href.startsWith('http') ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey
        ) {
          return;
        }
        event.preventDefault();
        document.body.classList.add('page-leaving');
        window.setTimeout(() => {
          window.location.href = href;
        }, 220);
      });
    });

    // Reset transition class if user returns via browser Back button (bfcache)
    window.addEventListener('pageshow', () => {
      document.body.classList.remove('page-leaving');
    });
  });
})();
