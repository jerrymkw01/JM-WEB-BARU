/* ========================================
   WEBSITE SCRIPT - Jerianto Mokoagow
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initNavbar();
  initMobileMenu();
  initRevealOnScroll();
  initCounters();
  initServiceModal();
  initEbookTOC();
  initFAQ();
  initChecklist();
  initTriase();
  initBookingForm();
  initAIChat();
  initAIQuickChips();
  initSmoothScroll();
  initMotion();
  initPremium();
  initArticleReader();
  initLanguage();
});

/* ========================================
   THEME TOGGLE
   ======================================== */
function initTheme() {
  const themeToggle = document.getElementById('theme-toggle');
  const html = document.documentElement;
  const savedTheme = localStorage.getItem('theme');

  if (savedTheme) {
    html.setAttribute('data-theme', savedTheme);
  }
  updateThemeIcon(savedTheme === 'dark' ? 'dark' : 'light');

  themeToggle.addEventListener('click', () => {
    const current = html.getAttribute('data-theme');
    const newTheme = current === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
  });
}

function updateThemeIcon(theme) {
  const toggle = document.getElementById('theme-toggle');
  const moon = toggle.querySelector('.fa-moon');
  const sun = toggle.querySelector('.fa-sun');
  if (theme === 'dark') {
    moon.style.display = 'none';
    sun.style.display = 'block';
  } else {
    moon.style.display = 'block';
    sun.style.display = 'none';
  }
}

/* ========================================
   NAVBAR SCROLL EFFECT
   ======================================== */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  let lastScrollY = window.scrollY;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    lastScrollY = window.scrollY;
  });
}

/* ========================================
   MOBILE MENU
   ======================================== */
function initMobileMenu() {
  const btn = document.getElementById('mobile-menu-btn');
  const closeBtn = document.getElementById('close-mobile-menu');
  const overlay = document.getElementById('mobile-menu-overlay');
  const links = overlay.querySelectorAll('a');

  function openMenu() {
    overlay.classList.add('active');
    document.body.classList.add('menu-open');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    overlay.classList.remove('active');
    document.body.classList.remove('menu-open');
    document.body.style.overflow = '';
  }

  btn.addEventListener('click', openMenu);
  closeBtn.addEventListener('click', closeMenu);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeMenu();
  });

  links.forEach(link => link.addEventListener('click', closeMenu));
}

/* ========================================
   REVEAL ON SCROLL
   ======================================== */
function initRevealOnScroll() {
  // Tandai elemen agar muncul berjenjang (stagger) saat masuk layar
  const targets = document.querySelectorAll(
    '.section-header, .service-card, .tool-card, .blog-card, .pricing-card, ' +
    '.testimonial-card, .faq-item, .about-visual, .about-content, ' +
    '.ebook-content, .ebook-visual, .contact-info, .contact-map, .booking-card'
  );
  targets.forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = ((i % 4) * 90) + 'ms';
  });

  const reveals = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  reveals.forEach(el => observer.observe(el));

  // Jaring pengaman: elemen yang terlewat tetap ditampilkan
  setTimeout(() => {
    document.querySelectorAll('.reveal:not(.active)').forEach(el => {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight) el.classList.add('active');
    });
  }, 2500);
}

/* ========================================
   COUNTER ANIMATION
   ======================================== */
function initCounters() {
  const counters = document.querySelectorAll('[data-target]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const counter = entry.target;
        const target = +counter.getAttribute('data-target');
        let current = 0;
        const duration = 2000;
        const increment = target / (duration / 16);

        const timer = setInterval(() => {
          current += increment;
          if (current >= target) {
            counter.textContent = target;
            clearInterval(timer);
          } else {
            counter.textContent = Math.floor(current);
          }
        }, 16);

        observer.unobserve(counter);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
}

/* ========================================
   SERVICE MODAL
   ======================================== */
const serviceData = {
  1: {
    title: 'Hukum Korporasi & Kontrak',
    desc: 'Penyusunan dan telaah kontrak strategis dengan fokus pada mitigasi risiko, keseimbangan klausul, dan perlindungan jangka panjang bagi pelaku usaha.',
    features: [
      'MoU & Perjanjian Kerja Sama',
      'NDA & Rahasia Perdagangan',
      'Kontrak Kerja & Kemitraan',
      'Klausul Penting & Mitigasi Risiko',
      'Telaah Hukum Dokumen Exist',
      'Negosiasi Kontrak'
    ],
    docs: ['Kontak Tertulis', 'Perjanjian Kerja Sama', 'NDA', 'Kontrak Kemitraan'],
    stages: ['Konsultasi Awal', 'Pengumpulan Data', 'Penyusunan Draft', 'Telaah & Revisi', 'Finalisasi']
  },
  2: {
    title: 'Non-Litigasi & Penyelesaian Sengketa',
    desc: 'Somasi, counter-somasi, negosiasi, dan analisis hukum terstruktur dengan metode IRAC untuk penyelesaian sengketa strategis di luar pengadilan.',
    features: [
      'Surat Teguran (Somasi)',
      'Counter-Somasi',
      'Analisis Hukum IRAC',
      'Posita & Petitum',
      'Negosiasi & Mediasi',
      'Persetujuan Akhir (Perjanjian Akhir)'
    ],
    docs: ['Somasi', 'Counter-Somasi', 'Posita', 'Petitum', 'Perjanjian Akhir'],
    stages: ['Triase Kasus', 'Analisis Hukum', 'Surat Teguran', 'Negosiasi', 'Penyelesaian']
  },
  3: {
    title: 'Pintar Legalitas Usaha',
    desc: 'Perizinan komersial, pendirian badan usaha (PT, CV, Firma, Usaha Perorangan), NIB melalui OSS, dan penataan struktur entitas agar usaha siap tumbuh.',
    features: [
      'Pendirian PT, CV, Firma',
      'NIB melalui OSS',
      'AD/ART & Struktur Entitas',
      'Audit Legalitas Internal',
      'Perizinan Komersial',
      'Tata Kelola Perusahaan'
    ],
    docs: ['Akta Pendirian', 'NIB', 'AD/ART', 'SK Kemenkumham', 'Surat Keterangan Domisili'],
    stages: ['Konsultasi Bentuk Usaha', 'Pengumpulan Dokumen', 'Pengajuan OSS', 'Penerbitan NIB', 'Tata Kelola']
  },
  4: {
    title: 'Karya Digital & E-Books',
    desc: 'Panduan praktis yang disusun dari pengalaman lapangan, tersedia untuk dipelajari kapan saja, termasuk e-book unggulan Mahir Menyusun Posita & Petitum.',
    features: [
      'E-Book Hukum Praktis',
      'Panduan Posita & Petitum',
      'Materi Edukasi Hukum',
      'Akses via Lynk.id',
      'Template Dokumen Hukum',
      'Checklist Legalitas'
    ],
    docs: ['E-Book Posita & Petitum', 'Panduan Somasi', 'Template Kontrak'],
    stages: ['Pilih Materi', 'Pembelian', 'Akses Digital', 'Pembelajaran']
  },
  5: {
    title: 'Audit Legalitas & Tata Kelola',
    desc: 'Pemeriksaan kepatuhan badan usaha: dokumen perusahaan, perizinan, kontrak berjalan, dan tata kelola internal agar risiko hukum terdeteksi sejak dini dan terpetakan dengan rapi.',
    features: [
      'Audit Dokumen Perusahaan',
      'Matriks Risiko Kepatuhan',
      'Checklist Perizinan Berusaha',
      'Rekomendasi Tata Kelola',
      'Rencana Tindak Lanjut'
    ],
    docs: ['Laporan Audit Legalitas', 'Matriks Risiko Kepatuhan', 'Checklist Perizinan', 'Rencana Tindak Lanjut'],
    stages: ['Inventaris Dokumen', 'Pemeriksaan', 'Pemetaan Risiko', 'Laporan', 'Pendampingan Tindak Lanjut']
  },
  6: {
    title: 'Konsultasi Hukum Online',
    desc: 'Pendampingan hukum jarak jauh untuk pelaku usaha di seluruh Indonesia: konsultasi video call, telaah dokumen daring, dan arahan langkah hukum yang jelas tanpa harus datang ke Manado.',
    features: [
      'Konsultasi Video Call',
      'Telaah Dokumen Jarak Jauh',
      'Pendampingan Negosiasi Daring',
      'Ringkasan Langkah Hukum Tertulis',
      'Tindak Lanjut via WhatsApp'
    ],
    docs: ['Ringkasan Konsultasi', 'Memo Langkah Hukum', 'Draf Dokumen Hasil Telaah'],
    stages: ['Booking Online', 'Kirim Dokumen', 'Sesi Konsultasi', 'Ringkasan & Rekomendasi']
  }
};

function initServiceModal() {
  const modal = document.getElementById('service-modal');
  const closeBtn = document.getElementById('close-service-modal');
  const content = document.getElementById('service-modal-content');

  window.openServiceModal = (id) => {
    const data = serviceData[id];
    content.innerHTML = `
      <div class="service-modal-header">
        <h3 class="service-modal-title">${data.title}</h3>
        <p class="service-modal-desc">${data.desc}</p>
      </div>
      <div class="service-modal-section">
        <h4 style="font-weight:700; color:var(--color-text); margin-bottom:0.75rem;">Dokumen yang Dihasilkan:</h4>
        <ul class="service-modal-features">
          ${data.docs.map(d => `<li><i class="fas fa-file"></i> ${d}</li>`).join('')}
        </ul>
      </div>
      <div class="service-modal-section" style="margin-top:1.5rem;">
        <h4 style="font-weight:700; color:var(--color-text); margin-bottom:0.75rem;">Tahapan Penanganan:</h4>
        <ul class="service-modal-features">
          ${data.stages.map((s, i) => `<li><i class="fas fa-arrow-right"></i> ${s}</li>`).join('')}
        </ul>
      </div>
      <div style="margin-top:2rem; text-align:center;">
        <a href="#booking" class="btn btn-primary btn-full">Jadwalkan Konsultasi</a>
      </div>
    `;
    modal.classList.add('open');
  };

  closeBtn.addEventListener('click', () => modal.classList.remove('open'));
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.remove('open');
  });
}

/* ========================================
   E-BOOK TABLE OF CONTENTS — spill daftar isi saja
   Isi modal diambil dari js/lang.js (LANG[ebook.toc])
   ======================================== */
function initEbookTOC() {
  const modal = document.getElementById('ebook-toc-modal');
  const closeBtn = document.getElementById('close-ebook-toc-modal');
  const content = document.getElementById('ebook-toc-content');
  if (!modal || !content) return;

  window.openEbookTOC = () => {
    const lang = window.currentLang === 'en' ? 'en' : 'id';
    const ebook = (typeof LANG !== 'undefined' && LANG[lang] && LANG[lang].ebook) || {};
    const toc = ebook.toc || {};
    const chapters = Array.isArray(toc.chapters) ? toc.chapters : [];
    const esc = (typeof escapeHtml === 'function') ? escapeHtml : (s) => String(s);

    content.innerHTML = `
      <div class="service-modal-header">
        <h3 class="service-modal-title">${esc(toc.title || '')}</h3>
        <p class="service-modal-desc">${esc(toc.subtitle || '')}</p>
      </div>
      <ol class="ebook-toc-list">
        ${chapters.map(c => `<li><i class="fas fa-book-open"></i> ${esc(c)}</li>`).join('')}
      </ol>
      <p class="ebook-toc-note">${esc(toc.note || '')}</p>
      <div style="margin-top:1.5rem; text-align:center;">
        <a href="https://lynk.id/jerrymkw" target="_blank" rel="noopener" class="btn btn-primary btn-full"><i class="fas fa-shopping-cart"></i> ${esc(ebook.cta && ebook.cta.get ? ebook.cta.get : 'Lynk.id')}</a>
      </div>
    `;
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  const close = () => {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  };
  if (closeBtn) closeBtn.addEventListener('click', close);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) close();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) close();
  });
}

/* ========================================
   FAQ ACCORDION
   ======================================== */
function initFAQ() {
  // Already handled via inline onclick, but we ensure state
}

/* toggleFAQ global */
window.toggleFAQ = (el) => {
  const item = el.parentElement;
  const answer = item.querySelector('.faq-answer');
  const icon = el.querySelector('.faq-icon');
  const isOpen = item.classList.contains('open');

  // Close others
  document.querySelectorAll('.faq-item.open').forEach(openItem => {
    openItem.classList.remove('open');
    const ans = openItem.querySelector('.faq-answer');
    const ico = openItem.querySelector('.faq-icon');
    if (ans) ans.style.maxHeight = '0';
    if (ico) ico.classList.remove('rotate');
  });

  if (!isOpen) {
    item.classList.add('open');
    answer.style.maxHeight = answer.scrollHeight + 'px';
    icon.classList.add('rotate');
  }
};

/* ========================================
   CHECKLIST LEGALITAS
   ======================================== */
