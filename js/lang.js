/* ========================================
   LANG — Kamus Bahasa (Indonesia / English)
   Digunakan oleh initLanguage() / applyLanguage() di script.js
   Struktur: LANG[lang][section][key]
   ======================================== */

const LANG = {
  id: {
    skip: {
      content: 'Langsung ke konten utama'
    },
    nav: {
      home: 'Beranda',
      about: 'Tentang',
      services: 'Keahlian',
      ai: 'Asisten AI',
      tools: 'Alat Hukum',
      ebook: 'E-Book',
      testimonials: 'Testimoni',
      pricing: 'Paket',
      blog: 'Blog',
      contact: 'Kontak',
      booking: 'Jadwalkan Konsultasi'
    },
    hero: {
      badge: 'Berbasis di Manado • Melayani Klien di Seluruh Indonesia',
      title: 'Kepastian Hukum untuk<br>Bisnis yang Melangkah <span class="gradient-animated-text">Lebih Jauh</span>',
      subtitle: 'Penyusunan dan telaah kontrak, strategi somasi dan counter-somasi, serta legalitas usaha yang tertata rapi. Setiap langkah dikerjakan dengan ketelitian seorang praktisi hukum yang berpusat di Manado, Sulawesi Utara.',
      cta: {
        consult: 'Jadwalkan Konsultasi',
        ai: 'Coba Asisten AI'
      },
      stats: {
        years: 'Tahun Pengalaman',
        contracts: 'Kontrak Diselesaikan',
        success: 'Tingkat Keberhasilan Somasi'
      },
      card: {
        title: 'Konsultasi Hukum Eksklusif',
        subtitle: 'Pendampingan pribadi dari praktisi hukum',
        cta: 'Hubungi via WhatsApp'
      },
      scroll: 'Gulir ke bawah'
    },
    about: {
      badge: 'Tentang Kami',
      title: 'Dibangun dari Fondasi Akademik yang Kuat<br>dan Praktik yang Nyata',
      desc: 'Kredensial dan pengalaman yang menjadi landasan kepercayaan klien kami.',
      name: 'Jerianto Mokoagow, S.AB., S.H.',
      role: 'Legal Consultant & Non-Litigation Practitioner',
      location: 'Berdasarkan di Manado, Sulawesi Utara — melayani luring dan daring seluruh Indonesia',
      quote: '"Hukum bukan sekadar aturan, tetapi alat untuk menghadirkan keadilan dan kepastian bagi setiap orang."',
      edu1: {
        degree: 'Sarjana Administrasi Bisnis (S.AB.)',
        university: 'Universitas Sam Ratulangi, Manado',
        desc: 'Fondasi pemahaman tata kelola, operasional, dan dinamika bisnis.'
      },
      edu2: {
        degree: 'Sarjana Hukum (S.H.)',
        university: 'Universitas Terbuka Indonesia',
        desc: 'Pendalaman hukum perdata, perikatan, dan prosedur penyelesaian sengketa.'
      },
      edu3: {
        degree: 'Persiapan Menuju Ujian Profesi Advokat',
        desc: 'Pembekalan materi ujian profesi advokat: hukum acara, etika profesi, dan penyusunan dokumen hukum.',
        detail: 'Memperkuat kesiapan menghadapi ujian profesi advokat secara profesional dan etis.'
      },
      stats: {
        contracts: '100+ Kontrak',
        contractsCaption: 'disusun dan ditelaah',
        somasi: '50+ Somasi',
        somasiCaption: 'diselesaikan secara non-litigasi',
        business: '30+ Badan Usaha',
        businessCaption: 'dibantu pendirian dan perizinan'
      }
    },
    services: {
      badge: 'Area Keahlian',
      title: 'Praktik Hukum dengan Presisi<br>Dari Ruang Rapat hingga Penyelesaian Non-Litigasi',
      desc: 'Klik setiap pilar keahlian untuk melihat rincian cakupan kerja, dokumen yang dihasilkan, dan estimasi tahapan penanganan.',
      '1': {
        title: 'Hukum Korporasi & Kontrak',
        desc: 'Penyusunan dan telaah kontrak strategis dengan fokus pada mitigasi risiko, keseimbangan klausul, dan perlindungan jangka panjang bagi pelaku usaha.',
        feature1: 'MoU & Perjanjian Kerja Sama',
        feature2: 'NDA & Rahasia Perdagangan',
        feature3: 'Kontrak Kerja & Kemitraan',
        feature4: 'Klausul Penting & Mitigasi Risiko',
        cta: 'Pelajari Cakupan'
      },
      '2': {
        title: 'Non-Litigasi & Penyelesaian Sengketa',
        desc: 'Somasi, counter-somasi, negosiasi, dan analisis hukum terstruktur dengan metode IRAC untuk penyelesaian sengketa strategis di luar pengadilan.',
        feature1: 'Surat Teguran (Somasi)',
        feature2: 'Analisis Hukum IRAC',
        feature3: 'Posita & Petitum',
        feature4: 'Negosiasi & Mediasi',
        cta: 'Pelajari Cakupan'
      },
      '3': {
        title: 'Pintar Legalitas Usaha',
        desc: 'Perizinan komersial, pendirian badan usaha (PT, CV, Firma, Usaha Perorangan), NIB melalui OSS, dan penataan struktur entitas agar usaha siap tumbuh.',
        feature1: 'Pendirian PT, CV, Firma',
        feature2: 'NIB melalui OSS',
        feature3: 'AD/ART & Struktur Entitas',
        feature4: 'Audit Legalitas Internal',
        cta: 'Pelajari Cakupan'
      },
      '4': {
        title: 'Karya Digital & E-Books',
        desc: 'Panduan praktis yang disusun dari pengalaman lapangan, tersedia untuk dipelajari kapan saja, termasuk e-book unggulan <strong>Mahir Menyusun Posita & Petitum</strong>.',
        feature1: 'E-Book Hukum Praktis',
        feature2: 'Panduan Posita & Petitum',
        feature3: 'Materi Edukasi Hukum',
        feature4: 'Akses via Lynk.id',
        cta: 'Pelajari Cakupan'
      },
      '5': {
        title: 'Audit Legalitas & Tata Kelola',
        desc: 'Pemeriksaan kepatuhan badan usaha: dokumen perusahaan, perizinan, kontrak berjalan, dan tata kelola internal agar risiko hukum terdeteksi sejak dini.',
        feature1: 'Audit Dokumen Perusahaan',
        feature2: 'Matriks Risiko Kepatuhan',
        feature3: 'Checklist Perizinan Berusaha',
        feature4: 'Rekomendasi Tata Kelola',
        cta: 'Pelajari Cakupan'
      },
      '6': {
        title: 'Konsultasi Hukum Online',
        desc: 'Pendampingan hukum jarak jauh untuk pelaku usaha di seluruh Indonesia: konsultasi video call, telaah dokumen daring, dan arahan langkah hukum yang jelas.',
        feature1: 'Konsultasi Video Call',
        feature2: 'Telaah Dokumen Jarak Jauh',
        feature3: 'Pendampingan Negosiasi Daring',
        feature4: 'Ringkasan Langkah Hukum',
        cta: 'Pelajari Cakupan'
      }
    },
    ai: {
      badge: 'Asisten Hukum AI',
      title: 'Tanya Hukum AI — Asisten Analisis yang Berpikir<br>Seperti Praktisi Hukum',
      desc: 'Dapatkan gambaran awal atas persoalan kontrak, somasi, atau legalitas usaha dengan kerangka analisis terstruktur sebagai titik awal sebelum konsultasi langsung.',
      subtitle: 'JM AI Assistant',
      role: 'Asisten Analisis Hukum Awal',
      quickLabel: 'Pertanyaan Cepat:',
      chip1: 'KUHP Baru 2026',
      chip2: 'Prosedur Somasi',
      chip3: 'Kontrak Bisnis',
      chip4: 'Legalitas Usaha',
      chip5: 'Utang Piutang',
      chip6: 'Bentuk Badan Usaha',
      openChat: 'Buka Obrolan AI',
      disclaimer: 'Hasil analisis bersifat orientasi awal dan memerlukan telaah praktisi',
      widget: {
        title: 'JM AI Assistant',
        status: 'Online • Analisis Awal',
        welcome: 'Halo! Saya JM AI Assistant. Ada yang ingin Anda tanya seputar hukum bisnis, kontrak, atau somasi?',
        input: 'Ketik pertanyaan hukum Anda...',
        disclaimer: '⚠️ Asisten AI memberikan informasi umum, bukan saran hukum resmi.'
      }
    },
    tools: {
      badge: 'Alat Hukum Interaktif',
      title: 'Persiapan Perkara & Legalitas Usaha<br>Dalam Satu Ruang Kerja',
      desc: 'Gunakan alat bantu interaktif di bawah ini untuk triase awal kasus, menyusun kerangka somasi, mengecek kesiapan legalitas usaha, hingga estimasi linimasa layanan.',
      triase: {
        title: '1. Triase Kasus Klien',
        desc: 'Analisis awal kronologi & kesiapan bukti',
        category: 'Ranah / Kategori Perkara',
        chronology: 'Ringkasan Kronologi Singkat',
        evidence: 'Bukti yang Sudah Dimiliki',
        btn: 'Hasilkan Triase Awal'
      },
      somasi: {
        title: '2. Generator Kerangka Somasi',
        desc: 'Susun surat teguran awal sebelum difinalisasi praktisi',
        sender: 'Nama Pengirim / Klien',
        recipient: 'Nama Pihak Penerima Somasi',
        obligation: 'Pokok Kewajiban / Wanprestasi',
        deadline: 'Tenggat Pemenuhan',
        btn: 'Buat Draf Somasi'
      },
      checklist: {
        title: '3. Checklist Legalitas Usaha',
        desc: 'Pantau 4 tahap kesiapan pendirian & perizinan',
        entity: 'Pilih Bentuk Badan Usaha',
        reset: 'Reset Checklist'
      },
      estimate: {
        title: '4. Estimasi Layanan & Linimasa',
        desc: 'Perkiraan waktu dan persiapan dokumen',
        service: 'Jenis Layanan Hukum',
        priority: 'Tingkat Prioritas',
        btn: 'Hitung Estimasi'
      }
    },
    ebook: {
      badge: 'Karya Digital',
      title: 'E-Book Eksklusif<br>Mahir Menyusun Posita & Petitum',
      desc: 'Panduan sistematis untuk menyusun posita dan petitum yang tajam, runtut, dan mudah dipahami majelis hakim, lengkap dengan struktur logika gugatan perdata.',
      feature1: 'Struktur logika gugatan perdata',
      feature2: 'Mudah dipahami majelis hakim',
      feature3: 'Tersedia untuk dipelajari kapan saja',
      cta: {
        summary: 'Lihat Daftar Isi',
        get: 'Dapatkan di Lynk.id'
      },
      toc: {
        title: 'Daftar Isi — Mahir Menyusun Posita & Petitum',
        subtitle: 'Ini daftar babnya saja. Isi lengkap tiap bab tersedia di dalam e-book.',
        chapters: [
          'Bab 1 — Kedudukan Posita & Petitum dalam Gugatan Perdata',
          'Bab 2 — Syarat Formil & Materiil Gugatan yang Sah',
          'Bab 3 — Menyusun Posita: Kronologi, Fakta, dan Dasar Hukum',
          'Bab 4 — Menyusun Petitum: Primer, Subsidair, dan Tuntutan yang Terukur',
          'Bab 5 — Menyelaraskan Posita & Petitum agar Tidak Kontradiktif',
          'Bab 6 — Kesalahan Umum: Petitum Kabur, Obscuur Libel, dan Petitum yang Tak Terdukung Bukti',
          'Bab 7 — Checklist Final Sebelum Mendaftarkan Gugatan'
        ],
        note: 'Ingin mempelajari tiap bab secara lengkap? Dapatkan e-booknya di Lynk.id.'
      }
    },
    testimonials: {
      badge: 'Testimoni Klien',
      title: 'Klien Kami Yakin<br>Dengan Layanan Kami',
      desc: 'Ini adalah beberapa cerita dari klien yang telah kami bantu menyelesaikan masalah hukum mereka.',
      cta: 'Ingin berbagi pengalaman Anda?',
      ctaBtn: 'Kirim Testimoni',
      t1: '"Bantu kami menyelesaikan sengketa utang piutang tanpa harus ke pengadilan. Proses somasi sangat profesional dan cepat."',
      t1Name: 'Andi Haryanto',
      t1Role: 'Direktori PT Sejahtera Abadi, Manado',
      t2: '"Pembuatan kontrak kerja sama dengan mitra asing berjalan lancar. Semua klausul ditinjau dengan matang."',
      t2Name: 'Siti Rahayu',
      t2Role: 'Pemilik CV Maju Jaya, Bitung',
      t3: '"Pendirian PT dan pengurusan NIB melalui OSS sangat terorganisir. Sekarang usaha kami sudah legal dan siap tumbuh."',
      t3Name: 'Budi Mertua',
      t3Role: 'Founder Startup Teknologi, Manado'
    },
    faq: {
      badge: 'Pertanyaan Umum',
      title: 'Pertanyaan yang Sering<br>Diajak Oleh Klien',
      desc: 'Jika pertanyaan Anda tidak tercantum di bawah, jangan ragu untuk menghubungi kami langsung.',
      q1: 'Apakah konsultasi bisa dilakukan secara daring (online)?',
      a1: 'Ya, kami melayani konsultasi baik luring di Manado maupun daring melalui video call di seluruh Indonesia. Pilih format yang sesuai saat jadwalkan konsultasi.',
      q2: 'Berapa biaya konsultasi hukum?',
      a2: 'Biaya konsultasi bervariasi tergantung jenis layanan dan kompleksitas kasus. Kami menawarkan paket reguler dan ekspres. Silakan jadwalkan konsultasi untuk mendapatkan estimasi biaya yang jelas.',
      q3: 'Apakah Asisten AI bisa menggantikan konsultasi dengan praktisi hukum?',
      a3: 'Tidak. Asisten AI hanya memberikan informasi umum dan orientasi awal. Untuk saran hukum resmi dan penanganan kasus, Anda masih perlu konsultasi langsung dengan praktisi hukum berlisensi.',
      q4: 'Berapa lama waktu pembuatan kontrak bisnis?',
      a4: 'Tergantung kompleksitas kontrak. Secara estimasi, penyusunan kontrak standar memakan waktu 3-7 hari kerja, sementara kompleks bisa hingga 2 minggu.',
      q5: 'Apakah Anda membantu pendirian badan usaha di luar Manado?',
      a5: 'Ya. Meskipun kami berbasis di Manado, kami dapat membantu pendirian badan usaha dan perizinan OSS untuk klien di seluruh Indonesia secara daring.',
      q6: 'Apa yang dibawa saat konsultasi pertama?',
      a6: 'Bawa semua dokumen terkait kasus (kontrak, bukti transfer, chat, identitas pihak lawan, dll.) serta ringkasan kronologi singkat agar konsultasi lebih maksimal.'
    },
    blog: {
      badge: 'Artikel & Edukasi',
      title: 'Pembaruan Hukum Terkini<br>Dari Praktisi',
      desc: 'Baca artikel edukasi hukum yang kami susun dari pengalaman lapangan dan peraturan terbaru.',
      cat: {
        criminal: 'Hukum Pidana',
        nonlitigation: 'Non-Litigasi',
        legality: 'Legalitas',
        contracts: 'Kontrak',
        legality2: 'Legalitas',
        nonlitigation2: 'Non-Litigasi'
      },
      art1: {
        title: 'Apa yang Berubah sejak KUHP Baru 2026 Berlaku?',
        excerpt: 'Ulasan comprehensif tentang perubahan pokok dalam KUHP baru yang mulai berlaku tahun ini dan dampaknya bagi pelaku usaha.'
      },
      art2: {
        title: 'Panduan Membuat Surat Somasi yang Sah dan Efektif',
        excerpt: 'Unsur-unsur wajib dalam surat teguran somasi dan langkah-langkah sebelum mengambil tindakan hukum lebih lanjut.'
      },
      art3: {
        title: 'Pendirian PT vs CV: Mana yang Tepat untuk Usaha Anda?',
        excerpt: 'Perbandingan antara Perseroan Terbatas dan Persekutuan Komanditer dari sisi modal, tanggung jawab, dan perpajakan.'
      },
      art4: {
        title: 'Kontrak Bisnis yang Aman: Klausul-Klausul Pentingnya',
        excerpt: 'Struktur kontrak yang melindungi kedua pihak — dari para pihak dan pembayaran hingga wanprestasi dan penyelesaian sengketa.'
      },
      art5: {
        title: 'Panduan Lengkap NIB & OSS untuk Pelaku Usaha',
        excerpt: 'Apa itu NIB, bagaimana alur OSS, memilih KBLI yang tepat, dan perizinan yang masih dibutuhkan sesudah NIB terbit.'
      },
      art6: {
        title: 'Menganalisis Kasus Wanprestasi dengan Metode IRAC',
        excerpt: 'Issue, Rule, Application, Conclusion — kerangka berpikir terstruktur yang dipakai praktisi untuk memetakan sengketa.'
      },
      readMore: 'Baca Selengkapnya',
      allArticles: 'Lihat Semua Artikel'
    },
    pricing: {
      badge: 'Paket Layanan',
      popular: 'Populer',
      title: 'Pilih Paket yang Sesuai<br>dengan Kebutuhan Hukum Anda',
      desc: 'Kami menawarkan paket fleksibel untuk konsultasi dan penanganan hukum bisnis Anda.',
      session: '/session',
      document: '/dokumen',
      package: '/paket',
      note: 'Harga di atas adalah estimasi dan dapat bervariasi tergantung kompleksitas kasus. Hubungi kami untuk penawaran yang akurat.',
      '1': {
        title: 'Konsultasi Hukum',
        desc: 'Konsultasi satu kali melalui video call atau tatap muka untuk orientasi awal kasus Anda.'
      },
      '2': {
        title: 'Penyusunan Kontrak',
        desc: 'Penyusunan atau telaah kontrak bisnis dengan mitigasi risiko dan keseimbangan klausul.'
      },
      '3': {
        title: 'Pendirian Badan Usaha',
        desc: 'Pendirian PT, CV, atau Firma lengkap dengan pengurusan NIB melalui OSS dan AD/ART.'
      }
    },
    booking: {
      title: 'Jadwalkan Konsultasi Eksklusif',
      desc: 'Pilih tanggal dan format konsultasi yang sesuai. Kami akan membalas konfirmasi melalui WhatsApp.',
      label: {
        name: 'Nama Lengkap / Perusahaan',
        whatsapp: 'Nomor WhatsApp',
        format: 'Format Konsultasi',
        topic: 'Topik / Layanan Hukum',
        date: 'Preferensi Tanggal',
        summary: 'Ringkasan Kebutuhan Hukum'
      },
      format: {
        video: 'Video Call Eksklusif',
        inperson: 'Tatap Muka (Manado)',
        document: 'Telaah Dokumen Tertulis'
      },
      topicOptions: {
        kontrak: 'Korporasi & Kontrak',
        nonlitigasi: 'Non-Litigasi, Somasi & Sengketa',
        legalitas: 'Pintar Legalitas Usaha',
        ebook: 'Karya Digital / E-Book',
        lainnya: 'Lainnya'
      },
      agree: 'Saya setuju bahwa informasi di atas akan digunakan untuk keperluan konsultasi hukum dan tidak menggantikan saran hukum resmi.',
      submit: 'Buat Ringkasan Konsultasi',
      resultBadge: 'Ringkasan Siap Dikirim',
      waBtn: 'Kirim via WhatsApp'
    },
    contact: {
      badge: 'Kontak Kami',
      title: 'Mulai Percakapan yang Menentukan<br>Langkah Hukum Anda',
      desc: 'Terbuka untuk konsultasi privat, telaah kontrak korporasi, pendampingan somasi, dan penataan legalitas usaha di Manado maupun secara daring di seluruh Indonesia.',
      whatsapp: 'WhatsApp',
      whatsappNumber: '0852-5698-9900',
      whatsappCta: 'Konsultasi Langsung via WhatsApp',
      instagram: 'Instagram',
      instagramHandle: '@jerrymkwreal',
      instagramCta: 'Pembaruan & edukasi hukum',
      tiktok: 'TikTok',
      tiktokHandle: '@bahasilmuhukum',
      tiktokCta: 'Bahas ilmu hukum praktis',
      threads: 'Threads',
      threadsHandle: '@jerrymkwreal',
      threadsCta: 'Diskusi hukum praktis di Threads',
      email: 'Email',
      emailAddress: 'jerrymokoagow@gmail.com',
      emailCta: 'Kirim Email',
      address: 'Alamat Kantor',
      addressText: 'Jl. Santiago Buha No. 2, Lingkungan 2, Kel. Buha, Kec. Mapanget, Kota Manado, Sulawesi Utara',
      addressCta: 'Buka di Google Maps — Layanan luring & daring',
      portraitName: 'Jerianto Mokoagow, S.AB., S.H.',
      portraitRole: 'Legal Consultant &amp; Non-Litigation Practitioner'
    },
    footer: {
      desc: 'Legal Consultant & Non-Litigation Practitioner. Memberi kepastian hukum untuk bisnis yang melangkah lebih jauh.',
      services: 'Layanan',
      serviceLinks: {
        corporate: 'Korporasi & Kontrak',
        nonlitigation: 'Non-Litigasi & Somasi',
        legality: 'Legalitas Usaha',
        ebook: 'E-Book & Karya Digital',
        ai: 'Asisten AI Hukum'
      },
      company: 'Perusahaan',
      companyLinks: {
        about: 'Tentang Kami',
        testimonials: 'Testimoni',
        blog: 'Blog & Artikel',
        pricing: 'Paket Layanan',
        contact: 'Kontak'
      },
      directContact: 'Kontak Langsung',
      phone: 'Telp/WA: 0852-5698-9900',
      email: 'jerrymokoagow@gmail.com',
      address: 'Jl. Santiago Buha No. 2, Lingkungan 2, Kel. Buha, Kec. Mapanget, Kota Manado',
      hours: 'Senin - Jumat, 08:00 - 17:00 WITA',
      disclaimer: 'Informasi di situs ini bersifat umum dan tidak menggantikan konsultasi hukum langsung.',
      copyright: '© 2026 Jerianto Mokoagow, S.AB., S.H. Seluruh hak cipta dilindungi. Informasi bersifat rahasia dan ditujukan hanya untuk penerimanya.',
      waFloat: 'Chat WhatsApp'
    },
    attrs: {
      'Buka menu mobile': 'Open mobile menu',
      'Tutup menu': 'Close menu',
      'Buka obrolan AI': 'Open AI chat',
      'Tutup obrolan': 'Close chat',
      'Ganti mode gelap/terang': 'Toggle dark/light mode',
      'Tutup': 'Close',
      'Tutup artikel': 'Close article',
      'Gulir ke bawah ke bagian Tentang': 'Scroll down to the About section',
      'Galeri foto Jerianto Mokoagow': 'Photo gallery of Jerianto Mokoagow',
      'Ceritakan singkat kasus atau kebutuhan hukum Anda...': 'Briefly describe your case or legal needs...',
      'Ceritakan singkat kronologi kasus Anda...': 'Briefly describe your case chronology...',
      'Contoh: 08123456789': 'Example: 08123456789',
      'Contoh: Budi Santoso': 'Example: John Doe',
      'Contoh: CV Maju Jaya': 'Example: CV Maju Jaya',
      'Contoh: PT Sejahtera Abadi': 'Example: PT Sejahtera Abadi',
      'Ketik pertanyaan hukum Anda...': 'Type your legal question...',
      'Sebutkan kewajiban yang tidak dipenuhi...': 'State the unfulfilled obligation...'
    }
  },
  en: {
    skip: {
      content: 'Skip to main content'
    },
    nav: {
      home: 'Home',
      about: 'About',
      services: 'Expertise',
      ai: 'AI Assistant',
      tools: 'Legal Tools',
      ebook: 'E-Book',
      testimonials: 'Testimonials',
      pricing: 'Packages',
      blog: 'Blog',
      contact: 'Contact',
      booking: 'Book a Consultation'
    },
    hero: {
      badge: 'Based in Manado • Serving Clients Across Indonesia',
      title: 'Legal Certainty for<br>Business that Moves <span class="gradient-animated-text">Further</span>',
      subtitle: 'Contract drafting and review, demand letter (somasi) and counter-somasi strategy, and well-structured business legality. Every step is handled with the precision of a legal practitioner based in Manado, North Sulawesi.',
      cta: {
        consult: 'Book a Consultation',
        ai: 'Try the AI Assistant'
      },
      stats: {
        years: 'Years of Experience',
        contracts: 'Contracts Completed',
        success: 'Demand Letter Resolution Rate'
      },
      card: {
        title: 'Exclusive Legal Consultation',
        subtitle: 'Personal assistance from a legal practitioner',
        cta: 'Contact via WhatsApp'
      },
      scroll: 'Scroll down'
    },
    about: {
      badge: 'About Us',
      title: 'Built on a Strong Academic Foundation<br>and Real Practice',
      desc: 'Credentials and experience that form the foundation of our clients\' trust.',
      name: 'Jerianto Mokoagow, S.AB., S.H.',
      role: 'Legal Consultant & Non-Litigation Practitioner',
      location: 'Based in Manado, North Sulawesi — serving offline and online clients across Indonesia',
      quote: '"Law is not merely a set of rules, but a tool to deliver justice and certainty for everyone."',
      edu1: {
        degree: 'Bachelor of Business Administration (S.AB.)',
        university: 'Sam Ratulangi University, Manado',
        desc: 'A foundation in governance, operations, and business dynamics.'
      },
      edu2: {
        degree: 'Bachelor of Laws (S.H.)',
        university: 'Indonesia Open University',
        desc: 'In-depth study of civil law, obligations, and dispute resolution procedures.'
      },
      edu3: {
        degree: 'Preparation for the Advocate Professional Exam',
        desc: 'Exam preparation covering procedural law, professional ethics, and legal document drafting.',
        detail: 'Strengthening readiness to face the advocate professional exam professionally and ethically.'
      },
      stats: {
        contracts: '100+ Contracts',
        contractsCaption: 'drafted and reviewed',
        somasi: '50+ Demand Letters',
        somasiCaption: 'resolved through non-litigation',
        business: '30+ Business Entities',
        businessCaption: 'assisted with formation and licensing'
      }
    },
    services: {
      badge: 'Areas of Expertise',
      title: 'Legal Practice with Precision<br>From the Boardroom to Non-Litigation Resolution',
      desc: 'Click each practice area to view its scope, the documents produced, and the estimated handling stages.',
      '1': {
        title: 'Corporate & Contract Law',
        desc: 'Drafting and reviewing strategic contracts with a focus on risk mitigation, balanced clauses, and long-term protection for businesses.',
        feature1: 'MoU & Cooperation Agreements',
        feature2: 'NDAs & Trade Secrets',
        feature3: 'Employment & Partnership Contracts',
        feature4: 'Key Clauses & Risk Mitigation',
        cta: 'Learn the Scope'
      },
      '2': {
        title: 'Non-Litigation & Dispute Resolution',
        desc: 'Demand letters, counter-demand letters, negotiation, and structured legal analysis using the IRAC method for strategic out-of-court dispute resolution.',
        feature1: 'Demand Letters (Somasi)',
        feature2: 'IRAC Legal Analysis',
        feature3: 'Posita & Petitum',
        feature4: 'Negotiation & Mediation',
        cta: 'Learn the Scope'
      },
      '3': {
        title: 'Smart Business Legality',
        desc: 'Commercial licensing, business formation (PT, CV, Firma, sole proprietorship), Business Identification Number (NIB) via OSS, and entity structuring so your business is ready to grow.',
        feature1: 'Formation of PT, CV, Firma',
        feature2: 'NIB via OSS',
        feature3: 'Articles of Association & Entity Structure',
        feature4: 'Internal Legality Audit',
        cta: 'Learn the Scope'
      },
      '4': {
        title: 'Digital Works & E-Books',
        desc: 'Practical guides drawn from field experience, available to learn from anytime, including the featured e-book <strong>Mastering Posita & Petitum</strong>.',
        feature1: 'Practical Legal E-Book',
        feature2: 'Posita & Petitum Guide',
        feature3: 'Legal Education Materials',
        feature4: 'Access via Lynk.id',
        cta: 'Learn the Scope'
      },
      '5': {
        title: 'Legality Audit & Governance',
        desc: 'Compliance review of your company: corporate documents, licensing, ongoing contracts, and internal governance so legal risks are detected early.',
        feature1: 'Company Document Audit',
        feature2: 'Compliance Risk Matrix',
        feature3: 'Business Licensing Checklist',
        feature4: 'Governance Recommendations',
        cta: 'Learn the Scope'
      },
      '6': {
        title: 'Online Legal Consultation',
        desc: 'Remote legal assistance for businesses across Indonesia: video call consultations, online document review, and clear legal next steps.',
        feature1: 'Video Call Consultation',
        feature2: 'Remote Document Review',
        feature3: 'Online Negotiation Assistance',
        feature4: 'Summary of Legal Steps',
        cta: 'Learn the Scope'
      }
    },
    ai: {
      badge: 'AI Legal Assistant',
      title: 'Ask AI Legal — an analytical assistant that thinks<br>like a legal practitioner',
      desc: 'Get an initial overview of contract, demand letter, or business legality issues using a structured analysis framework as a starting point before a direct consultation.',
      subtitle: 'JM AI Assistant',
      role: 'Initial Legal Analysis Assistant',
      quickLabel: 'Quick Questions:',
      chip1: 'New Criminal Code 2026',
      chip2: 'Demand Letter Procedure',
      chip3: 'Business Contracts',
      chip4: 'Business Legality',
      chip5: 'Debt & Receivables',
      chip6: 'Business Entity Types',
      openChat: 'Open AI Chat',
      disclaimer: 'Results are initial guidance and require practitioner review',
      widget: {
        title: 'JM AI Assistant',
        status: 'Online • Initial Analysis',
        welcome: 'Hello! I am the JM AI Assistant. Is there anything you would like to ask about business law, contracts, demand letters, or business legality?',
        input: 'Type your legal question...',
        disclaimer: '⚠️ The AI Assistant provides general information, not formal legal advice.'
      }
    },
    tools: {
      badge: 'Interactive Legal Tools',
      title: 'Case Preparation & Business Legality<br>In One Workspace',
      desc: 'Use the interactive tools below for initial case triage, drafting a demand letter framework, checking business legality readiness, and estimating service timelines.',
      triase: {
        title: '1. Client Case Triage',
        desc: 'Initial chronology analysis & evidence readiness',
        category: 'Matter / Case Category',
        chronology: 'Brief Chronology Summary',
        evidence: 'Evidence Already Held',
        btn: 'Generate Initial Triage'
      },
      somasi: {
        title: '2. Demand Letter Framework Generator',
        desc: 'Draft an initial demand letter before practitioner finalization',
        sender: 'Sender / Client Name',
        recipient: 'Recipient of Demand Letter',
        obligation: 'Core Obligation / Breach',
        deadline: 'Compliance Deadline',
        btn: 'Create Demand Draft'
      },
      checklist: {
        title: '3. Business Legality Checklist',
        desc: 'Track the 4 stages of formation & licensing readiness',
        entity: 'Select Business Entity Type',
        reset: 'Reset Checklist'
      },
      estimate: {
        title: '4. Service & Timeline Estimate',
        desc: 'Estimated time and document preparation',
        service: 'Type of Legal Service',
        priority: 'Priority Level',
        btn: 'Calculate Estimate'
      }
    },
    ebook: {
      badge: 'Digital Works',
      title: 'Exclusive E-Book<br>Mastering Posita & Petitum Drafting',
      desc: 'A systematic guide to drafting sharp, coherent posita and petitum that are easy for judges to understand, complete with the logical structure of a civil claim.',
      feature1: 'Civil claim logic structure',
      feature2: 'Easy for judges to understand',
      feature3: 'Available to learn from anytime',
      cta: {
        summary: 'View Table of Contents',
        get: 'Get it on Lynk.id'
      },
      toc: {
        title: 'Table of Contents — Mastering Posita & Petitum',
        subtitle: 'This is only the chapter list. The full content of each chapter is available in the e-book.',
        chapters: [
          'Chapter 1 — The Role of Posita & Petitum in a Civil Claim',
          'Chapter 2 — Formal & Material Requirements of a Valid Claim',
          'Chapter 3 — Drafting the Posita: Chronology, Facts, and Legal Grounds',
          'Chapter 4 — Drafting the Petitum: Primary, Subsidiary, and Measurable Relief',
          'Chapter 5 — Aligning Posita & Petitum So They Do Not Contradict Each Other',
          'Chapter 6 — Common Mistakes: Vague Relief, Obscure Claims, and Unsupported Petitum',
          'Chapter 7 — Final Checklist Before Filing a Claim'
        ],
        note: 'Want to study every chapter in full? Get the e-book on Lynk.id.'
      }
    },
    testimonials: {
      badge: 'Client Testimonials',
      title: 'Our Clients Trust<br>Our Service',
      desc: 'Here are stories from clients we have helped resolve their legal matters.',
      cta: 'Want to share your experience?',
      ctaBtn: 'Send a Testimonial',
      t1: '"Helped us resolve a debt dispute without going to court. The demand letter process was very professional and fast."',
      t1Name: 'Andi Haryanto',
      t1Role: 'Director, PT Sejahtera Abadi, Manado',
      t2: '"Drafting a cooperation contract with a foreign partner went smoothly. Every clause was carefully reviewed."',
      t2Name: 'Siti Rahayu',
      t2Role: 'Owner, CV Maju Jaya, Bitung',
      t3: '"Company formation and NIB processing via OSS were very organized. Our business is now legal and ready to grow."',
      t3Name: 'Budi Mertua',
      t3Role: 'Tech Startup Founder, Manado'
    },
    faq: {
      badge: 'Frequently Asked Questions',
      title: 'Commonly Asked<br>Questions from Clients',
      desc: 'If your question is not listed below, do not hesitate to contact us directly.',
      q1: 'Can consultations be held online?',
      a1: 'Yes, we offer both in-person consultations in Manado and online video calls across Indonesia. Choose the format that suits you when booking.',
      q2: 'How much does a legal consultation cost?',
      a2: 'Consultation fees vary by service type and case complexity. We offer regular and express packages. Please book a consultation to receive a clear cost estimate.',
      q3: 'Can the AI Assistant replace a consultation with a legal practitioner?',
      a3: 'No. The AI Assistant provides general information and initial guidance only. For formal legal advice and case handling, you still need a direct consultation with a licensed legal practitioner.',
      q4: 'How long does drafting a business contract take?',
      a4: 'It depends on contract complexity. As an estimate, a standard contract takes 3-7 business days, while complex ones can take up to 2 weeks.',
      q5: 'Do you help with company formation outside Manado?',
      a5: 'Yes. Although we are based in Manado, we can assist with company formation and OSS licensing for clients across Indonesia, online.',
      q6: 'What should I bring to the first consultation?',
      a6: 'Bring all case-related documents (contracts, transfer proof, chats, the other party\'s identity, etc.) plus a brief chronology summary for a more productive consultation.'
    },
    blog: {
      badge: 'Articles & Education',
      title: 'Latest Legal Updates<br>From a Practitioner',
      desc: 'Read legal education articles we prepare from field experience and the latest regulations.',
      cat: {
        criminal: 'Criminal Law',
        nonlitigation: 'Non-Litigation',
        legality: 'Legality',
        contracts: 'Contracts',
        legality2: 'Legality',
        nonlitigation2: 'Non-Litigation'
      },
      art1: {
        title: 'What Changed When the New Criminal Code Took Effect in 2026?',
        excerpt: 'A comprehensive review of the key changes in the new Criminal Code effective this year and their impact on businesses.'
      },
      art2: {
        title: 'Guide to Making a Valid and Effective Demand Letter',
        excerpt: 'Mandatory elements of a demand letter and the steps to take before further legal action.'
      },
      art3: {
        title: 'PT vs CV Formation: Which Is Right for Your Business?',
        excerpt: 'A comparison of Limited Liability Companies and Limited Partnerships in terms of capital, liability, and taxation.'
      },
      art4: {
        title: 'Safe Business Contracts: Their Essential Clauses',
        excerpt: 'A contract structure that protects both parties — from the contracting parties and payment to breach and dispute resolution.'
      },
      art5: {
        title: 'The Complete NIB & OSS Guide for Business Owners',
        excerpt: 'What the NIB is, how the OSS flow works, choosing the right KBLI, and the additional licenses still needed after the NIB is issued.'
      },
      art6: {
        title: 'Analyzing Breach of Contract Cases with the IRAC Method',
        excerpt: 'Issue, Rule, Application, Conclusion — the structured thinking framework practitioners use to map disputes.'
      },
      readMore: 'Read More',
      allArticles: 'View All Articles'
    },
    pricing: {
      badge: 'Service Packages',
      popular: 'Popular',
      title: 'Choose the Package That Fits<br>Your Legal Needs',
      desc: 'We offer flexible packages for your business legal consultation and handling needs.',
      session: '/session',
      document: '/document',
      package: '/package',
      note: 'Prices above are estimates and may vary depending on case complexity. Contact us for an accurate quote.',
      '1': {
        title: 'Legal Consultation',
        desc: 'A one-time consultation by video call or in person for initial case orientation.'
      },
      '2': {
        title: 'Contract Drafting',
        desc: 'Business contract drafting or review with risk mitigation and balanced clauses.'
      },
      '3': {
        title: 'Company Formation',
        desc: 'Formation of a PT, CV, or Firma including NIB processing via OSS and articles of association.'
      }
    },
    booking: {
      title: 'Book an Exclusive Consultation',
      desc: 'Choose a date and consultation format that suits you. We will reply with confirmation via WhatsApp.',
      label: {
        name: 'Full Name / Company',
        whatsapp: 'WhatsApp Number',
        format: 'Consultation Format',
        topic: 'Topic / Legal Service',
        date: 'Preferred Date',
        summary: 'Summary of Legal Needs'
      },
      format: {
        video: 'Exclusive Video Call',
        inperson: 'In Person (Manado)',
        document: 'Written Document Review'
      },
      topicOptions: {
        kontrak: 'Corporate & Contracts',
        nonlitigasi: 'Non-Litigation, Demand Letters & Disputes',
        legalitas: 'Smart Business Legality',
        ebook: 'Digital Works / E-Book',
        lainnya: 'Other'
      },
      agree: 'I agree that the information above will be used for legal consultation purposes and does not replace formal legal advice.',
      submit: 'Create Consultation Summary',
      resultBadge: 'Summary Ready to Send',
      waBtn: 'Send via WhatsApp'
    },
    contact: {
      badge: 'Contact Us',
      title: 'Start the Conversation That Decides<br>Your Legal Steps',
      desc: 'Open for private consultations, corporate contract reviews, demand letter assistance, and business legality structuring in Manado or online across Indonesia.',
      whatsapp: 'WhatsApp',
      whatsappNumber: '0852-5698-9900',
      whatsappCta: 'Direct Consultation via WhatsApp',
      instagram: 'Instagram',
      instagramHandle: '@jerrymkwreal',
      instagramCta: 'Legal updates & education',
      tiktok: 'TikTok',
      tiktokHandle: '@bahasilmuhukum',
      tiktokCta: 'Practical legal knowledge discussions',
      threads: 'Threads',
      threadsHandle: '@jerrymkwreal',
      threadsCta: 'Practical legal discussions on Threads',
      email: 'Email',
      emailAddress: 'jerrymokoagow@gmail.com',
      emailCta: 'Send Email',
      address: 'Office Address',
      addressText: 'Jl. Santiago Buha No. 2, Lingkungan 2, Buha Subdistrict, Mapanget District, Manado City, North Sulawesi',
      addressCta: 'Open in Google Maps — offline & online services',
      portraitName: 'Jerianto Mokoagow, S.AB., S.H.',
      portraitRole: 'Legal Consultant &amp; Non-Litigation Practitioner'
    },
    footer: {
      desc: 'Legal Consultant & Non-Litigation Practitioner. Providing legal certainty for businesses that go further.',
      services: 'Services',
      serviceLinks: {
        corporate: 'Corporate & Contracts',
        nonlitigation: 'Non-Litigation & Demand Letters',
        legality: 'Business Legality',
        ebook: 'E-Books & Digital Works',
        ai: 'AI Legal Assistant'
      },
      company: 'Company',
      companyLinks: {
        about: 'About Us',
        testimonials: 'Testimonials',
        blog: 'Blog & Articles',
        pricing: 'Service Packages',
        contact: 'Contact'
      },
      directContact: 'Direct Contact',
      phone: 'Phone/WA: 0852-5698-9900',
      email: 'jerrymokoagow@gmail.com',
      address: 'Jl. Santiago Buha No. 2, Lingkungan 2, Buha Subdistrict, Mapanget District, Manado City',
      hours: 'Monday - Friday, 08:00 - 17:00 WITA (Central Indonesia Time)',
      disclaimer: 'Information on this site is general in nature and does not replace a direct legal consultation.',
      copyright: '© 2026 Jerianto Mokoagow, S.AB., S.H. All rights reserved. The information herein is confidential and intended solely for its recipient.',
      waFloat: 'Chat on WhatsApp'
    },
    attrs: {
      'Buka menu mobile': 'Open mobile menu',
      'Tutup menu': 'Close menu',
      'Buka obrolan AI': 'Open AI chat',
      'Tutup obrolan': 'Close chat',
      'Ganti mode gelap/terang': 'Toggle dark/light mode',
      'Tutup': 'Close',
      'Tutup artikel': 'Close article',
      'Gulir ke bawah ke bagian Tentang': 'Scroll down to the About section',
      'Galeri foto Jerianto Mokoagow': 'Photo gallery of Jerianto Mokoagow',
      'Ceritakan singkat kasus atau kebutuhan hukum Anda...': 'Briefly describe your case or legal needs...',
      'Ceritakan singkat kronologi kasus Anda...': 'Briefly describe your case chronology...',
      'Contoh: 08123456789': 'Example: 08123456789',
      'Contoh: Budi Santoso': 'Example: John Doe',
      'Contoh: CV Maju Jaya': 'Example: CV Maju Jaya',
      'Contoh: PT Sejahtera Abadi': 'Example: PT Sejahtera Abadi',
      'Ketik pertanyaan hukum Anda...': 'Type your legal question...',
      'Sebutkan kewajiban yang tidak dipenuhi...': 'State the unfulfilled obligation...'
    }
  }
};