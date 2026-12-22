/* =========================================================
   Chapters Data & Interactive Rendering (00 - 06)
   ========================================================= */

window.AppChapters = (function () {
  const CHAPTER_META = [
    { id: '00', titleKey: 'ch00_name', descKey: 'ch00_desc' },
    { id: '01', titleKey: 'ch01_name', descKey: 'ch01_desc' },
    { id: '02', titleKey: 'ch02_name', descKey: 'ch02_desc' },
    { id: '03', titleKey: 'ch03_name', descKey: 'ch03_desc' },
    { id: '04', titleKey: 'ch04_name', descKey: 'ch04_desc' },
    { id: '05', titleKey: 'ch05_name', descKey: 'ch05_desc' },
    { id: '06', titleKey: 'ch06_name', descKey: 'ch06_desc' },
  ];

  const PROJECTS = [
    {
      id: 'pintara-edu',
      number: '01',
      title: 'Pintara Edu',
      category: { en: 'EdTech Platform', id: 'Platform EdTech' },
      year: '2025—2026',
      stack: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js'],
      idea: {
        en: 'An interactive learning companion designed to make structured study resources clearer and more engaging for students.',
        id: 'Pendamping belajar interaktif yang dirancang agar materi belajar terstruktur terasa lebih jelas dan menarik bagi siswa.',
      },
      problem: {
        en: 'Many educational portals feel cluttered and overwhelming, making it difficult for learners to focus on core concepts step by step.',
        id: 'Banyak portal pendidikan terasa penuh dan membingungkan, sehingga menyulitkan pelajar untuk fokus pada konsep inti secara bertahap.',
      },
      process: {
        en: 'Started with user flow sketches, wireframed a distraction-free reading layout, and iteratively refined component states through peer feedback.',
        id: 'Dimulai dari sketsa alur pengguna, membuat wireframe tata letak baca bebas distraksi, dan menyempurnakan komponen secara bertahap.',
      },
      technology: {
        en: 'Built with modular component architecture, strict typing patterns, and responsive grid layouts optimized for both desktop and mobile study.',
        id: 'Dibangun dengan arsitektur komponen modular, pola pengetikan ketat, dan tata letak grid responsif untuk desktop maupun ponsel.',
      },
      outcome: {
        en: 'Delivered a functional prototype demonstrating structured course navigation and clean editorial readability (metrics not fabricated).',
        id: 'Menghasilkan prototipe fungsional yang mendemonstrasikan navigasi materi terstruktur dan keterbacaan editorial yang bersih (tanpa metrik rekaan).',
      },
      reflection: {
        en: 'Designing for learning taught me that removing unnecessary UI elements is often more valuable than adding new features.',
        id: 'Merancang untuk pembelajaran mengajarkan saya bahwa mengurangi elemen UI yang tidak perlu sering kali lebih berharga daripada menambah fitur baru.',
      },
    },
    {
      id: 'tekuviora',
      number: '02',
      title: 'TEKUVIORA',
      category: { en: 'Creative Digital Space', id: 'Ruang Digital Kreatif' },
      year: '2025',
      stack: ['HTML5', 'CSS3', 'JavaScript', 'Editorial UI'],
      idea: {
        en: 'An experimental brand and web showcase exploring bold typography, motion rhythm, and asymmetrical grid storytelling.',
        id: 'Eksplorasi merek dan showcase web eksperimental yang memadukan tipografi berani, ritme animasi, dan grid asimetris.',
      },
      problem: {
        en: 'Conventional template-driven sites often lack personality and fail to create a memorable visual atmosphere for digital stories.',
        id: 'Situs berbasis template konvensional sering kehilangan kepribadian dan gagal menciptakan atmosfer visual yang berkesan.',
      },
      process: {
        en: 'Explored brutalist editorial references, established a strict typography scale, and choreographed restrained entrance animations.',
        id: 'Mengeksplorasi referensi editorial brutalist, menetapkan skala tipografi ketat, dan merancang animasi masuk yang terkendali.',
      },
      technology: {
        en: 'Crafted with semantic markup, CSS custom properties for adaptive contrast, and fluid keyframe animations.',
        id: 'Dirancang dengan markup semantik, CSS custom properties untuk kontras adaptif, dan animasi keyframe yang halus.',
      },
      outcome: {
        en: 'Created an interactive visual playground that serves as a living design system reference for future editorial web projects.',
        id: 'Menciptakan playground visual interaktif yang menjadi referensi sistem desain hidup untuk proyek web editorial selanjutnya.',
      },
      reflection: {
        en: 'Negative space is an active design element—it gives typography room to breathe and lets ideas land naturally.',
        id: 'Ruang kosong adalah elemen desain yang aktif—ia memberi tipografi ruang bernapas agar gagasan tersampaikan secara alami.',
      },
    },
    {
      id: 'ai-experiments',
      number: '03',
      title: 'AI Experiments',
      category: { en: 'R&D / Exploration', id: 'R&D / Eksplorasi' },
      year: '2024—2026',
      stack: ['Python', 'Data Science', 'JavaScript', 'APIs'],
      idea: {
        en: 'A collection of small prototypes investigating how machine learning models and language APIs can assist everyday creative workflows.',
        id: 'Kumpulan prototipe kecil yang meneliti bagaimana model pembelajaran mesin dan API bahasa dapat membantu alur kerja kreatif sehari-hari.',
      },
      problem: {
        en: 'Understanding AI requires moving past passive reading and actually building small, testable experiments to observe model behavior and limits.',
        id: 'Memahami AI membutuhkan praktik langsung dengan membangun eksperimen kecil yang bisa diuji untuk mengamati perilaku dan batasan model.',
      },
      process: {
        en: 'Documented hypotheses, wrote Python notebooks for data exploration, and connected simple web interfaces to test real inputs.',
        id: 'Mendokumentasikan hipotesis, menulis notebook Python untuk eksplorasi data, dan menghubungkan antarmuka web sederhana untuk menguji input nyata.',
      },
      technology: {
        en: 'Python for scripting and data handling, paired with lightweight web frontends for interactive prompt and output inspection.',
        id: 'Python untuk scripting dan pengolahan data, dipadukan dengan frontend web ringan untuk inspeksi input dan output interaktif.',
      },
      outcome: {
        en: 'Built an evolving personal lab log that deepens practical intuition around data quality, prompt structure, and model limitations.',
        id: 'Membangun catatan laboratorium pribadi yang terus berkembang untuk memperdalam intuisi praktis tentang kualitas data dan batasan model.',
      },
      reflection: {
        en: 'AI is most meaningful when framed as a thoughtful collaborator rather than a black-box replacement for human judgment.',
        id: 'AI paling bermakna ketika diposisikan sebagai kolaborator yang cermat, bukan pengganti kotak hitam bagi pertimbangan manusia.',
      },
    },
    {
      id: 'other-web-apps',
      number: '04',
      title: 'Other Web Applications',
      category: { en: 'Utilities & Sandbox', id: 'Utilitas & Sandbox' },
      year: '2023—2025',
      stack: ['HTML', 'CSS', 'JavaScript', 'Responsive UI'],
      idea: {
        en: 'Various focused web utilities, UI micro-interactions, and responsive layout studies crafted while mastering frontend fundamentals.',
        id: 'Berbagai utilitas web terfokus, mikro-interaksi UI, dan studi tata letak responsif yang dibuat saat mendalami fundamental frontend.',
      },
      problem: {
        en: 'Solid engineering habits come from repeatedly solving small, concrete problems—from state management to accessible keyboard navigation.',
        id: 'Kebiasaan rekayasa yang kuat lahir dari berulang kali menyelesaikan masalah kecil yang konkret—dari manajemen state hingga aksesibilitas keyboard.',
      },
      process: {
        en: 'Each mini-project started as a single weekend question, built cleanly from scratch without relying on heavy starter templates.',
        id: 'Setiap proyek mini dimulai dari satu pertanyaan akhir pekan, dibangun bersih dari nol tanpa bergantung pada template berat.',
      },
      technology: {
        en: 'Semantic HTML, modern CSS Grid/Flexbox, and vanilla JavaScript ES6+ patterns.',
        id: 'HTML semantik, CSS Grid/Flexbox modern, dan pola JavaScript ES6+ murni.',
      },
      outcome: {
        en: 'A growing archive of practical code patterns that accelerate how new ideas move from sketch to working browser prototype.',
        id: 'Arsip pola kode praktis yang terus bertambah untuk mempercepat transformasi ide baru dari sketsa menjadi prototipe di browser.',
      },
      reflection: {
        en: 'Small finished experiments teach more than grand unfinished plans.',
        id: 'Eksperimen kecil yang selesai mengajarkan lebih banyak daripada rencana besar yang tak kunjung selesai.',
      },
    },
  ];

  const MILESTONES = [
    { id: '01', cat: 'COMPETITIONS', year: '2025', title: 'Juara 1 Speed Coding Tingkat SMP', org: 'BBPSDMP Komdigi Makassar' },
    { id: '02', cat: 'CERTIFICATIONS', year: '2025', title: 'Sertifikasi Pelatihan Coding', org: 'BBPSDMP Komdigi Makassar' },
    { id: '03', cat: 'TRAINING', year: '2025', title: 'Bootcamp AI Auto-Vision', org: 'Koding Next Makassar' },
    { id: '04', cat: 'COMPETITIONS', year: '2025', title: 'Top 10 Finalis Lomba Coding', org: 'Koding Next Makassar' },
  ];

  // State for interactive chapters
  let activeQuestionIdx = 0;
  let activeSkillIdx = 0;
  let activeEvidenceFilter = 'ALL';

  function footerNav(prevId, nextId) {
    const t = window.AppLanguage.t;
    const prevMeta = CHAPTER_META.find((c) => c.id === prevId);
    const nextMeta = CHAPTER_META.find((c) => c.id === nextId);

    return `
      <div class="chapter-footer-nav">
        <div class="chapter-footer-inner">
          ${prevMeta ? `
            <a href="#/chapter/${prevMeta.id}" class="footer-prev-link" data-route="${prevMeta.id}">
              <span>←</span>
              <span>${t('prev_chapter')} — ${t(prevMeta.titleKey)}</span>
            </a>
          ` : `<span class="eyebrow muted">THE UNFINISHED JOURNEY</span>`}
          ${nextMeta ? `
            <a href="#/chapter/${nextMeta.id}" class="footer-next-link" data-route="${nextMeta.id}">
              <span>${t('next_chapter')} — ${t(nextMeta.titleKey)}</span>
              <span>→</span>
            </a>
          ` : ''}
        </div>
      </div>
    `;
  }

  function renderChapter00() {
    const t = window.AppLanguage.t;
    return `
      <section class="chapter-section anim-fade-in">
        <div class="container" style="margin-top:auto;margin-bottom:auto;">
          <div class="hero-meta-bar anim-fade-up">
            <span class="eyebrow">CHAPTER 00 — ${t('ch00_name')}</span>
            <span class="eyebrow muted">${t('portfolio_label')}</span>
          </div>

          <h1 class="hero-headline anim-fade-up delay-1">${t('hero_headline')}</h1>

          <div class="hero-bottom-grid">
            <div class="anim-fade-up delay-2">
              <p class="hero-sub">${t('hero_sub')}</p>
              <p class="hero-bilingual">${t('hero_bilingual_note')}</p>
            </div>
            <div class="hero-cta-wrap anim-fade-up delay-3">
              <a href="#/chapter/01" class="hero-cta-btn" data-route="01">
                <span>${t('hero_cta')}</span>
                <span aria-hidden="true">↘</span>
              </a>
            </div>
          </div>
        </div>

        <div class="container">
          <div class="hero-colophon">
            <span>${t('brand')}</span>
            <span>THE UNFINISHED JOURNEY</span>
            <span>00 / 06</span>
          </div>
        </div>
      </section>
    `;
  }

  function renderChapter01() {
    const t = window.AppLanguage.t;
    const questions = [
      { num: '01', title: t('q1_title'), body: t('q1_body') },
      { num: '02', title: t('q2_title'), body: t('q2_body') },
      { num: '03', title: t('q3_title'), body: t('q3_body') },
      { num: '04', title: t('q4_title'), body: t('q4_body') },
      { num: '05', title: t('q5_title'), body: t('q5_body') },
    ];

    const listHtml = questions.map((item, idx) => {
      const isOpen = idx === activeQuestionIdx;
      return `
        <div class="accordion-item">
          <button class="accordion-trigger" data-q-idx="${idx}" aria-expanded="${isOpen}">
            <div class="accordion-left">
              <span class="accordion-num">${item.num}</span>
              <span class="accordion-title">${item.title}</span>
            </div>
            <span class="accordion-icon" aria-hidden="true">${isOpen ? '−' : '+'}</span>
          </button>
          <div class="accordion-panel ${isOpen ? 'anim-slide-down' : ''}" ${isOpen ? '' : 'hidden'}>
            ${item.body}
          </div>
        </div>
      `;
    }).join('');

    return `
      <section class="chapter-section anim-fade-in">
        <div class="container">
          <span class="eyebrow muted">CHAPTER 01 — ${t('ch01_name')}</span>
          <div class="ch01-header-grid">
            <h1 class="section-headline anim-fade-up">${t('ch01_headline')}</h1>
            <p class="ch01-intro anim-fade-up delay-1">${t('ch01_intro')}</p>
          </div>
          <div class="accordion-list">${listHtml}</div>
        </div>
        ${footerNav('00', '02')}
      </section>
    `;
  }

  function renderChapter02() {
    const t = window.AppLanguage.t;
    const stages = [
      { id: '01', title: t('skill_01_title'), note: t('skill_01_note'), phase: 'FOUNDATION' },
      { id: '02', title: t('skill_02_title'), note: t('skill_02_note'), phase: 'INTERACTIVITY' },
      { id: '03', title: t('skill_03_title'), note: t('skill_03_note'), phase: 'LOGIC & DATA' },
      { id: '04', title: t('skill_04_title'), note: t('skill_04_note'), phase: 'ARCHITECTURE' },
      { id: '05', title: t('skill_05_title'), note: t('skill_05_note'), phase: 'EXPLORATION' },
    ];

    const active = stages[activeSkillIdx] || stages[0];

    const buttonsHtml = stages.map((stage, idx) => `
      <button class="timeline-btn ${idx === activeSkillIdx ? 'active' : ''}" data-skill-idx="${idx}">
        <div class="timeline-btn-left">
          <span class="timeline-num">${stage.id}</span>
          <span class="timeline-title">${stage.title}</span>
        </div>
        <span class="timeline-phase">${stage.phase}</span>
      </button>
    `).join('');

    return `
      <section class="chapter-section anim-fade-in">
        <div class="container">
          <span class="eyebrow">CHAPTER 02 — ${t('ch02_name')}</span>
          <h1 class="section-headline anim-fade-up" style="margin-top:1.5rem;">${t('ch02_headline')}</h1>
          <p class="section-sub anim-fade-up delay-1">${t('ch02_sub')}</p>

          <div class="timeline-grid">
            <div class="timeline-list">${buttonsHtml}</div>
            <div class="timeline-detail-wrap">
              <div class="timeline-card anim-fade-up" key="${active.id}">
                <div class="timeline-card-meta">
                  <span>STAGE ${active.id}</span>
                  <span>${active.phase}</span>
                </div>
                <h2 class="timeline-card-title">${active.title}</h2>
                <p class="timeline-card-quote">“${active.note}”</p>
              </div>
            </div>
          </div>
        </div>
        ${footerNav('01', '03')}
      </section>
    `;
  }

  function renderChapter03() {
    const t = window.AppLanguage.t;
    const lang = window.AppLanguage.getLang();

    const cardsHtml = PROJECTS.map((project, idx) => `
      <button class="project-card ${idx % 2 === 1 ? 'offset' : ''} anim-fade-up delay-${Math.min(idx + 1, 5)}" data-project-id="${project.id}">
        <div>
          <div class="project-meta">
            <span>${project.number} / ${project.category[lang]}</span>
            <span>${project.year}</span>
          </div>
          <h2 class="project-title">${project.title}</h2>
          <p class="project-idea">${project.idea[lang]}</p>
        </div>
        <div class="project-card-footer">
          <div class="project-stack">
            ${project.stack.map((s) => `<span class="stack-tag">${s}</span>`).join('')}
          </div>
          <span class="project-cta">${t('open_case')} ↗</span>
        </div>
      </button>
    `).join('');

    return `
      <section class="chapter-section anim-fade-in">
        <div class="container">
          <span class="eyebrow muted">CHAPTER 03 — ${t('ch03_name')}</span>
          <h1 class="section-headline anim-fade-up" style="margin-top:1.5rem;">${t('ch03_headline')}</h1>
          <p class="section-sub anim-fade-up delay-1">${t('ch03_sub')}</p>
          <div class="projects-grid">${cardsHtml}</div>
        </div>
        ${footerNav('02', '04')}
      </section>
    `;
  }

  function renderChapter04() {
    const t = window.AppLanguage.t;
    const tabs = [
      { key: 'ALL', label: t('cat_all') },
      { key: 'COMPETITIONS', label: t('cat_comp') },
      { key: 'CERTIFICATIONS', label: t('cat_cert') },
      { key: 'TRAINING', label: t('cat_train') },
      { key: 'RECOGNITION', label: t('cat_rec') },
    ];

    const visible = activeEvidenceFilter === 'ALL'
      ? MILESTONES
      : MILESTONES.filter((m) => m.cat === activeEvidenceFilter);

    const tabsHtml = tabs.map((tab) => `
      <button class="filter-btn ${activeEvidenceFilter === tab.key ? 'active' : ''}" data-filter="${tab.key}">
        ${tab.label}
      </button>
    `).join('');

    const rowsHtml = visible.map((item) => `
      <div class="evidence-row anim-fade-in">
        <div class="evidence-left">
          <span class="evidence-num">${item.id}</span>
          <div>
            <h2 class="evidence-title">${item.title}</h2>
            <p class="evidence-org">${item.org}</p>
          </div>
        </div>
        <div class="evidence-right">
          <span>${item.cat}</span>
          <span>${item.year}</span>
        </div>
      </div>
    `).join('');

    return `
      <section class="chapter-section anim-fade-in">
        <div class="container">
          <span class="eyebrow">CHAPTER 04 — ${t('ch04_name')}</span>
          <h1 class="section-headline anim-fade-up" style="margin-top:1.5rem;">${t('ch04_headline')}</h1>
          <p class="section-sub anim-fade-up delay-1">${t('ch04_sub')}</p>
          <div class="filter-bar">${tabsHtml}</div>
          <div class="evidence-list">${rowsHtml}</div>
        </div>
        ${footerNav('03', '05')}
      </section>
    `;
  }

  function renderChapter05() {
    const t = window.AppLanguage.t;
    const principles = [
      { num: '01', title: t('p1_title'), desc: t('p1_desc') },
      { num: '02', title: t('p2_title'), desc: t('p2_desc') },
      { num: '03', title: t('p3_title'), desc: t('p3_desc') },
    ];

    const listHtml = principles.map((p, idx) => `
      <div class="principle-row anim-fade-up delay-${idx + 1}">
        <span class="principle-num">${p.num}.</span>
        <h2 class="principle-title">${p.title}</h2>
        <p class="principle-desc">${p.desc}</p>
      </div>
    `).join('');

    return `
      <section class="chapter-section anim-fade-in">
        <div class="container">
          <span class="eyebrow muted">CHAPTER 05 — ${t('ch05_name')}</span>
          <h1 class="ch05-headline anim-fade-up">${t('ch05_headline')}</h1>
          <div class="principles-list">${listHtml}</div>
        </div>
        ${footerNav('04', '06')}
      </section>
    `;
  }

  function renderChapter06() {
    const t = window.AppLanguage.t;
    const links = [
      { label: t('email_label'), value: 'kiano200211@gmail.com', href: 'mailto:your.email@example.com' },
      { label: t('github_label'), value: 'github.com/M-Kiano-Fariansyah', href: 'https://github.com/M-Kiano-Fariansyah' },
    ];

    const cardsHtml = links.map((item) => `
      <a href="${item.href}" class="contact-card">
        <div class="contact-card-top">
          <span>${item.label}</span>
          <span aria-hidden="true">↗</span>
        </div>
        <span class="contact-card-value">${item.value}</span>
      </a>
    `).join('');

    return `
      <section class="chapter-section anim-fade-in">
        <div class="container" style="margin-top:auto;margin-bottom:auto;">
          <span class="eyebrow">CHAPTER 06 — ${t('ch06_name')}</span>
          <h1 class="ch06-headline anim-fade-up">${t('ch06_headline')}</h1>
          <p class="ch06-sub anim-fade-up delay-1">${t('ch06_sub')}</p>
          <div class="contact-grid anim-fade-up delay-2">${cardsHtml}</div>
        </div>
        <div class="container">
          <div class="closing-bar">
            <p class="closing-text">${t('ch06_closing')}</p>
            <a href="#/chapter/00" class="back-start-link" data-route="00">
              <span aria-hidden="true">↺</span>
              <span>${t('back_to_start')}</span>
            </a>
          </div>
        </div>
      </section>
    `;
  }

  function openCaseStudyModal(projectId) {
    const project = PROJECTS.find((p) => p.id === projectId);
    if (!project) return;
    const t = window.AppLanguage.t;
    const lang = window.AppLanguage.getLang();
    const modal = document.getElementById('case-study-modal');
    const content = document.getElementById('modal-content');

    content.innerHTML = `
      <div class="modal-header">
        <div>
          <span class="eyebrow muted">CASE STUDY ${project.number} — ${project.year}</span>
          <h2 id="modal-title" class="modal-title">${project.title}</h2>
        </div>
        <button id="close-modal-btn" class="modal-close-btn">${t('close_case')} ✕</button>
      </div>
      <div class="modal-grid">
        <div>
          <h3 class="modal-section-label">${t('cs_idea')}</h3>
          <p class="modal-section-text">${project.idea[lang]}</p>
        </div>
        <div>
          <h3 class="modal-section-label">${t('cs_problem')}</h3>
          <p class="modal-section-text">${project.problem[lang]}</p>
        </div>
        <div>
          <h3 class="modal-section-label">${t('cs_process')}</h3>
          <p class="modal-section-text">${project.process[lang]}</p>
        </div>
        <div>
          <h3 class="modal-section-label">${t('cs_tech')}</h3>
          <p class="modal-section-text">${project.technology[lang]}</p>
        </div>
        <div>
          <h3 class="modal-section-label">${t('cs_outcome')}</h3>
          <p class="modal-section-text">${project.outcome[lang]}</p>
        </div>
        <div>
          <h3 class="modal-section-label">${t('cs_reflection')}</h3>
          <p class="modal-section-reflection">“${project.reflection[lang]}”</p>
        </div>
      </div>
    `;

    modal.hidden = false;
    document.body.style.overflow = 'hidden';

    document.getElementById('close-modal-btn').addEventListener('click', closeCaseStudyModal);
  }

  function closeCaseStudyModal() {
    const modal = document.getElementById('case-study-modal');
    modal.hidden = true;
    document.body.style.overflow = '';
  }

  function bindChapterEvents(chapterId, rerender) {
    if (chapterId === '01') {
      document.querySelectorAll('[data-q-idx]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.getAttribute('data-q-idx'));
          activeQuestionIdx = activeQuestionIdx === idx ? -1 : idx;
          rerender();
        });
      });
    } else if (chapterId === '02') {
      document.querySelectorAll('[data-skill-idx]').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeSkillIdx = Number(btn.getAttribute('data-skill-idx'));
          rerender();
        });
      });
    } else if (chapterId === '03') {
      document.querySelectorAll('[data-project-id]').forEach((card) => {
        card.addEventListener('click', () => {
          openCaseStudyModal(card.getAttribute('data-project-id'));
        });
      });
    } else if (chapterId === '04') {
      document.querySelectorAll('[data-filter]').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeEvidenceFilter = btn.getAttribute('data-filter');
          rerender();
        });
      });
    }
  }

  function render(chapterId) {
    switch (chapterId) {
      case '01': return renderChapter01();
      case '02': return renderChapter02();
      case '03': return renderChapter03();
      case '04': return renderChapter04();
      case '05': return renderChapter05();
      case '06': return renderChapter06();
      case '00':
      default: return renderChapter00();
    }
  }

  return { CHAPTER_META, render, bindChapterEvents, closeCaseStudyModal };
})();