function initChecklist() {
  const select = document.getElementById('checklist-badan');
  const container = document.getElementById('checklist-items');
  const progressFill = document.getElementById('checklist-progress-fill');
  const countEl = document.getElementById('checklist-count');

  const itemsData = {
    pt: [
      'Pemeriksaan nama dan ketersediaan entitas',
      'Penyusunan akta pendirian PT',
      'Pengesahan akta oleh Kemenkumham',
      'Pengurusan NIB melalui OSS'
    ],
    ptperorangan: [
      'Pemeriksaan nama dan ketersediaan entitas',
      'Pendirian PT Perorangan',
      'Pengesahan oleh Kemenkumham',
      'Pengurusan NIB melalui OSS'
    ],
    cv: [
      'Pemeriksaan nama dan ketersediaan entitas',
      'Penyusunan akta pendirian CV',
      'Pendaftaran CV',
      'Pengurusan NIB melalui OSS'
    ],
    firma: [
      'Pemeriksaan nama dan ketersediaan entitas',
      'Pendirian Firma',
      'Pendaftaran Firma',
      'Pengurusan NIB melalui OSS'
    ]
  };

  let totalChecked = 0;

  function renderItems() {
    const val = select.value;
    container.innerHTML = '';
    if (!val || !itemsData[val]) {
      progressFill.style.width = '0%';
      countEl.textContent = '0';
      totalChecked = 0;
      return;
    }

    itemsData[val].forEach((item, i) => {
      const id = `check-${val}-${i}`;
      const el = document.createElement('div');
      el.className = 'form-group';
      el.innerHTML = `
        <label class="checkbox-label">
          <input type="checkbox" id="${id}" value="${item}">
          ${item}
        </label>
      `;
      container.appendChild(el);
      const cb = el.querySelector('input');
      cb.addEventListener('change', updateProgress);
    });
  }

  function updateProgress() {
    const boxes = container.querySelectorAll('input[type="checkbox"]');
    const checked = container.querySelectorAll('input[type="checkbox"]:checked');
    const pct = boxes.length ? Math.round((checked.length / boxes.length) * 100) : 0;
    progressFill.style.width = pct + '%';
    countEl.textContent = checked.length;
  }

  select.addEventListener('change', renderItems);
  renderItems();
}

window.resetChecklist = () => {
  const select = document.getElementById('checklist-badan');
  select.selectedIndex = 0;
  const container = document.getElementById('checklist-items');
  container.innerHTML = '';
  document.getElementById('checklist-progress-fill').style.width = '0%';
  document.getElementById('checklist-count').textContent = '0';
};

/* ========================================
   TRIASE KASUS
   ======================================== */
function initTriase() {
  // Events wired in HTML via onclick runTriase()
}

window.runTriase = () => {
  const kategori = document.getElementById('triase-kategori').value;
  const kronologi = document.getElementById('triase-kronologi').value;
  const bukti = document.querySelectorAll('input[name="bukti"]:checked');

  if (!kategori || !kronologi) {
    alert('Mohon pilih kategori perkara dan isi ringkasan kronologi terlebih dahulu.');
    return;
  }

  const resultEl = document.getElementById('triase-result');
  const scoreEl = document.getElementById('triase-score');
  const summaryEl = document.getElementById('triase-summary');

  const score = Math.min(30 + bukti.length * 15 + (kronologi.length > 50 ? 25 : 0), 100);
  scoreEl.textContent = score + '%';

  let kategoriLabel = '';
  switch(kategori) {
    case 'utang-piutang': kategoriLabel = 'Utang Piutang / Wanprestasi Kontrak'; break;
    case 'kontrak': kategoriLabel = 'Kontrak Bisnis & Kerja Sama'; break;
    case 'somasi': kategoriLabel = 'Somasi & Counter-Somasi'; break;
    case 'legalitas': kategoriLabel = 'Legalitas Usaha & Perizinan'; break;
    case 'penipuan': kategoriLabel = 'Penipuan Online / Transaksi Digital'; break;
  }

  const buktiList = Array.from(bukti).map(b => b.value).join(', ') || 'Belum ada';

  summaryEl.textContent = 
    `Ranah Perkara: ${kategoriLabel}\n` +
    `Ringkasan Kronologi: ${kronologi}\n` +
    `Bukti Tersedia: ${buktiList}\n\n` +
    `Hasil Triase Awal: Kesiapan bukti sebesar ${score}%. Silakan konsultasi langsung dengan praktis untuk evaluasi lebih lanjut.`;

  resultEl.style.display = 'block';
  resultEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
};

/* ========================================
   GENERATOR SOMASI
   ======================================== */
window.generateSomasi = () => {
  const pengirim = document.getElementById('somasi-pengirim').value;
  const penerima = document.getElementById('somasi-penerima').value;
  const kewajiban = document.getElementById('somasi-kewajiban').value;
  const tenggat = document.getElementById('somasi-tenggat').value;

  if (!pengirim || !penerima || !kewajiban) {
    alert('Mohon lengkapi semua field yang diperlukan.');
    return;
  }

  const tenggatLabel = {
    '7': '7 (tujuh) hari kalender',
    '14': '14 (empat belas) hari kalender',
    '1': '3 x 24 jam'
  }[tenggat];

  const resultEl = document.getElementById('somasi-result');
  const summaryEl = document.getElementById('somasi-summary');

  const draf = `Nomor: Somasi-${Date.now()}\n` +
    `Lampiran: -\n\n` +
    `Kepada Yth.\n` +
    `${penerima}\n` +
    `Tempat\n\n` +
    `Disampaikan dengan hormat,\n\n` +
    `Bermaksud mengenai kewajiban ${kewajiban} yang seharusnya telah dipenuhi oleh pihak ${penerima} namun hingga saat ini belum terpenuhi.\n\n` +
    `Dengan ini kami, ${pengirim}, melalui surat ini memberitahukan dan menegur kepada ${penerima} untuk segera memenuhi kewajiban tersebut dalam jangka waktu ${tenggatLabel} sejak surat ini diterima.\n\n` +
    `Apabila kewajiban tersebut tidak terpenuhi dalam waktu yang ditentukan, kami berhak mengambil tindakan hukum lebih lanjut tanpa pemberitahuan lagi.\n\n` +
    `Demikian surat teguran ini kami buat dengan sebenar-benarnya.\n\n` +
    `Hormat kami,\n\n` +
    `${pengirim}\n` +
    `(Ditandatangani secara digital)`;

  summaryEl.textContent = draf;
  resultEl.style.display = 'block';
  resultEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
};

/* ========================================
   ESTIMASI LAYANAN
   ======================================== */
window.hitungEstimasi = () => {
  const layanan = document.getElementById('estimasi-layanan').value;
  const prioritas = document.querySelector('input[name="prioritas"]:checked').value;

  const estimasiData = {
    kontrak: { reguler: '5-7 hari kerja', ekspres: '2-3 hari kerja' },
    somasi: { reguler: '3-5 hari kerja', ekspres: '1-2 hari kerja' },
    pendirian: { reguler: '7-14 hari kerja', ekspres: '3-5 hari kerja' },
    audit: { reguler: '10-15 hari kerja', ekspres: '5-7 hari kerja' }
  };

  const waktu = estimasiData[layanan][prioritas];
  const layananLabel = {
    'kontrak': 'Penyusunan / Telaah Kontrak Bisnis',
    'somasi': 'Penyusunan Somasi / Counter-Somasi',
    'pendirian': 'Pendirian Badan Usaha & Perizinan OSS',
    'audit': 'Audit Legalitas & Tata Kelola Internal'
  }[layanan];

  const resultEl = document.getElementById('estimasi-result');
  const summaryEl = document.getElementById('estimasi-summary');

  summaryEl.textContent = 
    `Layanan: ${layananLabel}\n` +
    `Prioritas: ${prioritas === 'reguler' ? 'Reguler (Standar)' : 'Prioritas (Ekspres)'}\n` +
    `Estimasi Waktu Selesai: ${waktu}\n\n` +
    `Catatan: Estimasi dapat bervariasi tergantung kompleksitas dokumen dan ketersediaan informasi dari klien.`;

  resultEl.style.display = 'block';
  resultEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
};

/* ========================================
   BOOKING FORM
   ======================================== */
function initBookingForm() {
  const form = document.getElementById('booking-form');
  const resultEl = document.getElementById('booking-result');
  const summaryEl = document.getElementById('booking-summary');
  const waLink = document.getElementById('booking-wa-link');
  const submitBtn = document.getElementById('booking-submit');

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const nama = document.getElementById('booking-nama').value;
    const wa = document.getElementById('booking-wa').value;
    const format = document.querySelector('input[name="format"]:checked').value;
    const topik = document.getElementById('booking-topik').value;
    const tanggal = document.getElementById('booking-tanggal').value;
    const cerita = document.getElementById('booking-cerita').value;

    const formatLabel = {
      'video': 'Video Call Eksklusif',
      'tatap-muka': 'Tatap Muka (Manado)',
      'dokumen': 'Telaah Dokumen Tertulis'
    }[format];

    const topikLabel = {
      'kontrak': 'Korporasi & Kontrak',
      'nonlitigasi': 'Non-Litigasi, Somasi & Sengketa',
      'legalitas': 'Pintar Legalitas Usaha',
      'ebook': 'Karya Digital / E-Book',
      'lainnya': 'Lainnya'
    }[topik];

    const tanggalLabel = tanggal ? new Date(tanggal).toLocaleDateString('id-ID') : 'Belum ditentukan';

    const pesan = `Halo Jerianto Mokoagow, S.AB., S.H., saya ingin jadwalkan konsultasi hukum.\n\n` +
      `*Nama:* ${nama}\n` +
      `*WhatsApp:* ${wa}\n` +
      `*Format:* ${formatLabel}\n` +
      `*Topik:* ${topikLabel}\n` +
      `*Preferensi Tanggal:* ${tanggalLabel}\n` +
      `*Ringkasan Kebutuhan:* ${cerita || '-'}\n\n` +
      `Mohon informasi selengkapnya. Terima kasih.`;

    summaryEl.textContent = pesan;
    resultEl.style.display = 'block';
    waLink.href = `https://wa.me/6285256989900?text=${encodeURIComponent(pesan)}`;

    submitBtn.textContent = 'Ringkasan Dibuat!';
    setTimeout(() => submitBtn.textContent = 'Buat Ringkasan Konsultasi', 2000);

    resultEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
}

/* ========================================
   COPY RESULT
   ======================================== */
window.copyResult = (id) => {
  const el = document.getElementById(id);
  const text = el.textContent;
  navigator.clipboard.writeText(text).then(() => {
    alert('Teks berhasil disalin ke clipboard!');
  }).catch(() => {
    alert('Gagal menyalin teks.');
  });
};

/* ========================================
   AI CHAT WIDGET
   ======================================== */
function initAIChat() {
  const toggle = document.getElementById('ai-chat-toggle');
  const panel = document.getElementById('ai-chat-panel');
  const closeBtn = document.getElementById('ai-chat-close');
  const notif = document.getElementById('ai-notif');

  toggle.addEventListener('click', () => {
    const isOpen = panel.classList.contains('open');
    if (isOpen) {
      panel.classList.remove('open');
    } else {
      panel.classList.add('open');
      notif.style.display = 'none';
    }
  });

  closeBtn.addEventListener('click', () => {
    panel.classList.remove('open');
  });

  const form = document.getElementById('ai-chat-form');
  const input = document.getElementById('ai-chat-input');
  const messages = document.getElementById('ai-chat-messages');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;

    addMessage(text, 'user');
    input.value = '';
    const typingId = showTyping();

    setTimeout(() => {
      hideTyping(typingId);
      const response = getAIResponse(text);
      addMessage(response, 'ai');
    }, 900 + Math.min(text.length * 8, 900));
  });
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function addMessage(text, sender) {
  const messages = document.getElementById('ai-chat-messages');
  const div = document.createElement('div');
  div.className = `chat-message ${sender}-msg`;
  const safe = escapeHtml(text);
  div.innerHTML = sender === 'ai'
    ? `<div class="msg-avatar"><i class="fas fa-robot"></i></div><div class="msg-content"><p>${safe}</p></div>`
    : `<div class="msg-content"><p>${safe}</p></div>`;
  messages.appendChild(div);
  messages.scrollTop = messages.scrollHeight;
}

function showTyping() {
  const messages = document.getElementById('ai-chat-messages');
  const div = document.createElement('div');
  div.className = 'chat-message ai-msg';
  div.id = 'ai-typing-' + Date.now();
  div.innerHTML = `<div class="msg-avatar"><i class="fas fa-robot"></i></div><div class="msg-content"><p class="typing-indicator"><span></span><span></span><span></span></p></div>`;
  messages.appendChild(div);
  messages.scrollTop = messages.scrollHeight;
  return div.id;
}

function hideTyping(id) {
  const el = document.getElementById(id);
  if (el) el.remove();
}

window.openAIChat = () => {
  const panel = document.getElementById('ai-chat-panel');
  panel.classList.add('open');
  document.getElementById('ai-notif').style.display = 'none';
};

/* ========================================
   JM AI ASSISTANT — BASIS PENGETAHUAN HUKUM
   Jawaban bersifat informasi umum, bukan nasihat hukum resmi.
   ======================================== */
const AI_DISCLAIMER_TAIL = '\n\nCatatan: ini orientasi awal saja. Untuk penanganan kasus Anda, jadwalkan konsultasi agar ditelaah praktisi secara langsung.';

