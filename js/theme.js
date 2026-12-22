/* =========================================================
   Adaptive Chapter Theme Controller
   ========================================================= */

window.AppTheme = (function () {
  const THEME_MAP = {
    '00': 'theme-obsidian',
    '01': 'theme-paper',
    '02': 'theme-obsidian',
    '03': 'theme-paper',
    '04': 'theme-obsidian',
    '05': 'theme-lime',
    '06': 'theme-obsidian',
  };

  function applyTheme(chapterId) {
    const body = document.body;
    body.classList.remove('theme-obsidian', 'theme-paper', 'theme-lime');
    const targetTheme = THEME_MAP[chapterId] || 'theme-obsidian';
    body.classList.add(targetTheme);
  }

  return { applyTheme };
})();
