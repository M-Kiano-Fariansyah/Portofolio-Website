/* =========================================================
   Main Application Bootstrap
   ========================================================= */

(function () {
  const mainEl = document.getElementById('app-main');

  function renderCurrentChapter(shouldScrollTop = false) {
    const chapterId = window.AppNavigation.getChapterFromHash();

    window.AppTheme.applyTheme(chapterId);
    window.AppNavigation.updateIndicator(chapterId);
    window.AppLanguage.updateStaticElements();
    window.AppLanguage.updateLangButtons();

    mainEl.innerHTML = window.AppChapters.render(chapterId);
    window.AppChapters.bindChapterEvents(chapterId, () => renderCurrentChapter(false));

    if (shouldScrollTop) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  // Initial render
  if (!window.location.hash) {
    window.location.hash = '#/chapter/00';
  }
  renderCurrentChapter(false);

  // Hash route listener
  window.addEventListener('hashchange', () => {
    window.AppChapters.closeCaseStudyModal();
    renderCurrentChapter(true);
  });

  // Language switcher listeners
  document.getElementById('lang-en').addEventListener('click', () => {
    window.AppLanguage.setLang('en');
    renderCurrentChapter(false);
    window.AppNavigation.renderOverlayList(window.AppNavigation.getChapterFromHash());
  });

  document.getElementById('lang-id').addEventListener('click', () => {
    window.AppLanguage.setLang('id');
    renderCurrentChapter(false);
    window.AppNavigation.renderOverlayList(window.AppNavigation.getChapterFromHash());
  });

  // Overlay controls
  document.getElementById('open-overlay-btn').addEventListener('click', () => {
    window.AppNavigation.openOverlay(window.AppNavigation.getChapterFromHash());
  });

  document.getElementById('close-overlay-btn').addEventListener('click', () => {
    window.AppNavigation.closeOverlay();
  });

  // Close modal when clicking backdrop
  const modalBackdrop = document.getElementById('case-study-modal');
  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) {
      window.AppChapters.closeCaseStudyModal();
    }
  });

  // Escape key closes overlay or modal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      window.AppNavigation.closeOverlay();
      window.AppChapters.closeCaseStudyModal();
    }
  });
})();