const AI_KNOWLEDGE = [
  {
    keys: ['halo', 'hai', 'hello', 'selamat pagi', 'selamat siang', 'selamat sore', 'selamat malam', 'siapa kamu', 'siapa nama', 'nama kamu', 'kamu siapa', 'chatbot', 'asisten ai', 'jm ai'],
    ans: 'Halo! Saya JM AI Assistant, asisten analisis hukum awal dari Jerianto Mokoagow, S.AB., S.H.\n\nSaya dapat membantu menjelaskan tema berikut secara umum: somasi & counter-somasi, kontrak bisnis, wanprestasi, utang piutang (metode IRAC), pendirian PT/CV/Firma, NIB & OSS, posita & petitum, mediasi, pembuktian, hingga KUHP baru 2026.\n\nSilakan ketik pertanyaan Anda dengan bahasa sehari-hari, misalnya: "Bagaimana cara membuat somasi?" atau "Apa beda PT Perorangan dan CV?"'
  },
  {
    keys: ['counter somasi', 'counter-somasi', 'disomasi', 'dapat somasi', 'dapat surat teguran', 'dibalas somasi', 'membalas somasi', 'terima somasi', 'ditagih somasi'],
    ans: 'Counter-somasi adalah jawaban resmi atas somasi yang Anda terima. Langkah umumnya:\n• Jangan panik dan jangan langsung mengakui utang/kesalahan. Pahami isi somasi: siapa pengirim, apa kewajibannya, tenggatnya berapa hari.\n• Periksa dasarnya: apakah perjanjian/bukti yang dikutip benar? Apakah jumlah dan jatuh tempo sesuai?\n• Susun jawaban tertulis yang tenang: akui penerimaan, sampaikan posisi Anda (setuju sebagian / bantah / minta klarifikasi), dan ajukan solusi bila ada (cicilan, tenggat baru, mediasi).\n• Kirim secara tercatat (email resmi / kurir dengan tanda terima) agar ada bukti pengiriman.\n\nSaran: gunakan Generator Kerangka Somasi di bagian Alat Hukum sebagai titik awal, lalu telaah praktisi sebelum dikirim.',
    dur: 'Penyusunan counter-somasi umumnya 3–5 hari kerja (reguler) atau 1–2 hari kerja (ekspres), tergantung kelengkapan dokumen.'
  },
  {
    keys: ['somasi', 'surat teguran', 'teguran tertulis', 'menagih secara hukum', 'surat peringatan'],
    ans: 'Somasi adalah surat teguran tertulis yang memberi kesempatan terakhir kepada pihak lain untuk memenuhi kewajibannya sebelum ditempuh langkah hukum — lazimnya menjadi syarat praktik sebelum gugatan wanprestasi.\n\nIsi somasi yang baik memuat:\n• Identitas pengirim & penerima yang jelas\n• Uraian kewajiban yang tidak dipenuhi (dasar perjanjian & fakta)\n• Tuntutan yang spesifik (jumlah, bentuk pemenuhan)\n• Tenggat yang wajar, umumnya 3×24 jam, 7, atau 14 hari kalender\n• Konsekuensi bila tidak dipenuhi (mis. langkah hukum lanjut)\n\nAnda dapat membuat draf awalnya dengan Generator Kerangka Somasi di bagian Alat Hukum. Draf tersebut wajib ditelaah praktisi sebelum dikirim agar tidak menimbulkan risiko baru.',
    dur: 'Penyusunan somasi/counter-somasi umumnya 3–5 hari kerja (reguler) atau 1–2 hari kerja (ekspres).'
  },
  {
    keys: ['posita', 'petitum', 'surat gugatan', 'ajukan gugatan', 'menggugat', 'gugatan perdata'],
    ans: 'Dalam gugatan perdata, posita adalah uraian fakta dan dasar hukum (cerita perkara yang runtut), sedangkan petitum adalah tuntutan yang diminta kepada majelis hakim (mis. menyatakan wanprestasi, menghukum membayar ganti rugi, biaya perkara).\n\nPrinsip praktis menyusunnya:\n• Posita: kronologi sejak perjanjian → prestasi yang tidak terpenuhi → kerugian. Setiap dalil didukung bukti.\n• Petitum: susun dari yang pokok ke subsidair, jelas, terukur, dan tidak kontradiktif dengan posita.\n• Petitum yang kabur ("memohon keadilan") berisiko dinyatakan tidak dapat diterima.\n\nPanduan sistematisnya tersedia di e-book "Mahir Menyusun Posita & Petitum" (Lynk.id). Untuk kasus konkret, telaah praktisi sangat disarankan sebelum mendaftarkan gugatan.',
    dur: 'Penyusunan posita & petitum untuk satu gugatan umumnya 5–10 hari kerja, tergantung kompleksitas dan bukti.'
  },
  {
    keys: ['beda pt perorangan dan cv', 'pt perorangan dan cv', 'beda pt dengan cv', 'badan usaha mana', 'pilih pt atau cv', 'pt perorangan', 'persekutuan komanditer', 'bentuk badan usaha'],
    ans: 'Perbandingan singkat tiga bentuk yang paling sering dipakai UMKM:\n\nPT Perorangan (UU Cipta Kerja & PP 8/2021)\n• Didirikan 1 orang pendiri, modal dasar tidak ditentukan (bersifat pernyataan modal)\n• Cocok untuk usaha mikro-kecil yang mayoritas dikelola pemilik\n• Tanggung jawab terbatas pada modal yang disetor\n\nCV (Persekutuan Komanditer, KUHD)\n• Minimal 2 pihak: sekutu aktif (mengelola) & sekutu pasif (menyetor modal)\n• Sekutu aktif bertanggung jawab pribadi tanpa batas atas utang persekutuan\n• Cocok untuk usaha kemitraan keluarga/teman dengan kepercayaan tinggi\n\nPT Umum (UU 40/2007)\n• Minimal 2 pemegang saham, direksi & komisaris, akta notaris + pengesahan Kemenkumham\n• Paling fleksibel untuk investor, tender, dan pertumbuhan jangka panjang\n\nGunakan Checklist Legalitas Usaha di bagian Alat Hukum untuk memantau tahapnya sesuai pilihan Anda.',
    dur: 'Pendirian PT Perorangan umumnya lebih cepat; PT umum/CV umumnya 7–14 hari kerja termasuk NIB (reguler).'
  },
  {
    keys: ['nib', 'oss', 'legalitas usaha', 'perizinan berusaha', 'izin usaha', 'syarat usaha legal', 'audit legalitas', 'tata kelola', 'audit'],
    ans: 'Legalitas dasar berusaha saat ini umumnya: (1) badan usaha terdaftar, (2) Nomor Induk Berusaha (NIB) melalui OSS (PP 5/2021), dan (3) perizinan sektoral bila bidang usaha Anda diatur (mis. pangan, kesehatan, keuangan, pendidikan).\n\nAlur umumnya:\n• Tentukan bentuk badan usaha & KBLI yang tepat\n• Akta pendirian (notaris untuk PT/CV/Firma) atau pernyataan pendirian (PT Perorangan)\n• Pengesahan/pencatatan Kemenkumham sesuai bentuknya\n• Terbit NIB via OSS — NIB sekaligus menjadi identitas berusaha dan pengganti TDP/SIUP lama\n• Penuhi perizinan sektoral & komitmen prasarana bila KBLI Anda berisiko menengah-tinggi\n\nPerhatikan: NIB saja belum tentu cukup bila KBLI Anda mewajibkan izin tambahan sebelum beroperasi komersial.',
    dur: 'Pengurusan NIB melalui OSS umumnya 1–3 hari kerja setelah dokumen badan usaha lengkap.'
  },
  {
    keys: ['pendirian pt', 'buat pt', 'bikin pt', 'akta pendirian', 'mendirikan perusahaan', 'pendirian badan usaha', 'pendirian cv', 'buka pt baru'],
    ans: 'Tahapan pendirian badan usaha umumnya:\n1) Pemeriksaan nama & kesesuaian bentuk usaha\n2) Penyusunan akta pendirian (PT umum & CV via notaris — UU 40/2007 untuk PT; KUHD untuk CV)\n3) Pengesahan Kemenkumham (PT) / pencatatan (CV)\n4) Pengurusan NIB melalui OSS sesuai KBLI\n5) Penataan lanjutan: NPWP perusahaan, rekening perusahaan, AD/ART & perjanjian pemegang saham bila relevan\n\nKesalahan yang sering terjadi: KBLI tidak sesuai kegiatan nyata, modal disetor tidak realistis, dan klausul AD/ART tidak melindungi para pihak. Karena itu pendirian sebaiknya didampingi sejak awal.',
    dur: 'Paket pendirian badan usaha + OSS umumnya 7–14 hari kerja (reguler), 3–5 hari kerja (ekspres).'
  },
  {
    keys: ['kuhp', 'hukum pidana baru', 'pidana 2026', 'uu 1 2023', 'pasal pidana'],
    ans: 'KUHP baru (UU No. 1 Tahun 2023) mulai berlaku 2 Januari 2026 dan menggantikan KUHP lama peninggalan Belanda. Poin yang perlu diketahui pelaku usaha:\n• Sistem pemidanaan diperbarui: pidana penjara, pidana denda (dengan kategori), pidana pengawasan, kerja sosial, dan pidana tutupan.\n• Pengaturan tindak pidana disusun ulang; ada ketentuan yang berubah substansi maupun ancamannya.\n• Ketentuan peralihan penting: asas legalitas tetap inti, dengan pengaturan mengenai hukum yang berlaku sesudahnya.\n• Dampak praktisnya: kontrak bisnis, SOP, dan komunikasi publik perusahaan sebaiknya ditinjau ulang agar tidak salah menyebut pasal lama.\n\nArtikel ringkasnya tersedia di bagian Blog. Untuk penilaian kasus konkret, konsultasi langsung tetap diperlukan karena penerapan pasal bergantung pada fakta.',
    dur: 'Telaah implikasi KUHP baru terhadap kontrak/dokumen perusahaan umumnya 3–7 hari kerja.'
  },
  {
    keys: ['wanprestasi', 'ingkar janji', 'cidera janji', 'ganti rugi', 'tidak memenuhi perjanjian', '1243', 'prestasi tidak'],
    ans: 'Wanprestasi adalah tidak (penuh) memenuhi prestasi dari perjanjian (Pasal 1243 KUHPerdata mengenal kewajiban ganti rugi yang meliputi biaya, kerugian, dan bunga bila debitur lalai setelah dinyatakan lalai).\n\nSebelum menuntut, periksa:\n• Apakah ada perjanjian yang sah (sepakat, cakap, objek tertentu, sebab halal — Pasal 1320)?\n• Apakah prestasi benar telah jatuh tempo dan belum/tidak dipenuhi?\n• Apakah sudah ada pernyataan lalai (somasi) bila perjanjian tidak menetapkan otomatis?\n• Berapa kerugian nyata yang dapat dibuktikan (bukan sekadar perkiraan)?\n\nJalur penyelesaian yang lazim: somasi → negosiasi/mediasi → gugatan bila gagal. Gunakan Triase Kasus di Alat Hukum untuk memetakan kesiapan bukti Anda.',
    dur: 'Analisis wanprestasi + strategi somasi umumnya dimulai dengan konsultasi/triaase 1 sesi, lalu penyusunan dokumen 3–5 hari kerja.'
  },
  {
    keys: ['utang piutang', 'utang-piutang', 'hutang', 'pinjam uang', 'belum bayar', 'kredit macet', 'irac', 'menagih utang'],
    ans: 'Analisis utang piutang dengan kerangka IRAC (Issue–Rule–Application–Conclusion):\n\nIssue: sengketa wanprestasi pembayaran?\nRule: Pasal 1320 & 1338 KUHPerdata (perjanjian sah & mengikat), Pasal 1243 (ganti rugi), Pasal 1865 (beban pembuktian pada yang mendalilkan).\nApplication: cocokkan perjanjian/kwitansi/bukti transfer/chat dengan fakta: jumlah, jatuh tempo, pembayaran sebagian, dan perjanjian pembayaran ulang.\nConclusion: tentukan langkah — somasi → negosiasi cicilan → mediasi → gugatan sederhana/perdata bila memenuhi syarat.\n\nKunci keberhasilan penagihan non-litigasi adalah bukti yang rapi dan somasi yang tegas namun proporsional.',
    dur: 'Triase utang piutang dapat dilakukan dalam 1 sesi konsultasi; somasi menyusul 3–5 hari kerja (reguler).'
  },
  {
    keys: ['syarat sah perjanjian', '1320', 'perjanjian batal', 'perjanjian tidak sah', 'asas pacta', '1338', 'kontrak batal'],
    ans: 'Syarat sah perjanjian diatur Pasal 1320 KUHPerdata, terbagi dua kelompok:\n\nSyarat subjektif (kemauan & kecakapan para pihak) — bila dilanggar, perjanjian dapat dibatalkan (dapat dimintakan pembatalan):\n• Kesepakatan para pihak\n• Kecakapan untuk membuat perikatan\n\nSyarat objektif (objek & sebab yang halal) — bila dilanggar, perjanjian batal demi hukum:\n• Suatu hal tertentu (objek jelas)\n• Sebab yang halal (tidak bertentangan undang-undang, kesusilaan, ketertiban umum)\n\nPasal 1338 menegaskan perjanjian yang sah mengikat seperti undang-undang bagi para pihak (pacta sunt servanda) dan harus dilaksanakan dengan itikad baik.',
    dur: 'Telaah keabsahan satu kontrak umumnya 3–7 hari kerja termasuk memo risiko.'
  },
  {
    keys: ['kontrak bisnis', 'buat kontrak', 'kontrak kerja sama', 'perjanjian kerja sama', 'telaah kontrak', 'nda', 'klausul', 'draft kontrak', 'draf kontrak', 'moU', 'kontrak'],
    ans: 'Kontrak bisnis yang baik melindungi kedua pihak sekaligus menjaga hubungan kerja sama. Struktur yang lazim:\n• Para pihak (identitas lengkap & kewenangan)\n• Latar belakang & definisi\n• Objek, ruang lingkup, dan standar prestasi\n• Harga/imbalan, cara & jadwal pembayaran\n• Jangka waktu, perpanjangan, pengakhiran\n• Kerahasiaan (NDA), HKI, dan kepemilikan hasil kerja\n• Wanprestasi, ganti rugi, dan batas tanggung jawab\n• Force majeure, penyelesaian sengketa (musyawarah–mediasi–arbitrase/pengadilan), hukum yang berlaku\n• Tanda tangan para pihak berwenang\n\nHindari klausul sepihak yang timpang dan frasa kabur ("segera", "sewaktu-waktu") tanpa ukuran. Bila Anda sudah punya draf, pilih layanan Telaah Dokumen Tertulis saat booking.',
    dur: 'Penyusunan/telaah kontrak bisnis umumnya 5–7 hari kerja (reguler) atau 2–3 hari kerja (ekspres).'
  },
  {
    keys: ['mediasi', 'arbitrase', 'negosiasi', 'penyelesaian sengketa', 'di luar pengadilan', 'damai', 'non litigasi', 'non-litigasi'],
    ans: 'Penyelesaian sengketa non-litigasi umumnya lebih cepat, lebih rahasia, dan menjaga relasi bisnis. Pilihan utamanya:\n\nNegosiasi — para pihak langsung bermusyawarah (tanpa pihak ketiga).\nMediasi — mediator netral membantu mencapai kesepakatan; untuk gugatan perdata tertentu, mediasi di pengadilan adalah tahap wajib (Perma 1/2016). Kesepakatan dapat dituangkan dalam akta perdamaian.\nArbitrase — diputus arbiter berdasarkan kesepakatan arbitrase (UU 30/1999); putusannya final & mengikat, eksekusi melalui pengadilan.\n\nKapan pilih yang mana? Pertimbangkan nilai sengketa, kebutuhan kerahasiaan, kecepatan, dan apakah relasi bisnis masih ingin dipertahankan.',
    dur: 'Negosiasi/mediasi terjadwal umumnya dapat dimulai dalam 1–2 minggu setelah triase kasus.'
  },
  {
    keys: ['pembuktian', 'alat bukti', 'bukti yang sah', 'bukti chat', 'bukti transfer', 'saksi', '1865', 'bukti kuat'],
    ans: 'Beban pembuktian pada prinsipnya ada pada pihak yang mendalilkan (Pasal 1865 KUHPerdata; Pasal 163 HIR / 283 RBg untuk perdata di pengadilan).\n\nAlat bukti perdata yang dikenal (Pasal 1866 KUHPerdata): bukti tertulis, saksi, persangkaan, pengakuan, dan sumpah. Dalam praktik elektronik, bukti transfer, invoice, email, dan percakapan WhatsApp dapat diajukan — nilainya bergantung keaslian, keterkaitan dengan perjanjian, dan konsistensi kronologi.\n\nTips menguatkan bukti:\n• Simpan dokumen asli + salinan digital terurut waktu\n• Ekspor chat utuh (bukan tangkapan layar terpotong)\n• Siapkan saksi yang menyaksikan langsung, bukan sekadar mendengar\n• Buat kronologi tertulis satu halaman sejak awal',
    dur: 'Audit kesiapan bukti dapat dilakukan dalam sesi triase konsultasi.'
  },
  {
    keys: ['penipuan online', 'penipuan', 'scam', 'transaksi digital', 'belanja online tipu', 'marketplace', 'ditipu'],
    ans: 'Bila Anda korban penipuan transaksi digital, langkah aman yang lazim:\n1) Amankan bukti: tangkapan layar profil/akun, chat utuh, bukti transfer, nomor rekening, resi palsu.\n2) Cegah kerugian berlanjut: hubungi bank/penerbit e-wallet untuk pembekuan/penelusuran, laporkan akun ke platform.\n3) Laporkan ke kepolisian (dapat melalui SPKT atau laporan online) dengan membawa bukti.\n4) Telusuri jalur perdata: bila pelaku teridentifikasi, somasi & gugatan ganti rugi dapat ditempuh terpisah dari laporan pidana.\n\nPerhatikan: laporan pidana tidak otomatis mengembalikan uang — kejar juga penyelesaian restitusi/perdata. Gunakan Triase Kasus untuk memetakan bukti Anda terlebih dahulu.',
    dur: 'Triase kasus penipuan online umumnya selesai dalam 1 sesi konsultasi.'
  },
  {
    keys: ['pencemaran', 'fitnah', 'nama baik', 'ujaran kebencian', 'hoax', 'berita bohong', 'ite'],
    ans: 'Dugaan pencemaran nama baik / fitnah kini diatur KUHP baru (UU 1/2023) dan UU ITE (sebagaimana diubah terakhir dengan UU 1/2024) untuk konten elektronik. Unsur kuncinya: perbuatan menuduh/memfitnah seseorang, bersifat menyerang kehormatan/nama baik, dan dilakukan dengan maksud diketahui publik.\n\nLangkah yang lazim:\n• Amankan bukti elektronik utuh (URL, tanggal, tangkapan layar ber-meta)\n• Tentukan tujuan: penghapusan konten, permintaan maaf, ganti rugi perdata, dan/atau laporan pidana\n• Hindari membalas dengan ujaran serupa — dapat berbalik menjadi masalah baru\n\nKarena batas antara kritik yang sah dan fitnah sangat tipis, telaah profesional sebelum melapor sangat disarankan.',
    dur: 'Telaah awal dugaan pencemaran nama baik umumnya 1 sesi konsultasi.'
  },
  {
    keys: ['tanah', 'sertifikat', 'balik nama', 'sengketa tanah', 'hak milik', 'shM', 'shm', 'bpn'],
    ans: 'Sengketa tanah umumnya berkisar pada kepemilikan, batas, waris, atau transaksi yang cacat. Titik awal pemetaan:\n• Periksa sertifikat (SHM/HGB) & riwayatnya di BPN: pemilik tercatat, beban hak tanggungan, sita/blokir\n• Cocokkan dengan bukti pendukung: AJB/PPJB, kwitansi, pajak (SPPT PBB), penguasaan fisik\n• Balik nama dilakukan di PPAT berdasarkan akta, lalu didaftarkan ke BPN\n• Bila ada pemalsuan/tumpang tindih sertifikat, jalur administratif (BPN) dan perdata/pidana dapat berjalan berurutan\n\nSaya dapat membantu triase dokumen dan strategi non-litigasi/pidana-perdata secara umum; untuk akta balik nama Anda tetap memerlukan PPAT.',
    dur: 'Triase dokumen tanah umumnya 1 sesi konsultasi; tindak lanjut tergantung kompleksitas riwayat hak.'
  },
  {
    keys: ['phk', 'karyawan', 'pekerja', 'tenaga kerja', 'pesangon', 'kontrak kerja karyawan', 'pemutusan hubungan kerja', 'pkwt', 'buruh'],
    ans: 'Hubungan industrial diatur UU Ketenagakerjaan sebagaimana diubah UU Cipta Kerja beserta PP turunannya. Hal yang sering menjadi sengketa:\n\n• Jenis hubungan kerja: PKWT (kontrak waktu tertentu, ada batasan jangka & kewajiban kompensasi saat berakhir) vs PKWTT (tetap)\n• PHK: alasan, prosedur pemberitahuan, dan hak pekerja (uang pesangon, UPMK, penggantian hak — formule bergantung alasan PHK)\n• Upah minimum, lembur, dan THR\n• Penyelesaian: bipartit di perusahaan → mediasi Disnaker → Pengadilan Hubungan Industrial\n\nPastikan perjanjian kerja dan peraturan perusahaan tertulis jelas sejak awal. Untuk kasus konkret, dokumen perjanjian kerja dan kronologi PHK wajib ditelaah.',
    dur: 'Telaah perjanjian kerja/kasus PHK umumnya 3–7 hari kerja.'
  },
  {
    keys: ['waris', 'warisan', 'ahli waris', 'wasiat', 'harta peninggalan', 'pembagian waris'],
    ans: 'Pembagian waris bergantung sistem hukum yang berlaku bagi pewaris (KUHPerdata, hukum Islam melalui Kompilasi Hukum Islam, atau hukum adat) dan adanya wasiat. Langkah pemetaannya:\n• Tetapkan pewaris, tanggal wafat, dan harta yang ditinggalkan (aset & utang)\n• Identifikasi ahli waris menurut sistem yang berlaku\n• Periksa wasiat/testamen serta perjanjian perkawinan yang memengaruhi harta bersama\n• Inventarisir aset: sertifikat tanah, rekening, kendaraan, piutang\n• Penyelesaian dapat melalui musyawarah ahli waris, penetapan ahli waris di pengadilan, atau pembagian akta notaris sesuai kompleksitas\n\nBanyak sengketa waris lahir dari dokumen yang tidak rapi — inventarisasi sejak dini sangat membantu.',
    dur: 'Pemetaan awal waris umumnya 1–2 sesi konsultasi tergantung kelengkapan dokumen.'
  },
  {
    keys: ['cerai', 'gugatan cerai', 'perceraian', 'nafkah', 'hak asuh', 'perkawinan'],
    ans: 'Perceraian hanya dapat dilakukan di depan sidang pengadilan (Pengadilan Agama bagi Muslim; Pengadilan Negeri bagi non-Muslim) dengan alasan yang diatur undang-undang, misalnya perselisihan terus-menerus, penelantaran, atau perbuatan tercela.\n\nHal yang biasanya ikut diputuskan:\n• Hak asuh anak (berdasarkan kepentingan terbaik anak)\n• Nafkah anak & nafkah istri selama proses/sesudahnya\n• Harta bersama (gono-gini) dan pembagiannya, kecuali ada perjanjian pisah harta\n• Izin poligami/pengasuhan dalam kondisi tertentu (kasus khusus)\n\nMediasi umumnya diwajibkan lebih dulu dalam proses. Karena sensitif dan prosedural, pendampingan sejak penyusunan gugatan sangat disarankan.',
    dur: 'Penyusunan & pendaftaran gugatan cerai umumnya mengikuti antrian pengadilan setempat setelah dokumen lengkap.'
  },
  {
    keys: ['data pribadi', 'kebocoran data', 'pdp', 'privasi', 'data pelanggan'],
    ans: 'Pelindungan data pribadi diatur UU No. 27 Tahun 2022 (UU PDP). Pengendali data (perusahaan) wajib memiliki dasar pemrosesan yang sah, tujuan yang jelas, keamanan yang memadai, dan pemberitahuan bila terjadi kegagalan pelindungan data (paling lambat 3×24 jam setelah diketahui, sesuai ketentuan).\n\nRisiko bila abai: sanksi administratif, gugatan perdata, hingga pidana untuk penyalahgunaan data tertentu. Untuk bisnis yang memproses data pelanggan/karyawan secara rutin, audit kontrak vendor, kebijakan privasi, dan prosedur penanganan insiden adalah langkah minimum yang wajar.',
    dur: 'Audit dasar kepatuhan PDP untuk satu lini bisnis umumnya 1–2 minggu kerja.'
  },
  {
    keys: ['surat kuasa', 'kuasa khusus', 'kuasa hukum', 'mewakilkan', 'wakil saya'],
    ans: 'Surat kuasa adalah pemberian kewenangan kepada penerima kuasa untuk melakukan perbuatan hukum atas nama pemberi kuasa (Pasal 1792 KUHPerdata). Kuasa khusus (untuk beracara/dan tindakan tertentu) harus menyebut kewenangan secara spesifik — untuk beracara di pengadilan, kuasa harus dibuat oleh advokat sesuai UU 18/2003 dan ketentuan acara yang berlaku.\n\nAgar tidak bermasalah:\n• Identitas pemberi & penerima kuasa lengkap\n• Kewenangan dirinci (tidak terlalu luas/umum)\n• Jangka waktu & batasan jelas\n• Untuk perkara pengadilan, buat melalui advokat; untuk tindakan luar pengadilan, konsultasikan bentuknya terlebih dahulu',
    dur: 'Penyusunan surat kuasa khusus umumnya 1–3 hari kerja setelah data lengkap.'
  },
  {
    keys: ['ebook', 'e-book', 'buku posita', 'lynk', 'beli buku', 'materi posita'],
    ans: 'E-book unggulan kami berjudul "Mahir Menyusun Posita & Petitum" — panduan sistematis menyusun posita dan petitum gugatan perdata yang tajam, runtut, dan mudah dipahami majelis hakim, lengkap dengan struktur logika gugatan.\n\nAnda dapat melihat ringkasan materinya di bagian E-Book halaman ini, lalu mendapatkannya melalui Lynk.id (tombol "Dapatkan di Lynk.id").',
    dur: 'Akses e-book tersedia segera setelah pembelian di Lynk.id.'
  },
  {
    keys: ['siapa jerianto', 'jerianto', 'pengalaman', 'pendidikan', 'latar belakang', 'profil', 'tentang bapak', 'tentang anda'],
    ans: 'Jerianto Mokoagow, S.AB., S.H. adalah Legal Consultant & Non-Litigation Practitioner berbasis di Jl. Santiago Buha, Kel. Buha, Kec. Mapanget, Kota Manado.\n\nLatar belakangnya:\n• Sarjana Administrasi Bisnis (S.AB.) — Universitas Sam Ratulangi\n• Sarjana Hukum (S.H.) — Universitas Terbuka Indonesia\n• Persiapan Menuju Ujian Profesi Advokat\n\nFokus praktiknya: hukum korporasi & kontrak, somasi/counter-somasi dan penyelesaian sengketa non-litigasi, serta legalitas usaha (pendirian badan usaha & NIB–OSS). Ia juga penulis e-book "Mahir Menyusun Posita & Petitum".',
    dur: null
  },
  {
    keys: ['advokat', 'pengacara', 'bedanya advokat', 'konsultan hukum itu', 'boleh beracara'],
    ans: 'Perbedaan singkatnya:\n\nAdvokat (UU 18/2003): profesi penegak hukum yang dapat beracara mewakili klien di pengadilan, memberi nasihat, dan membela perkara.\nKonsultan hukum: memberi jasa nasihat dan pendampingan di luar sidang — misalnya telaah kontrak, somasi, negosiasi, audit legalitas, dan legalitas usaha — tanpa beracara sebagai penasihat hukum di persidangan.\n\nPraktik Jerianto Mokoagow berfokus pada pendampingan non-litigasi tersebut. Bila perkara Anda harus beracara, beliau dapat membantu memetakan kebutuhan dan opsi pendampingan yang tepat dari awal.',
    dur: null
  },
  {
    keys: ['biaya', 'harga', 'tarif', 'berapa', 'konsultasi berapa', 'paket layanan'],
    ans: 'Indikasi paket layanan kami:\n• Konsultasi Hukum — mulai Rp150.000/sesi (60 menit, video call/tatap muka)\n• Penyusunan/Telaah Kontrak — mulai Rp750.000/dokumen\n• Pendirian Badan Usaha + OSS — mulai Rp2.500.000/paket\n\nHarga final bergantung kompleksitas dan kelengkapan dokumen. Detail masing-masing paket ada di bagian Paket Layanan. Untuk penawaran akurat, jadwalkan konsultasi terlebih dahulu — biayanya transparan di awal, tanpa biaya tersembunyi.',
    dur: null
  },
  {
    keys: ['jadwal', 'booking', 'daftar konsultasi', 'kapan bisa', 'janjian', 'temu', 'video call', 'online'],
    ans: 'Konsultasi dapat dilakukan melalui:\n• Video Call Eksklusif (dari mana saja)\n• Tatap Muka di Manado\n• Telaah Dokumen Tertulis\n\nIsi formulir "Jadwalkan Konsultasi" di halaman ini (nama, WhatsApp, format, topik, tanggal pilihan) — ringkasan akan dibuat otomatis dan Anda dapat langsung mengirimkannya via WhatsApp. Kami biasanya membalas konfirmasi pada jam kerja (Senin–Jumat, 08.00–17.00 WITA).',
    dur: null
  },
  {
    keys: ['manado', 'lokasi', 'alamat', 'kantor', 'di mana', 'dimana'],
    ans: 'Kantor kami berlokasi di Jl. Santiago Buha, Kel. Buha, Kec. Mapanget, Kota Manado, Sulawesi Utara.\n\nKami melayani konsultasi tatap muka di Manado maupun daring (video call) ke seluruh Indonesia. Anda dapat membuka lokasi lewat tombol "Buka di Google Maps" di bagian Kontak, atau menghubungi WhatsApp 0852-5698-9900 / email jerrymokoagow@gmail.com.',
    dur: null
  },
  {
    keys: ['terima kasih', 'makasih', 'thanks', 'ok', 'baik'],
    ans: 'Sama-sama, senang dapat membantu. Bila ada tema hukum lain yang ingin diperdalam — somasi, kontrak, legalitas usaha, atau KUHP baru — silakan tanyakan. Untuk penanganan kasus konkret, Anda juga dapat langsung menjadwalkan konsultasi di halaman ini.',
    dur: null
  }
];

