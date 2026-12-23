/* ==========================================================================
   navigation.js – sidebar menu, hash-based router, mobile menu, theme toggle.
   URLs look like  #/notes/t2/t2-gray   or   #/questions?topic=t7
   ========================================================================== */
window.App = window.App || {};
App.Views = App.Views || {};
(function () {
  const NAV = [
    { group: 'Overview' },
    { route: 'dashboard', label: 'Dashboard', icon: 'dashboard' },
    { route: 'outline', label: 'Course Outline', icon: 'outline' },
    { group: 'Learn' },
    { route: 'notes', label: 'Notes', icon: 'notes' },
    { route: 'textbook', label: 'Textbook (Mano)', icon: 'book', cls: 'nav-book' },
    { route: 'points', label: 'Important Points', icon: 'points' },
    { group: 'Practise' },
    { route: 'questions', label: 'Past Questions', icon: 'questions' },
    { route: 'study', label: 'Study Mode', icon: 'study', cls: 'nav-study' },
    { route: 'cbt', label: 'CBT Mode', icon: 'cbt', cls: 'nav-cbt' },
    { group: 'You' },
    { route: 'bookmarks', label: 'Bookmarks', icon: 'bookmark' },
    { route: 'progress', label: 'Progress', icon: 'progress' }
  ];

  const Nav = {};

  Nav.parse = function () {
    const h = location.hash.replace(/^#\/?/, '');
    const [path, query] = h.split('?');
    const parts = (path || 'dashboard').split('/').filter(Boolean);
    const params = {};
    (query || '').split('&').filter(Boolean).forEach(kv => {
      const [k, v] = kv.split('='); params[decodeURIComponent(k)] = decodeURIComponent(v || '');
    });
    return { route: parts[0] || 'dashboard', args: parts.slice(1), params };
  };

  Nav.go = function (hash) { if (location.hash === hash) Nav.render(); else location.hash = hash; };

  Nav.buildSidebar = function () {
    const nav = document.getElementById('nav');
    nav.innerHTML = NAV.map(n => n.group
      ? '<div class="nav-group">' + n.group + '</div>'
      : '<a href="#/' + n.route + '" data-route="' + n.route + '" class="' + (n.cls || '') + '">' + App.icon(n.icon) + '<span>' + n.label + '</span></a>'
    ).join('');
    nav.addEventListener('click', e => {
      const a = e.target.closest('a');
      if (!a) return;
      Nav.closeMenu();
      // Clicking the page you are already on re-opens it fresh (e.g. a new CBT exam after results).
      if (a.getAttribute('href') === location.hash) { e.preventDefault(); Nav.render(); }
    });

    document.getElementById('menuBtn').innerHTML = App.icon('menu');
    document.getElementById('menuBtn').addEventListener('click', Nav.openMenu);
    document.getElementById('backdrop').addEventListener('click', Nav.closeMenu);
    Nav.updateThemeBtn();
    document.getElementById('themeBtn').addEventListener('click', () => {
      const dark = document.documentElement.getAttribute('data-theme') === 'dark';
      if (dark) document.documentElement.removeAttribute('data-theme');
      else document.documentElement.setAttribute('data-theme', 'dark');
      App.Store.setTheme(dark ? 'light' : 'dark');
      Nav.updateThemeBtn();
    });
  };
  Nav.updateThemeBtn = function () {
    const dark = document.documentElement.getAttribute('data-theme') === 'dark';
    document.getElementById('themeBtn').innerHTML = App.icon(dark ? 'sun' : 'moon') + (dark ? 'Light mode' : 'Dark mode');
  };
  Nav.openMenu = function () { document.getElementById('sidebar').classList.add('open'); document.getElementById('backdrop').classList.add('show'); };
  Nav.closeMenu = function () { document.getElementById('sidebar').classList.remove('open'); document.getElementById('backdrop').classList.remove('show'); };

  Nav.render = function () {
    const r = Nav.parse();
    const view = document.getElementById('view');
    if (App.cleanup) { try { App.cleanup(); } catch (e) {} App.cleanup = null; }
    document.querySelectorAll('#nav a').forEach(a => a.classList.toggle('active', a.dataset.route === r.route));
    const fn = App.Views[r.route] || App.Views.dashboard;
    view.innerHTML = '';
    view.className = 'content fade-in';
    fn(view, r.args, r.params);
    if (!r.keepScroll) window.scrollTo(0, 0);
  };

  App.Nav = Nav;
})();
