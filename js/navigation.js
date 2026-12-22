/* =========================================================
   Chapter Navigation & Full-Screen Overlay Controller
   ========================================================= */

window.AppNavigation = (function () {
  function getChapterFromHash() {
    const match = window.location.hash.match(/#\/chapter\/(0[0-6])/);
    return match ? match[1] : '00';
  }

  function navigateTo(chapterId) {
    window.location.hash = `#/chapter/${chapterId}`;
  }

  function updateIndicator(chapterId) {
    const el = document.getElementById('chapter-indicator');
    if (el) el.textContent = `${chapterId} / 06`;
  }

  function renderOverlayList(currentChapter) {
    const list = document.getElementById('overlay-chapter-list');
    if (!list) return;
    const t = window.AppLanguage.t;

    list.innerHTML = window.AppChapters.CHAPTER_META.map((ch) => `
      <li>
        <a href="#/chapter/${ch.id}" class="overlay-link ${ch.id === currentChapter ? 'active' : ''}" data-overlay-route="${ch.id}">
          <div class="overlay-link-left">
            <span class="overlay-num">${ch.id}</span>
            <span class="overlay-name">${t(ch.titleKey)}</span>
          </div>
          <div class="overlay-link-right">
            <span class="overlay-desc">${t(ch.descKey)}</span>
            <span class="overlay-arrow" aria-hidden="true">↗</span>
          </div>
        </a>
      </li>
    `).join('');

    list.querySelectorAll('[data-overlay-route]').forEach((link) => {
      link.addEventListener('click', () => {
        closeOverlay();
      });
    });
  }

  function openOverlay(currentChapter) {
    const overlay = document.getElementById('chapter-overlay');
    if (!overlay) return;
    renderOverlayList(currentChapter);
    overlay.hidden = false;
    overlay.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeOverlay() {
    const overlay = document.getElementById('chapter-overlay');
    if (!overlay) return;
    overlay.hidden = true;
    overlay.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  return {
    getChapterFromHash,
    navigateTo,
    updateIndicator,
    renderOverlayList,
    openOverlay,
    closeOverlay,
  };
})();