let lastTopic = null;

function getAIResponse(text) {
  const raw = String(text || '').toLowerCase();
  const t = ' ' + raw.replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ') + ' ';

  if (window.currentLang === 'en') return getAIResponseEN(raw);

  // Pertanyaan lanjutan singkat yang merujuk topik terakhir
  const isFollowUp = /^\s*(berapa lama|durasi|waktunya|biayanya berapa|harganya|caranya gimana|langkahnya|terus gimana)\s*\??\s*$/.test(raw);
  if (isFollowUp && lastTopic) {
    if (/lama|durasi|waktu/.test(raw) && lastTopic.dur) return 'Untuk topik yang baru kita bahas: ' + lastTopic.dur + AI_DISCLAIMER_TAIL;
    if (/biaya|harga/.test(raw)) return 'Biaya mengikuti paket layanan terkait topik ini. Indikasinya: konsultasi mulai Rp150.000/sesi, kontrak mulai Rp750.000/dokumen, pendirian badan usaha mulai Rp2.500.000/paket. Harga final disesuaikan kompleksitas — lihat bagian Paket Layanan atau jadwalkan konsultasi untuk penawaran pasti.' + AI_DISCLAIMER_TAIL;
    return lastTopic.ans + AI_DISCLAIMER_TAIL;
  }

  let best = null;
  let bestScore = 0;
  for (const topic of AI_KNOWLEDGE) {
    let score = 0;
    for (const k of topic.keys) {
      const key = ' ' + k.toLowerCase() + ' ';
      if (t.includes(key)) score += (k.includes(' ') ? 3 : 1);
    }
    if (score > bestScore) { bestScore = score; best = topic; }
  }

  if (best) {
    lastTopic = best;
    return best.ans + (best.dur && !/halo|terima kasih/.test(best.ans.toLowerCase().slice(0, 20)) ? '' : '') + AI_DISCLAIMER_TAIL;
  }

  lastTopic = null;
  return 'Topik itu belum tersedia di basis pengetahuan saya, tetapi saya dapat membantu tema berikut:\n• Somasi & counter-somasi\n• Kontrak bisnis, NDA, dan syarat sah perjanjian\n• Wanprestasi, ganti rugi, dan utang piutang (IRAC)\n• Pendirian PT/CV/Firma, PT Perorangan, NIB & OSS\n• Posita & petitum, mediasi/arbitrase, pembuktian\n• KUHP baru 2026, penipuan online, UU PDP, ketenagakerjaan, waris, tanah, dan perceraian (info umum)\n\nCoba tanyakan misalnya: "Bagaimana prosedur somasi yang sah?" atau bila kasus Anda sudah konkret, jadwalkan konsultasi langsung agar ditelaah praktisi.' + AI_DISCLAIMER_TAIL;
}

