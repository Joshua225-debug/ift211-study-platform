/* ==========================================================================
   notes.js – the Notes section AND the Textbook section.
   Both use the same reader:
     Left: expandable topic → section tree with a search box.
     Right: one section at a time, with bookmark, "mark topic studied",
     and previous / next navigation through the whole course.
   - Notes    (#/notes/...)    : built from the lecture materials (data/notes)
   - Textbook (#/textbook/...) : Mano & Ciletti, Digital Design 5th ed. –
                                 the PDF Dr. Fasina teaches from (data/textbook)
   ========================================================================== */
window.App = window.App || {};
App.Views = App.Views || {};
(function () {
  const KINDS = {
    notes: {
      route: 'notes', other: 'textbook', key: 'sections',
      list: D => D.sections, byId: D => D.sectionById,
      placeholder: 'Search notes… (e.g. Gray code)',
      banner: null,
      crossLabel: 'Read this topic in the textbook (Mano)',
      crossIcon: 'book'
    },
    textbook: {
      route: 'textbook', other: 'notes', key: 'tbSections',
      list: D => D.tbSections, byId: D => D.tbById,
      placeholder: 'Search the textbook… (e.g. JK flip-flop)',
      banner: true,
      crossLabel: 'Open the lecture notes for this topic',
      crossIcon: 'notes'
    }
  };
  const openTopics = { notes: null, textbook: null }; // remembers expanded topics in each tree

  function makeReader(kindName) {
    const K = KINDS[kindName];
    return function (el, args, params) {
      const D = App.Data, UI = App.UI, S = App.Store;
      const all = K.list(D), byId = K.byId(D);
      let topic = D.topicById[args[0]];
      let section = args[1] ? byId[args[1]] : null;
      if (!topic) {
        const lastId = S.getRecent().find(id => byId[id]);
        section = (lastId && byId[lastId]) || all[0];
        topic = D.topicById[section.topicId];
      }
      if (!section || section.topicId !== topic.id) section = topic[K.key][0];
      if (!openTopics[kindName]) openTopics[kindName] = new Set();
      const open = openTopics[kindName];
      open.add(topic.id);
      S.markVisited(section.id);

      const idx = all.indexOf(section);
      const prev = all[idx - 1], next = all[idx + 1];
      const bm = S.isBookmarked('sections', section.id);
      const studied = !!S.getStudiedTopics()[topic.id];
      const topicSecs = topic[K.key];
      const posInTopic = topicSecs.indexOf(section) + 1;
      const otherHas = (K.other === 'textbook' ? topic.tbSections : topic.sections).length > 0;

      let notice = '';
      if (kindName === 'notes' && topic.coverage !== 'full') {
        notice = `<div class="notice" style="margin:10px 0 4px">${topic.coverage === 'none' ? 'No uploaded material covers this topic.' : 'Only partly covered by the uploaded materials.'} Read the source boxes carefully.</div>`;
      }

      el.innerHTML = `
        ${K.banner ? `<div class="book-banner">${App.icon('book')}<div><strong>Textbook – Dr. Fasina's PDF</strong>
          <span>M. Morris Mano &amp; Michael D. Ciletti, <em>Digital Design</em>, 5th edition. Detailed notes in the book's own order, with book section and PDF page numbers. The HDL (Verilog) sections are left out.</span></div></div>` : ''}
        <div class="notes-layout">
          <aside class="card notes-nav collapsed" id="notesNav">
            <div style="display:flex;gap:8px;align-items:center">
              <div class="search-box" style="flex:1">
                <input type="search" id="noteSearch" placeholder="${K.placeholder}" aria-label="Search" value="${UI.esc(params.q || '')}">
              </div>
              <button class="icon-btn notes-nav-toggle" id="treeToggle" title="Show topics">${App.icon('menu')}</button>
            </div>
            <div class="search-results" id="searchResults"></div>
            <ul class="tree" id="tree"></ul>
          </aside>

          <article class="card ${K.banner ? 'book-article' : ''}">
            <div class="note-crumb">${K.banner ? '<span class="badge badge-book">Textbook</span> ' : ''}Topic ${topic.number}: ${UI.esc(topic.title)} · Section ${posInTopic} of ${topicSecs.length}</div>
            <div class="note-head">
              <h1>${UI.esc(section.title)}</h1>
              <div class="note-actions">
                <button class="icon-btn ${bm ? 'on' : ''}" id="bmBtn" title="${bm ? 'Remove bookmark' : 'Bookmark this section'}" aria-pressed="${bm}">${App.icon('bookmark')}</button>
              </div>
            </div>
            ${notice}
            <div class="note-body md" id="noteBody">${D.renderMarkdown(section.md)}</div>

            <div class="btn-row" style="margin-top:20px;padding-top:16px;border-top:1px solid var(--border)">
              <button class="btn ${studied ? 'btn-primary' : ''}" id="studiedBtn">${App.icon('check')} ${studied ? 'Topic ' + topic.number + ' marked as studied' : 'Mark topic ' + topic.number + ' as studied'}</button>
              ${otherHas ? `<a class="btn ${K.other === 'textbook' ? 'btn-book' : ''}" id="crossBtn" href="#/${K.other}/${topic.id}">${App.icon(K.crossIcon)} ${K.crossLabel}</a>` : ''}
              <a class="btn" href="#/questions?topic=${topic.id}">${App.icon('questions')} Past questions on this topic</a>
              <a class="btn btn-study" href="#/study?topic=${topic.id}">${App.icon('study')} Practise in Study Mode</a>
            </div>

            <nav class="note-nav">
              ${prev ? `<a class="prev" href="#/${K.route}/${prev.topicId}/${prev.id}"><span class="dir">← Previous</span>${UI.esc(prev.title)}</a>` : '<span></span>'}
              ${next ? `<a class="next" href="#/${K.route}/${next.topicId}/${next.id}"><span class="dir">Next →</span>${UI.esc(next.title)}</a>` : ''}
            </nav>
          </article>
        </div>`;

      renderTree();
      if (params.q) { highlight(document.getElementById('noteBody'), params.q); runSearch(params.q); }

      document.getElementById('bmBtn').addEventListener('click', e => {
        const on = S.toggleBookmark('sections', section.id);
        e.currentTarget.classList.toggle('on', on);
        e.currentTarget.setAttribute('aria-pressed', on);
        UI.toast(on ? 'Section bookmarked' : 'Bookmark removed');
      });
      document.getElementById('studiedBtn').addEventListener('click', () => {
        S.setTopicStudied(topic.id, !studied);
        UI.toast(!studied ? 'Topic marked as studied' : 'Topic unmarked');
        App.Nav.render();
      });
      document.getElementById('treeToggle').addEventListener('click', () => document.getElementById('notesNav').classList.toggle('collapsed'));
      const search = document.getElementById('noteSearch');
      search.addEventListener('input', () => runSearch(search.value));

      function renderTree() {
        const visited = S.getVisited();
        const st = S.getStudiedTopics();
        const tree = document.getElementById('tree');
        tree.innerHTML = D.topics.map(t => {
          const isOpen = open.has(t.id);
          const secs = t[K.key];
          return `<li>
            <button class="tree-topic ${isOpen ? 'open' : ''}" data-topic="${t.id}" aria-expanded="${isOpen}">
              ${App.icon('chevron', 'chev')}<span class="tnum">${t.number}</span><span>${UI.esc(t.title)}</span>${st[t.id] ? '<span class="done-dot" title="Studied"></span>' : ''}
            </button>
            <ul class="tree-sections ${isOpen ? 'open' : ''}">
              ${secs.map(s => `<li><a href="#/${K.route}/${t.id}/${s.id}" class="${s.id === section.id ? 'active' : ''} ${visited[s.id] && s.id !== section.id ? 'visited' : ''}">${UI.esc(s.title)}</a></li>`).join('')}
            </ul></li>`;
        }).join('');
        tree.querySelectorAll('.tree-topic').forEach(b => b.addEventListener('click', () => {
          const id = b.dataset.topic;
          if (open.has(id)) open.delete(id); else open.add(id);
          b.classList.toggle('open'); b.setAttribute('aria-expanded', open.has(id));
          b.nextElementSibling.classList.toggle('open');
        }));
      }

      function runSearch(q) {
        const box = document.getElementById('searchResults');
        const tree = document.getElementById('tree');
        q = (q || '').trim();
        if (q.length < 2) { box.innerHTML = ''; tree.style.display = ''; return; }
        tree.style.display = 'none';
        document.getElementById('notesNav').classList.remove('collapsed');
        const ql = q.toLowerCase();
        const hits = all.map(s => {
          const inTitle = s.title.toLowerCase().includes(ql);
          const i = s.text.toLowerCase().indexOf(ql);
          if (!inTitle && i < 0) return null;
          const start = Math.max(0, i - 50);
          const snip = i >= 0 ? (start ? '…' : '') + s.text.substr(start, 130) + '…' : '';
          return { s, score: (inTitle ? 10 : 0) + (i >= 0 ? 1 : 0), snip };
        }).filter(Boolean).sort((a, b) => b.score - a.score).slice(0, 25);
        const re = new RegExp('(' + q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig');
        box.innerHTML = hits.length
          ? `<div class="muted small" style="margin-bottom:4px">${hits.length} result${hits.length > 1 ? 's' : ''}</div>` +
            hits.map(h => `<a href="#/${K.route}/${h.s.topicId}/${h.s.id}?q=${encodeURIComponent(q)}"><div class="sr-title">${UI.esc(h.s.title).replace(re, '<mark>$1</mark>')}</div><div class="sr-snip">Topic ${D.topicById[h.s.topicId].number} · ${UI.esc(h.snip).replace(re, '<mark>$1</mark>')}</div></a>`).join('')
          : '<div class="muted small">No matches.</div>';
      }

      function highlight(root, q) {
        const re = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
        const nodes = []; let n;
        while ((n = walker.nextNode())) if (re.test(n.nodeValue)) nodes.push(n);
        let first = null;
        nodes.forEach(node => {
          const span = document.createElement('span');
          span.innerHTML = UI.esc(node.nodeValue).replace(new RegExp('(' + q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig'), '<mark>$1</mark>');
          node.parentNode.replaceChild(span, node);
          if (!first) first = span.querySelector('mark');
        });
        if (first) setTimeout(() => first.scrollIntoView({ block: 'center' }), 50);
      }
    };
  }

  App.Views.notes = makeReader('notes');
  App.Views.textbook = makeReader('textbook');
})();
