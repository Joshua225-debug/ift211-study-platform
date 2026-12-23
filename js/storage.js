/* ==========================================================================
   storage.js – everything saved in the browser (localStorage).
   Keys are prefixed with "ift211." so they never clash with other sites.
   All reads/writes are wrapped in try/catch: if storage is blocked (e.g.
   private mode), the site still works, it just won't remember things.
   ========================================================================== */
window.App = window.App || {};
(function () {
  const PREFIX = 'ift211.';

  function read(key, fallback) {
    try {
      const raw = localStorage.getItem(PREFIX + key);
      return raw === null ? fallback : JSON.parse(raw);
    } catch (e) { return fallback; }
  }
  function write(key, value) {
    try { localStorage.setItem(PREFIX + key, JSON.stringify(value)); return true; }
    catch (e) { return false; }
  }

  const Store = {
    read, write,

    /* ---- Theme ---- */
    getTheme() { try { return localStorage.getItem(PREFIX + 'theme'); } catch (e) { return null; } },
    setTheme(t) { try { localStorage.setItem(PREFIX + 'theme', t); } catch (e) {} },

    /* ---- Bookmarks: notes sections and questions ---- */
    getBookmarks() { return read('bookmarks', { sections: [], questions: [] }); },
    isBookmarked(kind, id) { return this.getBookmarks()[kind].includes(id); },
    toggleBookmark(kind, id) {
      const b = this.getBookmarks();
      const i = b[kind].indexOf(id);
      if (i >= 0) b[kind].splice(i, 1); else b[kind].unshift(id);
      write('bookmarks', b);
      return i < 0; // true = now bookmarked
    },

    /* ---- Notes progress ---- */
    getVisited() { return read('visitedSections', {}); },          // { sectionId: timestamp }
    markVisited(sectionId) {
      const v = this.getVisited(); v[sectionId] = Date.now(); write('visitedSections', v);
      const recent = read('recent', []).filter(x => x !== sectionId);
      recent.unshift(sectionId); write('recent', recent.slice(0, 8));
    },
    getRecent() { return read('recent', []); },
    getStudiedTopics() { return read('studiedTopics', {}); },        // { topicId: timestamp }
    setTopicStudied(topicId, on) {
      const s = this.getStudiedTopics();
      if (on) s[topicId] = Date.now(); else delete s[topicId];
      write('studiedTopics', s);
    },

    /* ---- Study Mode sessions ---- */
    getStudySessions() { return read('studySessions', []); },
    addStudySession(s) {
      const list = this.getStudySessions(); list.unshift(s); write('studySessions', list.slice(0, 100));
    },

    /* ---- CBT attempts ---- */
    getCbtAttempts() { return read('cbtAttempts', []); },
    addCbtAttempt(a) {
      const list = this.getCbtAttempts(); list.unshift(a); write('cbtAttempts', list.slice(0, 100));
    },
    getActiveExam() { return read('activeExam', null); },
    setActiveExam(e) { if (e) write('activeExam', e); else { try { localStorage.removeItem(PREFIX + 'activeExam'); } catch (x) {} } },

    /* ---- Reset everything ---- */
    resetAll() {
      try {
        Object.keys(localStorage).filter(k => k.startsWith(PREFIX) && k !== PREFIX + 'theme')
          .forEach(k => localStorage.removeItem(k));
      } catch (e) {}
    }
  };

  App.Store = Store;
})();