/* ========================================
   AI QUICK CHIPS
   ======================================== */
function initAIQuickChips() {
  // onclick already in HTML, but we can add dynamic behavior here if needed
}

window.askAI = (question) => {
  const panel = document.getElementById('ai-chat-panel');
  const input = document.getElementById('ai-chat-input');
  panel.classList.add('open');
  input.value = question;
  // Auto-submit
  setTimeout(() => {
    document.getElementById('ai-chat-form').dispatchEvent(new Event('submit'));
  }, 300);
};

/* ========================================
   SMOOTH SCROLL FOR NAV LINKS
   ======================================== */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (!href || href === '#') { e.preventDefault(); return; }
      let target = null;
      try { target = document.querySelector(href); } catch (err) { target = null; }
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

/* ========================================
   MOTION — progress bar, tilt 3D, parallax hero
   ======================================== */
function initMotion() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // --- Scroll progress bar ---
  const progress = document.getElementById('scroll-progress');
  const heroPhoto = document.querySelector('.hero-photo');
  let ticking = false;

  function onScroll() {
    const y = window.scrollY || document.documentElement.scrollTop;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (progress && max > 0) {
      progress.style.width = Math.min(100, (y / max) * 100) + '%';
    }
    // Parallax sangat lembut pada foto hero — tanpa memotong gelar di foto
    if (!reduced && heroPhoto && y < 1000) {
      const offset = Math.max(-6, Math.min(6, y * 0.01));
      heroPhoto.style.transform = 'scale(1.03) translateY(' + offset + 'px)';
    }
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(() => { onScroll(); ticking = false; });
    }
  }, { passive: true });
  onScroll();

  if (reduced) return;

  // --- Tilt 3D lembut pada kartu (desktop dengan mouse saja) ---
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (!canHover || window.innerWidth < 992) return;

  const tiltTargets = document.querySelectorAll('.service-card, .pricing-card, .blog-card');
  tiltTargets.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = 'perspective(900px) rotateY(' + (px * 6) + 'deg) rotateX(' + (-py * 6) + 'deg) translateY(-4px)';
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

/* ========================================
   PREMIUM — preloader, partikel emas, tombol magnetik
   ======================================== */
function initPremium() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // --- Preloader: sembunyikan setelah halaman siap (dengan pengaman waktu) ---
  const preloader = document.getElementById('preloader');
  if (preloader) {
    let hidden = false;
    const hide = () => {
      if (hidden) return;
      hidden = true;
      preloader.classList.add('done');
      setTimeout(() => { if (preloader.parentNode) preloader.remove(); }, 700);
    };
    if (document.readyState === 'complete') {
      setTimeout(hide, 900);
    } else {
      window.addEventListener('load', () => setTimeout(hide, 700));
      setTimeout(hide, 2200);
    }
  }

  if (reduced) return;

  // --- Partikel debu emas di hero ---
  const canvas = document.getElementById('hero-particles');
  const hero = document.querySelector('.hero-section');
  if (canvas && hero && canvas.getContext) {
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let particles = [];
    let running = true;
    let rafId = null;

    function resize() {
      const w = hero.clientWidth;
      const h = hero.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(85, Math.max(28, Math.floor(w / 18)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.9 + 0.4,
        vx: (Math.random() - 0.5) * 0.22,
        vy: -(Math.random() * 0.45 + 0.12),
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.02 + 0.008
      }));
    }

    function tick() {
      if (!running) { rafId = null; return; }
      const w = hero.clientWidth;
      const h = hero.clientHeight;
      ctx.clearRect(0, 0, w, h);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.phase += p.speed;
        if (p.y < -6) { p.y = h + 6; p.x = Math.random() * w; }
        if (p.x < -6) p.x = w + 6;
        if (p.x > w + 6) p.x = -6;
        const tw = 0.35 + 0.65 * Math.abs(Math.sin(p.phase));
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(232, 197, 94, ' + (0.75 * tw).toFixed(3) + ')';
        ctx.shadowColor = 'rgba(217, 165, 33, 0.8)';
        ctx.shadowBlur = 6 * tw;
        ctx.fill();
      }
      ctx.shadowBlur = 0;
      rafId = requestAnimationFrame(tick);
    }

    function start() { if (!rafId) rafId = requestAnimationFrame(tick); }

    resize();
    start();
    let resizeTimer = null;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resize, 180);
    });

    // Hemat daya: berhenti saat hero di luar layar
    if ('IntersectionObserver' in window) {
      new IntersectionObserver((entries) => {
        entries.forEach(en => {
          running = en.isIntersecting;
          if (running) start();
        });
      }, { threshold: 0.02 }).observe(hero);
    }
  }

  // --- Tombol magnetik halus (desktop saja) ---
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (canHover && window.innerWidth >= 992) {
    const magnets = document.querySelectorAll('.hero-actions .btn, .nav-btn, #booking-submit');
    magnets.forEach(btn => {
      btn.addEventListener('mousemove', (e) => {
        const r = btn.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) * 0.14;
        const dy = (e.clientY - (r.top + r.height / 2)) * 0.22;
        btn.style.transform = 'translate(' + dx.toFixed(1) + 'px,' + dy.toFixed(1) + 'px)';
      });
      btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
    });
  }

  // --- Spotlight mengikuti mouse pada kartu ---
  const spotTargets = document.querySelectorAll('.service-card, .tool-card, .blog-card, .pricing-card, .testimonial-card');
  spotTargets.forEach(card => {
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', ((e.clientX - r.left)) + 'px');
      card.style.setProperty('--my', ((e.clientY - r.top)) + 'px');
    });
  });

  // --- Scrollspy: tandai menu sesuai section yang sedang terlihat ---
  const spySections = document.querySelectorAll('main section[id]');
  const spyLinks = document.querySelectorAll('.nav-links .nav-link, .mobile-menu-content a');
  if ('IntersectionObserver' in window && spySections.length) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          spyLinks.forEach(link => {
            const active = link.getAttribute('href') === '#' + entry.target.id;
            link.classList.toggle('active', active);
          });
        }
      });
    }, { rootMargin: '-40% 0px -55% 0px', threshold: 0 });
    spySections.forEach(s => spy.observe(s));
  }
}

/* ========================================
   ARTICLE READER — artikel lengkap saat kartu diklik
   ======================================== */
