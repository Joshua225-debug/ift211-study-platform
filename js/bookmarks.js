/* bookmarks.js – bookmarked note sections and saved questions. */
window.App = window.App || {};
App.Views = App.Views || {};
(function () {
  App.Views.bookmarks = function (el) {
    const D = App.Data, UI = App.UI, S = App.Store;
    const b = S.getBookmarks();
    const secs = b.sections.map(id => D.sectionById[id]).filter(Boolean);
    const qs = b.questions.map(id => D.questionById[id]).filter(Boolean);
    el.innerHTML = `
      <div class="page-head"><h1>Bookmarks</h1><p>Sections and questions you have saved. Use the ${App.icon('bookmark', '').replace('<svg', '<svg style="width:15px;height:15px;vertical-align:-2px"')} button on any note or question to add it here.</p></div>
      <div class="card">
        <h2>Bookmarked notes (${secs.length})</h2>
        ${secs.length ? '<ul class="list-plain">' + secs.map(s => `<li><a href="${D.sectionHref(s)}">${s.book ? '<span class="badge badge-book">Textbook</span> ' : ''}${UI.esc(s.title)}</a>
            <span class="btn-row"><span class="badge">Topic ${D.topicById[s.topicId].number}: ${UI.esc(D.topicById[s.topicId].title)}</span>
            <button class="icon-btn" data-rm-sec="${s.id}" title="Remove bookmark">${App.icon('x')}</button></span></li>`).join('') + '</ul>'
          : '<div class="empty">' + App.icon('bookmark') + '<div>No bookmarked notes yet.</div></div>'}
      </div>
      <h2 style="margin:24px 0 10px">Saved questions (${qs.length})</h2>
      <div id="savedQs">${qs.length ? qs.map(q => App.questionCard(q, { showTopic: true })).join('') : '<div class="card empty">' + App.icon('questions') + '<div>No saved questions yet.</div></div>'}</div>`;
    el.querySelectorAll('[data-rm-sec]').forEach(btn => btn.addEventListener('click', () => {
      S.toggleBookmark('sections', btn.dataset.rmSec); App.Nav.render();
    }));
    const box = document.getElementById('savedQs');
    App.bindQuestionCards(box);
    // When a question is un-saved here, remove its card after a moment.
    box.addEventListener('click', e => {
      const bm = e.target.closest('.q-bm');
      if (bm && !bm.classList.contains('on')) setTimeout(() => App.Nav.render(), 300);
    });
  };
})();
