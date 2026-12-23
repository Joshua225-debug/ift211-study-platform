/* sw.js – offline support. After your first visit, the site works without internet.
   Core files are cached on install; images are cached the first time they are viewed.
   If you change the notes or questions, bump CACHE_VERSION so browsers fetch the new files. */
const CACHE_VERSION = 'ift211-v13';
const CORE = [
  './',
  './assets/icons/favicon.svg',
  './css/style.css',
  './data/course-outline.json',
  './data/important-points.json',
  './data/notes/01-general-introduction.md',
  './data/notes/02-numbering-systems.md',
  './data/notes/03-binary-math-signed.md',
  './data/notes/04-logic-functions-gates.md',
  './data/notes/05-boolean-algebra.md',
  './data/notes/06-standard-boolean-formats.md',
  './data/notes/07-karnaugh-maps.md',
  './data/notes/08-combinational-logic.md',
  './data/notes/09-binary-operation-applications.md',
  './data/notes/10-memory-cells.md',
  './data/notes/11-state-machines.md',
  './data/notes/12-memory-organization.md',
  './data/notes/13-memory-hierarchy.md',
  './data/notes/14-serial-protocol-basics.md',
  './data/questions.json',
  './data/textbook/01-general-introduction.md',
  './data/textbook/02-numbering-systems.md',
  './data/textbook/03-binary-math-signed.md',
  './data/textbook/04-logic-functions-gates.md',
  './data/textbook/05-boolean-algebra.md',
  './data/textbook/06-standard-boolean-formats.md',
  './data/textbook/07-karnaugh-maps.md',
  './data/textbook/08-combinational-logic.md',
  './data/textbook/09-binary-operation-applications.md',
  './data/textbook/10-memory-cells.md',
  './data/textbook/11-state-machines.md',
  './data/textbook/12-memory-organization.md',
  './data/textbook/13-memory-hierarchy.md',
  './data/textbook/14-serial-protocol-basics.md',
  './index.html',
  './js/app.js',
  './js/bookmarks.js',
  './js/cbt-mode.js',
  './js/dashboard.js',
  './js/data.js',
  './js/icons.js',
  './js/navigation.js',
  './js/notes.js',
  './js/outline.js',
  './js/points.js',
  './js/progress.js',
  './js/questions.js',
  './js/storage.js',
  './js/study-mode.js',
  './js/ui.js',
  './js/vendor/marked.min.js',
  './js/vendor/katex/katex.min.js',
  './js/vendor/katex/katex.min.css'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE_VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE_VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Network first (so updates appear), falling back to the cache when offline.
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE_VERSION).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match('./index.html')))
  );
});