const ARTICLES = {
  1: {
    title: 'Apa yang Berubah sejak KUHP Baru 2026 Berlaku?',
    category: 'Hukum Pidana',
    date: '15 Des 2026',
    read: '5 min baca',
    image: 'images/blog-1.svg',
    imageAlt: 'Ilustrasi timbangan keadilan',
    body: `
      <p>KUHP baru berdasarkan <strong>Undang-Undang Nomor 1 Tahun 2023</strong> mulai berlaku pada <strong>2 Januari 2026</strong> dan menggantikan KUHP lama. Bagi pelaku usaha, perubahan ini bukan sekadar pergantian nomor pasal — sistem pemidanaan, subjek hukum, dan cara membaca risiko pidana perusahaan ikut berubah. Artikel ini merangkum hal-hal pokoknya.</p>
      <h4>Sistem Pemidanaan yang Baru</h4>
      <p>KUHP baru mengenal jenis pidana yang lebih beragam, antara lain:</p>
      <ul>
        <li><strong>Pidana penjara</strong> — tetap menjadi pidana pokok utama.</li>
        <li><strong>Pidana denda</strong> — kini dirumuskan dalam kategori nominal yang jelas.</li>
        <li><strong>Pidana pengawasan</strong> dan <strong>pidana kerja sosial</strong> — alternatif non-penjara untuk tindak pidana tertentu.</li>
        <li><strong>Pidana tutupan</strong> — untuk keadaan tertentu yang diatur undang-undang.</li>
      </ul>
      <p>Selain itu, KUHP baru memuat <strong>pedoman pemidanaan</strong> — pertimbangan yang wajib diperhatikan hakim, seperti bentuk kesalahan, motif, sikap setelah perbuatan, dan dampak perbuatan bagi korban dan masyarakat.</p>
      <h4>Korporasi Kini Tegas Menjadi Subjek Pidana</h4>
      <p>Salah satu perubahan penting: <strong>korporasi</strong> secara tegas diakui sebagai subjek hukum pidana. Bila tindak pidana dilakukan dalam lingkungan korporasi, tanggung jawab dapat dibebankan kepada korporasi, pengurus, dan/atau orang yang memiliki kendali — bergantung pada siapa yang memberi perintah, membiarkan, atau memperoleh keuntungan dari perbuatan itu. Artinya, dalih "ini perbuatan oknum" tidak lagi otomatis melindungi perusahaan maupun pimpinannya.</p>
      <h4>Dampak Praktis bagi Pelaku Usaha</h4>
      <ul>
        <li><strong>Referensi pasal lama menjadi berisiko.</strong> Kontrak, SOP, surat peringatan, dan materi pelatihan yang masih menyebut pasal KUHP lama sebaiknya diperbarui.</li>
        <li><strong>Komunikasi publik perusahaan perlu ditinjau.</strong> Ketentuan mengenai pencemaran nama baik dan ujaran kini harus dibaca bersama UU ITE — kritik yang sah dan fitnah memiliki batas yang tipis.</li>
        <li><strong>Pelatihan karyawan menjadi penting.</strong> Terutama untuk fungsi pemasaran, penagihan, dan layanan pelanggan yang rawan bersinggungan dengan ketentuan pidana.</li>
        <li><strong>Dokumentasi kepatuhan perlu diperbarui.</strong> Kebijakan internal yang menjadi bukti itikad baik perusahaan sebaiknya diselaraskan dengan rezim baru.</li>
      </ul>
      <h4>Apa yang Sebaiknya Dilakukan Sekarang?</h4>
      <p>Langkah awal yang wajar: (1) inventarisir dokumen perusahaan yang masih merujuk KUHP lama; (2) perbarui klausul dan SOP terkait; (3) berikan pembekalan singkat kepada tim yang berhadapan dengan publik; dan (4) untuk hal yang menyentuh kasus konkret, telaah bersama praktisi sebelum mengambil keputusan.</p>
      <p>Perlu dicatat, penerapan pasal pidana selalu bergantung pada fakta setiap kasus. Ringkasan ini bersifat edukasi umum dan bukan penilaian atas perkara tertentu.</p>`
  },
  2: {
    title: 'Panduan Membuat Surat Somasi yang Sah dan Efektif',
    category: 'Non-Litigasi',
    date: '10 Des 2026',
    read: '7 min baca',
    image: 'images/blog-2.svg',
    imageAlt: 'Ilustrasi surat somasi',
    body: `
      <p>Somasi adalah <strong>surat teguran tertulis</strong> yang memberi kesempatan terakhir kepada pihak lawan untuk memenuhi kewajibannya sebelum ditempuh langkah hukum — lazimnya menjadi syarat praktik sebelum mengajukan gugatan wanprestasi. Somasi yang baik membuat posisi Anda kuat di meja negosiasi sekaligus di hadapan majelis hakim bila perkara berlanjut.</p>
      <h4>Unsur Wajib dalam Somasi</h4>
      <ul>
        <li><strong>Identitas para pihak yang jelas</strong> — nama lengkap, alamat, dan kedudukan pengirim maupun penerima.</li>
        <li><strong>Dasar perjanjian</strong> — sebutkan perjanjian/kesepakatan yang menjadi sumber kewajiban (tanggal, nomor bila ada).</li>
        <li><strong>Uraian prestasi yang tidak terpenuhi</strong> — fakta yang konkret: apa kewajiban, sejak kapan jatuh tempo, dan apa yang belum dilakukan.</li>
        <li><strong>Tuntutan yang spesifik dan terukur</strong> — jumlah uang yang pasti, bentuk pemenuhan, atau tindakan yang diminta.</li>
        <li><strong>Tenggat yang wajar</strong> — umumnya 3×24 jam, 7 hari, atau 14 hari kalender sejak surat diterima.</li>
        <li><strong>Akibat bila tidak dipenuhi</strong> — misalnya langkah hukum lanjut, tanpa ancaman yang berlebihan atau tidak relevan.</li>
        <li><strong>Penutup yang sopan namun tegas</strong> — memberi ruang penyelesaian damai tanpa melemahkan tuntutan.</li>
      </ul>
      <h4>Cara Mengirim agar Sah Secara Pembuktian</h4>
      <p>Isi yang baik tidak cukup — <strong>bukti pengiriman</strong> sama pentingnya. Cara yang lazim dipakai: tanda terima langsung dengan saksi, pos tercatat/kurir dengan bukti serah terima, atau email resmi dengan konfirmasi penerimaan. Simpan salinan somasi beserta bukti kirimnya sebagai satu berkas.</p>
      <h4>Kesalahan yang Sering Terjadi</h4>
      <ul>
        <li>Jumlah tagihan tidak cocok dengan perjanjian atau bukti pembayaran.</li>
        <li>Tenggat terlalu singkat atau tidak jelas tanggal mulai/tenggatnya.</li>
        <li>Ancaman yang tidak proporsional sehingga terkesan intimidatif.</li>
        <li>Somasi hanya lisan atau lewat chat pribadi tanpa identitas resmi.</li>
        <li>Setelah tenggat lewat, tidak ada tindak lanjut — somasi kehilangan bobot.</li>
      </ul>
      <h4>Setelah Somasi Dikirim</h4>
      <p>Bila pihak lawan memenuhi kewajibannya, selesaikan dengan bukti pembayaran tertulis. Bila ia membalas (counter-somasi) atau tidak merespons, jalur berikutnya adalah <strong>negosiasi/mediasi</strong>, dan bila gagal, <strong>gugatan</strong>. Dokumentasikan seluruh rangkaian ini — kronologi somasi yang rapi sering menjadi penentu kuat/lemahnya gugatan di pengadilan.</p>
      <p>Anda dapat membuat draf awal somasi dengan <strong>Generator Kerangka Somasi</strong> di bagian Alat Hukum halaman ini. Draf tersebut wajib ditelaah praktisi sebelum dikirim agar tidak menimbulkan risiko baru.</p>`
  },
  3: {
    title: 'Pendirian PT vs CV: Mana yang Tepat untuk Usaha Anda?',
    category: 'Legalitas',
    date: '5 Des 2026',
    read: '6 min baca',
    image: 'images/blog-3.svg',
    imageAlt: 'Ilustrasi gedung PT, CV, dan dokumen NIB',
    body: `
      <p>Memilih bentuk badan usaha adalah keputusan yang memengaruhi tanggung jawab, modal, dan ruang bertumbuh usaha Anda. Tiga bentuk yang paling sering dipakai UMKM: <strong>PT Umum, PT Perorangan, dan CV</strong>. Berikut perbandingannya secara praktis.</p>
      <h4>PT Umum (UU No. 40 Tahun 2007)</h4>
      <ul>
        <li>Didirikan minimal <strong>2 pendiri/pemegang saham</strong>, dengan akta notaris dan pengesahan Kemenkumham.</li>
        <li>Struktur lengkap: RUPS, direksi, dan komisaris. Tanggung jawab pemilik <strong>terbatas pada modal yang disetor</strong>.</li>
        <li>Paling fleksibel untuk menarik investor, mengikuti tender, dan memisahkan harta pribadi dari perusahaan.</li>
        <li>Biaya dan administrasi pendirian lebih tinggi dibanding bentuk lain.</li>
      </ul>
      <h4>PT Perorangan (UU Cipta Kerja & PP 8/2021)</h4>
      <ul>
        <li>Didirikan <strong>1 orang pendiri</strong> dengan pernyataan pendirian — cocok untuk usaha mikro-kecil.</li>
        <li>Modal dasar tidak ditentukan (bersifat pernyataan modal). Pendirian lebih cepat dan sederhana.</li>
        <li>Tanggung jawab terbatas pada modal yang disetor, selama tidak ada pencampuran harta pribadi.</li>
        <li>Memiliki batasan kriteria usaha mikro-kecil dan kewajiban laporan tertentu.</li>
      </ul>
      <h4>CV — Persekutuan Komanditer (KUHD)</h4>
      <ul>
        <li>Minimal <strong>2 pihak</strong>: sekutu aktif (mengelola) dan sekutu pasif (menyetor modal).</li>
        <li>Sekutu aktif <strong>bertanggung jawab pribadi tanpa batas</strong> atas utang persekutuan — ini risiko terbesar CV.</li>
        <li>Cocok untuk usaha kemitraan keluarga/teman dengan tingkat kepercayaan tinggi dan skala terbatas.</li>
        <li>Pendiriannya melalui akta notaris dan pencatatan, tanpa pengesahan seperti PT.</li>
      </ul>
      <h4>Pertanyaan untuk Membantu Keputusan</h4>
      <ul>
        <li>Apakah Anda sendirian, atau ada mitra/investor?</li>
        <li>Seberapa besar risiko utang usaha bila gagal?</li>
        <li>Apakah usaha Anda perlu mengikuti tender atau bermitra dengan korporasi besar?</li>
        <li>Apakah harta pribadi Anda perlu dipisahkan secara tegas?</li>
      </ul>
      <p>Apapun pilihannya, badan usaha Anda tetap memerlukan <strong>NIB melalui OSS</strong> sesuai KBLI, dan perizinan sektoral tambahan bila bidang usaha Anda diatur. Gunakan Checklist Legalitas Usaha di bagian Alat Hukum untuk memantau tahap pendirian sesuai bentuk pilihan Anda — atau jadwalkan konsultasi agar bentuknya dipetakan dengan tepat sejak awal.</p>`
  },
  4: {
    title: 'Kontrak Bisnis yang Aman: Klausul-Klausul Pentingnya',
    category: 'Kontrak',
    date: '28 Nov 2026',
    read: '6 min baca',
    image: 'images/blog-4.svg',
    imageAlt: 'Ilustrasi kontrak bisnis bertanda tangan',
    body: `
      <p>Kontrak yang baik adalah kontrak yang melindungi kedua pihak sekaligus menjaga hubungan kerja sama tetap sehat. Berikut struktur dan klausul yang lazim dipakai dalam kontrak bisnis Indonesia, beserta titik rawan yang sering luput.</p>
      <h4>Struktur Kontrak yang Sehat</h4>
      <ul>
        <li><strong>Para pihak</strong> — identitas lengkap (nama, alamat, jabatan/kewenangan menandatangani). Periksa kewenangan penandatangan agar kontrak tidak cacat.</li>
        <li><strong>Latar belakang & definisi</strong> — konteks kerja sama dan istilah penting yang dipakai konsisten di seluruh kontrak.</li>
        <li><strong>Objek dan ruang lingkup</strong> — apa yang diserahkan/dikerjakan, spesifikasinya, dan standar mutunya. Hindari rumusan kabur.</li>
        <li><strong>Harga, cara dan jadwal pembayaran</strong> — nominal pasti, termin, rekening tujuan, dan konsekuensi keterlambatan pembayaran.</li>
        <li><strong>Jangka waktu dan pengakhiran</strong> — kapan mulai/berakhir, syarat perpanjangan, dan hak mengakhiri lebih awal beserta akibatnya.</li>
      </ul>
      <h4>Klausul Pelindung yang Sering Terlewat</h4>
      <ul>
        <li><strong>Wanprestasi & ganti rugi</strong> — bentuk pelanggaran, masa tenggang (umumnya somasi), dan jenis ganti rugi yang dapat dituntut, termasuk batas tanggung jawab.</li>
        <li><strong>Kerahasiaan (NDA) & Hak Kekayaan Intelektual</strong> — informasi apa yang rahasia, berapa lama wajibannya, dan siapa pemilik hasil kerja.</li>
        <li><strong>Force majeure</strong> — kejadian di luar kendali yang membebaskan dari tanggung jawab sementara, beserta prosedur pemberitahuannya.</li>
        <li><strong>Mediasi/alternatif penyelesaian sengketa</strong> — urutan musyawarah, mediasi, baru arbitrase/pengadilan, serta hukum yang berlaku.</li>
        <li><strong>Pemberitahuan & alamat domisili hukum</strong> — alamat resmi untuk surat menyurat agar somasi tidak terkirim ke alamat yang salah.</li>
      </ul>
      <h4>Checklist Sebelum Menandatangani</h4>
      <ul>
        <li>Apakah kewajiban, harga, dan jadwal di kedua pihak seimbang dan terukur?</li>
        <li>Apakah istilah yang sama dipakai dengan arti yang sama di seluruh dokumen?</li>
        <li>Apakah ada klausul sepihak yang membuat Anda menanggung seluruh risiko?</li>
        <li>Apakah penandatangan memang berwenang mewakili perusahaan?</li>
        <li>Apakah materai dan tanda tangan para pihak sudah lengkap?</li>
      </ul>
      <p>Bila Anda sudah memiliki draf, layanan <strong>Telaah Dokumen Tertulis</strong> adalah cara tercepat memetakan risiko klausulnya sebelum ditandatangani.</p>`
  },
  5: {
    title: 'Panduan Lengkap NIB & OSS untuk Pelaku Usaha',
    category: 'Legalitas',
    date: '21 Nov 2026',
    read: '5 min baca',
    image: 'images/blog-5.svg',
    imageAlt: 'Ilustrasi pengurusan NIB melalui OSS',
    body: `
      <p><strong>Nomor Induk Berusaha (NIB)</strong> adalah identitas berusaha yang diterbitkan melalui sistem Online Single Submission (OSS) berdasarkan PP 5/2021 tentang Perizinan Berusaha Berbasis Risiko. NIB menggantikan TDP dan SIUP lama, dan menjadi syarat dasar hampir seluruh aktivitas berusaha di Indonesia.</p>
      <h4>Alur Umum Mengurus NIB</h4>
      <ul>
        <li><strong>Tentukan badan usaha & KBLI</strong> — Klasifikasi Baku Lapangan Usaha sesuai kegiatan nyata Anda. KBLI menentukan tingkat risiko dan izin lanjutannya.</li>
        <li><strong>Selesaikan dokumen dasar</strong> — akta pendirian (PT/CV/Firma), pernyataan pendirian (PT Perorangan), dan dokumen pendukung lain.</li>
        <li><strong>Daftar/akun OSS dan ajukan NIB</strong> — isi data usaha, KBLI, modal, dan lokasi; sistem menerbitkan NIB bila data lengkap.</li>
        <li><strong>Penuhi komitmen perizinan</strong> — untuk KBLI berisiko menengah-tinggi, ada syarat yang wajib dipenuhi (persetujuan, sertifikat standar, atau izin sektoral) sebelum beroperasi penuh.</li>
      </ul>
      <h4>Hal yang Sering Salah Kaprah</h4>
      <ul>
        <li><strong>“Punya NIB berarti sudah boleh usaha apa saja.”</strong> Tidak — NIB adalah identitas; bidang tertentu tetap memerlukan izin/persetujuan sektoral sebelum beroperasi komersial.</li>
        <li><strong>KBLI dipilih asal ada.</strong> KBLI yang tidak sesuai kegiatan nyata menimbulkan masalah saat pengawasan dan perbankan.</li>
        <li><strong>Modal di OSS tidak realistis.</strong> Modal yang dicantumkan memiliki konsekuensi administratif dan perpajakan; isi sesuai rencana usaha.</li>
        <li><strong>Alamat usaha tidak sesuai domisili.</strong> Pastikan alamat sesuai dokumen domisili gedung/usaha.</li>
      </ul>
      <h4>Setelah NIB Terbit</h4>
      <p>Siapkan kelanjutan administratifnya: NPWP perusahaan, rekening atas nama perusahaan, pencatatan perpajakan sesuai ketentuan, dan penataan internal (AD/ART, pembukuan). Bila kegiatan berubah, perbarui data/KBLI di OSS agar tetap akurat.</p>
      <p>Gunakan <strong>Checklist Legalitas Usaha</strong> dan <strong>Estimasi Layanan</strong> di bagian Alat Hukum halaman ini untuk memetakan tahap dan waktu pengurusannya.</p>`
  },
  6: {
    title: 'Menganalisis Kasus Wanprestasi dengan Metode IRAC',
    category: 'Non-Litigasi',
    date: '14 Nov 2026',
    read: '8 min baca',
    image: 'images/blog-6.svg',
    imageAlt: 'Ilustrasi kerangka analisis IRAC',
    body: `
      <p><strong>IRAC</strong> adalah kerangka analisis hukum empat langkah — <em>Issue, Rule, Application, Conclusion</em> — yang dipakai praktisi untuk memetakan persoalan secara terstruktur sebelum menentukan strategi. Berikut cara menerapkannya pada kasus wanprestasi, lengkap dengan contoh sengketa utang piutang.</p>
      <h4>1. Issue — Rumusan Masalahnya Apa?</h4>
      <p>Tentukan pertanyaan hukum intinya secara spesifik. Contoh: <em>"Apakah debitur wanprestasi karena tidak membayar invoice yang telah jatuh tempo, dan langkah apa yang dapat ditempuh?"</em> Rumusan yang tajam membuat analisis berikutnya terarah.</p>
      <h4>2. Rule — Aturan Apa yang Mengaturnya?</h4>
      <ul>
        <li><strong>Pasal 1320 KUHPerdata</strong> — syarat sah perjanjian.</li>
        <li><strong>Pasal 1338 KUHPerdata</strong> — perjanjian yang sah mengikat seperti undang-undang dan wajib dilaksanakan dengan itikad baik.</li>
        <li><strong>Pasal 1243 KUHPerdata</strong> — kewajiban ganti rugi (biaya, kerugian, bunga) bila debitur lalai setelah dinyatakan lalai.</li>
        <li><strong>Pasal 1865 KUHPerdata</strong> — beban pembuktian ada pada pihak yang mendalilkan.</li>
      </ul>
      <h4>3. Application — Bagaimana Fakta Bertemu Aturan?</h4>
      <p>Di sinilah pekerjaan utamanya: cocokkan bukti dengan aturan. Perjanjian/invoice dan bukti transfer menunjukkan prestasi yang diperjanjikan; tanggal jatuh tempo dan riwayat pembayaran (termasuk pembayaran sebagian) menunjukkan prestasi yang belum terpenuhi; somasi yang telah dikirim menunjukkan debitur telah dinyatakan lalai. Setiap dalil harus dapat ditunjuk buktinya — di sinilah banyak kasus kuat atau runtuh.</p>
      <h4>4. Conclusion — Kesimpulan & Langkahnya Apa?</h4>
      <p>Tutup dengan simpulan yang dapat ditindaklanjuti, misalnya: <em>"Unsur wanprestasi terpenuhi; langkah bertahap: somasi II dengan tenggat terakhir, tawaran mediasi/cicilan tertulis, dan bila gagal — gugatan."</em> Kesimpulan yang baik selalu berpasangan dengan langkah konkret dan tenggat waktu.</p>
      <h4>Kesalahan yang Sering Terjadi</h4>
      <ul>
        <li>Langsung ke kesimpulan tanpa menguji bukti (melompat dari Rule ke Conclusion).</li>
        <li>Rumusan Issue terlalu umum ("ada sengketa utang") sehingga analisis melebar.</li>
        <li>Mengabaikan pembayaran sebagian atau kesepakatan pembayaran ulang yang mengubah posisi hukum.</li>
      </ul>
      <p>Anda dapat mempraktikkan langkah pertama pemetaan ini dengan <strong>Triase Kasus Klien</strong> di bagian Alat Hukum. Untuk analisis IRAC atas kasus konkret Anda, jadwalkan konsultasi agar dibedah bersama praktisi.</p>`
  }
};

