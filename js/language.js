/* =========================================================
   Centralized Bilingual Dictionary & State (EN / ID)
   ========================================================= */

window.AppLanguage = (function () {
  const TRANSLATIONS = {
    en: {
      brand: 'Muhammad Kiano Fariansyah',
      portfolio_label: 'DEVELOPER PORTFOLIO / VOL. 01',
      chapters_btn: 'CHAPTERS',
      close_btn: 'CLOSE',
      next_chapter: 'NEXT CHAPTER',
      prev_chapter: 'PREVIOUS',
      back_to_start: 'BACK TO BEGINNING',

      ch00_name: 'THE BEGINNING',
      ch00_desc: 'Introduction, thesis, and the person behind the questions.',
      ch01_name: 'THE CURIOSITY',
      ch01_desc: 'The origin story and the questions that sparked exploration.',
      ch02_name: 'THE LEARNING CURVE',
      ch02_desc: 'An interactive timeline of skills as ongoing exploration areas.',
      ch03_name: 'THE LABORATORY',
      ch03_desc: 'Real projects, case studies, processes, and honest reflections.',
      ch04_name: 'THE EVIDENCE',
      ch04_desc: 'Milestones, certifications, competitions, and training.',
      ch05_name: 'THE PHILOSOPHY',
      ch05_desc: 'Core principles that guide how I learn and build technology.',
      ch06_name: 'THE NEXT CHAPTER',
      ch06_desc: 'Open doors, contact channels, and continuing the story.',

      hero_headline: 'THE WORLD IS BUILT BY QUESTIONS.',
      hero_sub: 'And I am here to explore the answers.',
      hero_bilingual_note: 'Dunia dibangun oleh pertanyaan. Dan aku hadir untuk menjelajahi jawabannya.',
      hero_cta: 'EXPLORE MY STORY',

      ch01_headline: 'IT STARTED WITH A QUESTION.',
      ch01_intro: 'Before writing a single line of code, technology felt like a quiet magic trick. Curiosity turned admiration into dissection—asking how things really work beneath the surface.',
      q1_title: 'How do websites actually work?',
      q1_body: 'From typing a URL to seeing pixels painted on glass, discovering HTML, CSS, and the browser rendering pipeline opened a world of structured creativity.',
      q2_title: 'How are applications developed?',
      q2_body: 'Moving beyond static pages into state, logic, interactivity, and systems that respond thoughtfully to human input.',
      q3_title: 'How does artificial intelligence work?',
      q3_body: 'Looking past the buzzwords to understand patterns, probabilities, training data, and how machines approximate reasoning.',
      q4_title: 'How can data reveal meaningful information?',
      q4_body: 'Transforming raw numbers into stories, insights, and clear visual signals that help people make better decisions.',
      q5_title: 'How can technology solve real-world problems?',
      q5_body: 'Keeping the focus grounded: code is only as useful as the human challenge it helps simplify or elevate.',

      ch02_headline: 'THE LEARNING CURVE.',
      ch02_sub: 'Not a rigid checklist of mastery percentages, but an ongoing map of exploration areas.',
      skill_01_title: 'HTML & CSS',
      skill_01_note: 'Semantics, editorial typography, responsive grids, and accessibility fundamentals.',
      skill_02_title: 'JavaScript',
      skill_02_note: 'Interactive logic, DOM manipulation, asynchronous workflows, and problem solving.',
      skill_03_title: 'Python',
      skill_03_note: 'Automation scripts, data handling, analytical thinking, and backend foundations.',
      skill_04_title: 'React & TypeScript',
      skill_04_note: 'Exploring component architecture, typed interfaces, and modern frontend development.',
      skill_05_title: 'Data Science & AI',
      skill_05_note: 'Exploratory analysis, modeling concepts, and integrating AI tools responsibly.',

      ch03_headline: 'THE LABORATORY.',
      ch03_sub: 'Selected experiments and projects documented honestly—from initial spark to reflection.',
      cs_idea: '01. The Idea',
      cs_problem: '02. The Problem',
      cs_process: '03. The Process',
      cs_tech: '04. The Technology',
      cs_outcome: '05. The Outcome',
      cs_reflection: '06. The Reflection',
      open_case: 'READ CASE STUDY',
      close_case: 'CLOSE CASE STUDY',

      ch04_headline: 'THE EVIDENCE.',
      ch04_sub: 'Milestones along the journey. Replace placeholders with your verified credentials.',
      cat_all: 'ALL',
      cat_comp: 'COMPETITIONS',
      cat_cert: 'CERTIFICATIONS',
      cat_train: 'CODING TRAINING',
      cat_rec: 'RECOGNITION',

      ch05_headline: 'WHAT DOES IT MEAN TO CREATE?',
      p1_title: 'Curiosity over certainty.',
      p1_desc: 'Staying open to asking better questions rather than pretending to have every answer.',
      p2_title: 'Progress over perfection.',
      p2_desc: 'Shipping honest work, learning from friction, and iterating continuously.',
      p3_title: 'Technology with purpose.',
      p3_desc: 'Building tools that respect attention, solve real needs, and carry human intention.',

      ch06_headline: 'THE STORY IS STILL BEING WRITTEN.',
      ch06_sub: 'There are still questions to explore, ideas to build, and problems worth solving.',
      ch06_closing: 'THE UNFINISHED JOURNEY — Not a destination. But a journey in progress.',
      email_label: 'EMAIL',
      github_label: 'GITHUB',
      linkedin_label: 'LINKEDIN',
      resume_label: 'RESUME',
    },
    id: {
      brand: 'Muhammad Kiano Fariansyah',
      portfolio_label: 'PORTOFOLIO DEVELOPER / VOL. 01',
      chapters_btn: 'BAB',
      close_btn: 'TUTUP',
      next_chapter: 'BAB BERIKUTNYA',
      prev_chapter: 'SEBELUMNYA',
      back_to_start: 'KEMBALI KE AWAL',

      ch00_name: 'AWAL MULA',
      ch00_desc: 'Perkenalan, tesis, dan sosok di balik pertanyaan-pertanyaan.',
      ch01_name: 'RASA INGIN TAHU',
      ch01_desc: 'Kisah asal mula dan pertanyaan yang memicu eksplorasi.',
      ch02_name: 'KURVA BELAJAR',
      ch02_desc: 'Linimasa interaktif keahlian sebagai ruang eksplorasi berkelanjutan.',
      ch03_name: 'LABORATORIUM',
      ch03_desc: 'Proyek nyata, studi kasus, proses, dan refleksi jujur.',
      ch04_name: 'BUKTI PERJALANAN',
      ch04_desc: 'Pencapaian, sertifikasi, kompetisi, dan pelatihan.',
      ch05_name: 'FILOSOFI',
      ch05_desc: 'Prinsip inti yang membimbing cara saya belajar dan membangun teknologi.',
      ch06_name: 'BAB BERIKUTNYA',
      ch06_desc: 'Pintu terbuka, kanal kontak, dan kelanjutan cerita.',

      hero_headline: 'DUNIA DIBANGUN OLEH PERTANYAAN.',
      hero_sub: 'Dan aku hadir untuk menjelajahi jawabannya.',
      hero_bilingual_note: 'The world is built by questions. And I am here to explore the answers.',
      hero_cta: 'JELAJAHI CERITAKU',

      ch01_headline: 'SEMUA DIMULAI DARI SEBUAH PERTANYAAN.',
      ch01_intro: 'Sebelum menulis satu baris kode pun, teknologi terasa seperti trik sulap yang sunyi. Rasa ingin tahu mengubah kekaguman menjadi pembongkaran—bertanya bagaimana semuanya benar-benar bekerja di balik layar.',
      q1_title: 'Bagaimana cara kerja sebuah website?',
      q1_body: 'Dari mengetik URL hingga piksel tampil di layar, memahami HTML, CSS, dan cara kerja browser membuka dunia kreativitas yang terstruktur.',
      q2_title: 'Bagaimana aplikasi dikembangkan?',
      q2_body: 'Melangkah lebih jauh dari halaman statis menuju state, logika, interaktivitas, dan sistem yang merespons input manusia secara cerdas.',
      q3_title: 'Bagaimana cara kerja kecerdasan buatan?',
      q3_body: 'Melihat melampaui tren untuk memahami pola, probabilitas, data latih, dan bagaimana mesin mendekati proses penalaran.',
      q4_title: 'Bagaimana data mengungkap informasi bermakna?',
      q4_body: 'Mengubah angka mentah menjadi cerita, wawasan, dan sinyal visual jernih yang membantu pengambilan keputusan lebih baik.',
      q5_title: 'Bagaimana teknologi menyelesaikan masalah nyata?',
      q5_body: 'Menjaga fokus tetap membumi: kode hanya berguna sejauh masalah manusia yang dapat disederhanakan atau ditingkatkan.',

      ch02_headline: 'KURVA BELAJAR.',
      ch02_sub: 'Bukan daftar persentase penguasaan yang kaku, melainkan peta ruang eksplorasi yang terus berjalan.',
      skill_01_title: 'HTML & CSS',
      skill_01_note: 'Semantik, tipografi editorial, grid responsif, dan fundamental aksesibilitas.',
      skill_02_title: 'JavaScript',
      skill_02_note: 'Logika interaktif, manipulasi DOM, alur asinkron, dan pemecahan masalah.',
      skill_03_title: 'Python',
      skill_03_note: 'Skrip otomatisasi, pengolahan data, pemikiran analitis, dan dasar backend.',
      skill_04_title: 'React & TypeScript',
      skill_04_note: 'Mengeksplorasi arsitektur komponen, antarmuka bertipe, dan pengembangan frontend modern.',
      skill_05_title: 'Data Science & AI',
      skill_05_note: 'Analisis eksploratif, konsep pemodelan, dan integrasi alat AI secara bertanggung jawab.',

      ch03_headline: 'LABORATORIUM.',
      ch03_sub: 'Eksperimen dan proyek pilihan yang didokumentasikan secara jujur—dari percikan awal hingga refleksi.',
      cs_idea: '01. Ide',
      cs_problem: '02. Masalah',
      cs_process: '03. Proses',
      cs_tech: '04. Teknologi',
      cs_outcome: '05. Hasil',
      cs_reflection: '06. Refleksi',
      open_case: 'BACA STUDI KASUS',
      close_case: 'TUTUP STUDI KASUS',

      ch04_headline: 'BUKTI PERJALANAN.',
      ch04_sub: 'Tonggak pencapaian sepanjang perjalanan. Ganti placeholder dengan kredensial asli Anda.',
      cat_all: 'SEMUA',
      cat_comp: 'KOMPETISI',
      cat_cert: 'SERTIFIKASI',
      cat_train: 'PELATIHAN KODING',
      cat_rec: 'PENGHARGAAN',

      ch05_headline: 'APA ARTINYA BERKARYA?',
      p1_title: 'Rasa ingin tahu di atas kepastian.',
      p1_desc: 'Tetap terbuka untuk mengajukan pertanyaan yang lebih baik daripada berpura-pura memiliki semua jawaban.',
      p2_title: 'Kemajuan di atas kesempurnaan.',
      p2_desc: 'Merilis karya yang jujur, belajar dari hambatan, dan beriterasi secara berkelanjutan.',
      p3_title: 'Teknologi dengan tujuan.',
      p3_desc: 'Membangun alat yang menghargai perhatian, menjawab kebutuhan nyata, dan memiliki niat kemanusiaan.',

      ch06_headline: 'CERITA INI MASIH TERUS DITULIS.',
      ch06_sub: 'Masih ada pertanyaan untuk dijelajahi, ide untuk dibangun, dan masalah yang layak diselesaikan.',
      ch06_closing: 'THE UNFINISHED JOURNEY — Bukan tujuan akhir. Melainkan perjalanan yang sedang berlangsung.',
      email_label: 'EMAIL',
      github_label: 'GITHUB',
      linkedin_label: 'INSTAGRAM',
      resume_label: 'RESUME',
    },
  };

  let currentLang = localStorage.getItem('tuj_lang') === 'id' ? 'id' : 'en';

  function getLang() {
    return currentLang;
  }

  function setLang(lang) {
    currentLang = lang === 'id' ? 'id' : 'en';
    localStorage.setItem('tuj_lang', currentLang);
    document.documentElement.lang = currentLang;
    updateStaticElements();
    updateLangButtons();
  }

  function t(key) {
    return (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang][key]) || key;
  }

  function updateStaticElements() {
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key) el.textContent = t(key);
    });
  }

  function updateLangButtons() {
    const enBtn = document.getElementById('lang-en');
    const idBtn = document.getElementById('lang-id');
    if (enBtn && idBtn) {
      enBtn.classList.toggle('active', currentLang === 'en');
      idBtn.classList.toggle('active', currentLang === 'id');
    }
  }

  return { getLang, setLang, t, updateStaticElements, updateLangButtons };
})();