function initArticleReader() {
  const modal = document.getElementById('article-modal');
  const content = document.getElementById('article-modal-content');
  const closeBtn = document.getElementById('close-article-modal');
  if (!modal || !content) return;

  let lastFocus = null;

  window.closeArticleModal = function () {
    modal.classList.remove('open');
    document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  };

  window.toggleAllArticles = function () {
    const grid = document.querySelector('.blog-grid');
    const btn = document.getElementById('btn-all-articles');
    if (!grid) return;
    const show = grid.classList.toggle('show-all');
    if (btn) {
      btn.setAttribute('aria-expanded', show ? 'true' : 'false');
      btn.innerHTML = show
        ? 'Tampilkan Lebih Sedikit <i class="fas fa-chevron-up"></i>'
        : 'Lihat Semua Artikel <i class="fas fa-chevron-down"></i>';
    }
    if (show) {
      document.querySelectorAll('.blog-card-extra').forEach(el => el.classList.add('active'));
    }
  };

  window.openArticle = function (id) {
    const art = ARTICLES[id];
    if (!art) return;
    lastFocus = document.activeElement;

    const others = Object.keys(ARTICLES)
      .filter(k => Number(k) !== Number(id))
      .map(k => {
        const a = ARTICLES[k];
        return '<button type="button" class="' + (Number(k) === Number(id) ? 'current' : '') + '" onclick="openArticle(' + k + ')">' + escapeHtml(a.title) + '</button>';
      })
      .join('');

    content.innerHTML =
      '<div class="article-hero"><img src="' + art.image + '" alt="' + escapeHtml(art.imageAlt) + '" onerror="this.onerror=null;this.src=\'images/portrait-hero.jpg\'"></div>' +
      '<div class="article-body">' +
        '<div class="article-meta-row">' +
          '<span class="article-category-chip">' + escapeHtml(art.category) + '</span>' +
          '<span><i class="far fa-calendar"></i> ' + escapeHtml(art.date) + '</span>' +
          '<span><i class="far fa-clock"></i> ' + escapeHtml(art.read) + '</span>' +
          '<span><i class="far fa-user"></i> Jerianto Mokoagow, S.AB., S.H.</span>' +
        '</div>' +
        '<h3 class="article-title" id="article-modal-title">' + escapeHtml(art.title) + '</h3>' +
        '<div class="article-content">' + art.body + '</div>' +
        '<div class="article-disclaimer">Artikel ini berisi informasi hukum yang bersifat umum dan edukatif, bukan nasihat hukum untuk kasus tertentu. Untuk penilaian atas persoalan Anda, silakan jadwalkan konsultasi langsung dengan praktisi.</div>' +
        '<div class="article-nav">' +
          '<div class="article-nav-title">Artikel lainnya</div>' +
          '<div class="article-nav-links">' +
            Object.keys(ARTICLES).map(k => {
              const a = ARTICLES[k];
              const cur = Number(k) === Number(id);
              return '<button type="button" class="' + (cur ? 'current' : '') + '" onclick="openArticle(' + k + ')"' + (cur ? ' aria-current="true"' : '') + '>' + escapeHtml(a.title) + '</button>';
            }).join('') +
          '</div>' +
          '<div style="margin-top:1.25rem;"><a href="#booking" class="btn btn-primary" onclick="closeArticleModal()">Jadwalkan Konsultasi</a></div>' +
        '</div>' +
      '</div>';

    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    const container = modal.querySelector('.modal-container');
    if (container) container.scrollTop = 0;
    if (closeBtn) closeBtn.focus();
  };

  if (closeBtn) closeBtn.addEventListener('click', window.closeArticleModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) window.closeArticleModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) window.closeArticleModal();
  });
}

/* ========================================
   BILINGUAL UI — Bahasa Indonesia / English
   Menggunakan kamus dari js/lang.js (objek LANG)
   ======================================== */

window.currentLang = 'id';

function getLangValue(lang, path) {
  const parts = path.split('.');
  let obj = LANG[lang];
  for (const p of parts) {
    if (!obj || typeof obj !== 'object') return null;
    obj = obj[p];
  }
  return obj;
}

function applyLanguage(lang) {
  const toEn = lang === 'en';

  document.documentElement.lang = toEn ? 'en' : 'id';

  // Terjemahkan elemen dengan atribut data-i18n (teks isi)
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const val = getLangValue(lang, key);
    if (val !== null && val !== undefined) {
      el.innerHTML = val;
    }
  });

  // Terjemahkan placeholder input
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    const val = getLangValue(lang, key);
    if (val !== null && val !== undefined) {
      el.placeholder = val;
    }
  });

  // Terjemahkan aria-label
  document.querySelectorAll('[data-i18n-aria]').forEach(el => {
    const key = el.getAttribute('data-i18n-aria');
    const val = getLangValue(lang, key);
    if (val !== null && val !== undefined) {
      el.setAttribute('aria-label', val);
    }
  });

  // Update tombol bahasa aktif
  document.querySelectorAll('.lang-btn').forEach(btn => {
    const active = btn.getAttribute('data-lang') === lang;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
  });

  window.currentLang = lang;
  try { localStorage.setItem('siteLang', lang); } catch (e) {}
}

function initLanguage() {
  let saved = 'id';
  try { saved = localStorage.getItem('siteLang') || 'id'; } catch (e) {}
  if (saved !== 'en' && saved !== 'id') saved = 'id';
  window.currentLang = saved;

  document.querySelectorAll('.lang-btn').forEach(btn => {
    const active = btn.getAttribute('data-lang') === saved;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    btn.addEventListener('click', () => applyLanguage(btn.getAttribute('data-lang')));
  });

  if (saved === 'en') applyLanguage('en');
}

function getAIResponseEN(text) {
  const t = ' ' + String(text || '').toLowerCase();
  const tail = '\n\nNote: this is general initial guidance only, not formal legal advice. For your specific case, please book a consultation for direct practitioner review.';
  const has = (...words) => words.some(w => t.includes(w));

  if (has('counter', 'received a demand', 'i got a demand', 'disomasi')) {
    return 'A counter-demand letter (counter-somasi) is a formal reply to a demand letter you received. In general: (1) do not immediately admit the debt or fault; (2) check the basis cited — agreement, amount, and due date; (3) respond in writing, calmly stating your position and proposing a solution if any (installments, a new deadline, mediation); (4) send it through a recorded channel so delivery can be proven. You can draft an initial version with the Demand Letter Generator in the Legal Tools section, then have a practitioner review it before sending.' + tail;
  }
  if (has('somasi', 'demand letter', 'warning letter', 'letter of demand')) {
    return 'A demand letter (somasi) is a written notice giving the other party a final opportunity to fulfill its obligations before legal action is taken, and is a customary prerequisite before filing a breach-of-contract lawsuit. A good demand letter includes: clear identities of both parties, the underlying agreement, a concrete description of the unfulfilled obligation, a specific demand, a reasonable deadline (commonly 3x24 hours, 7, or 14 calendar days), and the consequences of non-compliance. You can draft one initially with the Demand Letter Generator in the Legal Tools section.' + tail;
  }
  if (has('kuhp', 'criminal code', 'criminal law')) {
    return 'The new Criminal Code (Law No. 1 of 2023) took effect on 2 January 2026, replacing the old colonial-era code. Key changes include a renewed sentencing system (imprisonment, categorized fines, supervision, community service, and confinement), sentencing guidelines judges must consider, and explicit recognition of corporations as criminal subjects — meaning company management can be held liable for offences within the corporate environment. Businesses should review contracts and SOPs that still cite old articles. A summary is available in our Blog.' + tail;
  }
  if (has('posita', 'petitum', 'lawsuit', 'filing a claim', 'sue', 'civil claim')) {
    return 'In a civil lawsuit, the posita is the chronological exposition of facts and legal grounds, while the petitum is the relief requested from the court (for example, declaring a breach, ordering damages, and court costs). Practically: build the posita from the agreement through the unfulfilled performance to the loss, with each assertion supported by evidence; draft the petitum from primary to subsidiary relief, clearly and measurably, consistent with the posita. Our e-book "Mastering Posita & Petitum" (Lynk.id) covers this systematically.' + tail;
  }
  if (has('pt perorangan', 'perorangan', 'cv ', 'limited partnership', 'difference between pt', 'pt or cv', 'which entity', 'business entity')) {
    return 'In brief: an Individual Company (PT Perorangan) can be founded by one person, suits micro-small businesses, and carries limited liability. A Limited Partnership (CV) requires at least two parties — an active partner who manages (with unlimited personal liability) and a passive partner who only contributes capital. A general Limited Liability Company (PT) requires at least two shareholders, has directors and commissioners, and offers the most flexibility for investors and growth. Use the Business Legality Checklist in the Legal Tools section to track each formation path.' + tail;
  }
  if (has('nib', 'oss', 'business license', 'business identification', 'licensing', 'permit')) {
    return 'The basics of business legality today are: (1) a registered business entity, (2) a Business Identification Number (NIB) through the OSS system (Government Regulation 5/2021), and (3) sectoral licenses where your business field is regulated. The NIB now replaces the old TDP/SIUP, but a business registration number alone is not always sufficient — higher-risk business fields require additional approvals before full commercial operation.' + tail;
  }
  if (has('contract', 'agreement', 'nda', 'mou', 'clause', 'drafting')) {
    return 'A sound business contract typically includes: complete party identities and authority, background and definitions, scope and performance standards, price and payment schedule, duration and termination, confidentiality (NDA) and intellectual property, breach and damages provisions, force majeure, dispute resolution (deliberation, mediation, arbitration/court), governing law, and signatures of authorized parties. Avoid vague wording and one-sided clauses. If you already have a draft, choose the Written Document Review format when booking a consultation.' + tail;
  }
  if (has('breach', 'wanprestasi', 'default', 'damages', 'unfulfilled')) {
    return 'Breach of contract (wanprestasi) is the failure, in full or in part, to perform an obligation under an agreement. Under Article 1243 of the Indonesian Civil Code, a defaulting debtor who has been declared in default is liable for costs, losses, and interest. Before claiming, check: a valid agreement exists (Article 1320), performance is truly due and unfulfilled, a notice of default (somasi) has been given where the agreement does not provide otherwise, and the loss can be proven. The usual path is: demand letter, negotiation/mediation, then lawsuit. Use Case Triage in the Legal Tools section to map your evidence readiness.' + tail;
  }
  if (has('debt', 'receivable', 'unpaid', 'iou', 'irac')) {
    return 'Analyzing a debt issue with the IRAC framework: Issue — is this a payment breach dispute? Rule — Articles 1320 and 1338 (valid, binding agreements), 1243 (damages), and 1865 (burden of proof) of the Civil Code. Application — match the agreement, receipts, transfer proof, and chats against the facts: amounts, due dates, and any partial payments. Conclusion — demand letter, then negotiation or mediation, then a court claim if necessary. Well-organized evidence and a firm yet proportionate demand letter are the keys to successful non-litigation collection.' + tail;
  }
  if (has('mediation', 'arbitration', 'negotiat', 'out of court', 'dispute resolution')) {
    return 'Non-litigation dispute resolution is generally faster, more confidential, and preserves business relationships. Negotiation is direct deliberation between the parties. Mediation uses a neutral mediator (and is a mandatory first step in certain civil court cases under Supreme Court Regulation 1/2016). Arbitration produces a final and binding award under Law 30/1999. Choose based on dispute value, confidentiality needs, speed, and whether you want to preserve the business relationship.' + tail;
  }
  if (has('online fraud', 'scam', 'cheated', 'fraud')) {
    return 'If you are a victim of online transaction fraud: (1) secure all evidence — screenshots, full chats, transfer proof, account numbers; (2) contact your bank or e-wallet provider to freeze or trace the funds and report the account to the platform; (3) report to the police with your evidence; (4) pursue the civil route as well (demand letter and damages claim) once the perpetrator is identified, because a criminal report alone does not automatically return your money. Use Case Triage first to map your evidence.' + tail;
  }
  if (has('evidence', 'proof', 'witness', 'whatsapp chat as evidence')) {
    return 'The burden of proof rests on the party asserting a claim (Article 1865 of the Civil Code). Recognized civil evidence includes written documents, witnesses, presumptions, admissions, and oaths. In electronic practice, transfer proofs, invoices, emails, and WhatsApp conversations can be submitted — their weight depends on authenticity, relevance to the agreement, and chronological consistency. Keep originals plus an ordered digital copy, export full chats rather than cropped screenshots, and prepare a one-page chronology from the start.' + tail;
  }
  if (has('land', 'certificate', 'title deed', 'property dispute')) {
    return 'Land disputes generally concern ownership, boundaries, inheritance, or defective transactions. Start by checking the certificate (SHM/HGB) and its history at the National Land Agency (BPN), then match it against supporting documents such as sale deeds, tax receipts (PBB), and physical possession. A transfer of title is executed before a PPAT (land deed official) and registered with the BPN. I can help with initial document triage and general non-litigation strategy; for the transfer deed itself you will still need a PPAT.' + tail;
  }
  if (has('employee', 'employment', 'termination', 'severance', 'phk', 'worker')) {
    return 'Indonesian industrial relations are governed by the Manpower Law as amended by the Job Creation Law and its implementing regulations. Frequent disputes involve fixed-term vs. permanent employment status, termination procedures and entitlements (severance pay, long-service pay, compensation for rights — the formula depends on the termination reason), and minimum wage and religious holiday allowances. Disputes typically proceed through bipartite negotiation, manpower office mediation, then the Industrial Relations Court. Your employment agreement and termination chronology should be reviewed for any concrete case.' + tail;
  }
  if (has('inheritance', 'heir', 'will', 'estate')) {
    return 'Estate distribution depends on the legal system applicable to the deceased (Civil Code, Islamic law under the Compilation of Islamic Law, or customary law) and on any will. Map it step by step: identify the deceased, date of death, and the estate (assets and debts); identify the heirs under the applicable system; check for a will and any marital property agreement; inventory assets such as land certificates, bank accounts, and vehicles. Settlement can proceed through family deliberation, a court determination of heirs, or a notarial division deed depending on complexity.' + tail;
  }
  if (has('divorce', 'custody', 'alimony')) {
    return 'Divorce can only be granted by a court (Religious Court for Muslims, District Court for non-Muslims) on statutory grounds such as continuous conflict or abandonment. Matters usually decided together include child custody (based on the child best interests), child and spousal support, and division of joint marital property unless a separation-of-property agreement exists. Mediation is generally required first. Because the process is procedural and sensitive, assistance from the drafting stage is strongly recommended.' + tail;
  }
  if (has('personal data', 'privacy', 'data breach', 'pdp')) {
    return 'Personal data protection is governed by Law No. 27 of 2022 (the PDP Law). Data controllers must have a lawful basis for processing, clear purposes, adequate security, and must notify affected parties no later than 3x24 hours after becoming aware of a protection failure. Non-compliance risks administrative sanctions, civil claims, and criminal penalties for certain data abuses. For businesses routinely processing customer or employee data, a vendor-contract audit, privacy policy, and incident response procedure are the minimum reasonable steps.' + tail;
  }
  if (has('ebook', 'e-book', 'book', 'lynk')) {
    return 'Our featured e-book is "Mastering Posita & Petitum" — a systematic guide to drafting sharp, coherent posita and petitum for civil claims, complete with claim logic structure. You can view its summary in the E-Book section of this page and purchase it via Lynk.id using the "Get it on Lynk.id" button.' + tail;
  }
  if (has('jerianto', 'who is', 'background', 'education', 'experience', 'profile')) {
    return 'Jerianto Mokoagow, S.AB., S.H. is a Legal Consultant & Non-Litigation Practitioner based at Jl. Santiago Buha, Buha Subdistrict, Mapanget District, Manado City. His background: Bachelor of Business Administration (S.AB.) from Sam Ratulangi University; Bachelor of Laws (S.H.) from Indonesia Open University; and preparation toward the Advocate Professional Exam. His practice focuses on corporate and contract law, demand letters and non-litigation dispute resolution, and business legality (company formation and NIB-OSS). He is also the author of the e-book "Mastering Posita & Petitum".' + tail;
  }
  if (has('advocate', 'lawyer', 'consultant')) {
    return 'In brief: an Advocate (under Law 18/2003) is a legal profession who may represent clients in court, provide advice, and defend cases. A legal consultant provides advisory and out-of-court assistance — such as contract review, demand letters, negotiation, legality audits, and business formation — without appearing as counsel in court sessions. Jerianto Mokoagow practice focuses on such non-litigation assistance, and he can help map the right options if your matter does require court representation.' + tail;
  }
  if (has('cost', 'price', 'fee', 'how much', 'tarif', 'biaya')) {
    return 'Indicative service packages: Legal Consultation from IDR 150,000 per session (60 minutes, video call or in person); Contract Drafting/Review from IDR 750,000 per document; Company Formation + OSS from IDR 2,500,000 per package. The final price depends on complexity and document completeness — see the Service Packages section, or book a consultation for an accurate quote.' + tail;
  }
  if (has('schedule', 'book', 'appointment', 'when can')) {
    return 'Consultations are available via exclusive video call (from anywhere), in-person meetings in Manado, or written document review. Fill in the "Book a Consultation" form on this page (name, WhatsApp number, format, topic, preferred date) — a summary will be generated automatically for you to send via WhatsApp. We usually confirm replies during business hours (Monday to Friday, 08:00-17:00 WITA).' + tail;
  }
  if (has('where', 'location', 'address', 'office', 'manado')) {
    return 'Our office is located at Jl. Santiago Buha, Buha Subdistrict, Mapanget District, Manado City, North Sulawesi. We serve in-person consultations in Manado and online video consultations across Indonesia. You can open the location via the "Open in Google Maps" link in the Contact section, or reach us on WhatsApp at 0852-5698-9900 / jerrymokoagow@gmail.com.' + tail;
  }
  if (has('how long', 'duration', 'eta')) {
    return 'Timelines depend on the service: demand letter drafting usually takes 3-5 business days (regular) or 1-2 business days (express); contract drafting/review 5-7 business days (regular) or 2-3 (express); company formation including OSS licensing 7-14 business days (regular) or 3-5 (express). Use the Service & Timeline Estimator in the Legal Tools section for a tailored estimate.' + tail;
  }
  if (has('hello', 'hi', 'good morning', 'good afternoon', 'good evening', 'your name', 'who are you')) {
    return 'Hello! I am the JM AI Assistant, the initial legal analysis assistant of Jerianto Mokoagow, S.AB., S.H. I can explain topics such as demand letters, business contracts, breach of contract, debt analysis using the IRAC method, company formation (PT/CV/Firma), NIB & OSS, posita & petitum, mediation, evidence, and the 2026 Criminal Code. Please type your question in plain language.' + tail;
  }
  if (has('thank', 'thanks')) {
    return 'You are welcome, glad to help. If you would like to explore another legal topic — demand letters, contracts, business legality, or the new Criminal Code — please feel free to ask. For handling a concrete case, you can also book a consultation directly on this page.' + tail;
  }
  return 'That topic is not yet in my knowledge base, but I can help with: demand & counter-demand letters; business contracts, NDAs, and valid-agreement requirements; breach of contract, damages, and debt analysis (IRAC); forming a PT/CV/Firma, individual companies, NIB & OSS; posita & petitum; mediation/arbitration; evidence; the 2026 Criminal Code; online fraud; land; employment; inheritance; and divorce (general information). Try asking, for example: "How do I make a valid demand letter?" — or, for a concrete case, book a consultation for direct practitioner review.' + tail;
}