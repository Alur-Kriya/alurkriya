export const solutions = [
  {
    id: 1,
    slug: 'software-ziswaf-erp',
    name: 'Software ZISWAF ERP',
    tagline: 'Satu Sistem untuk Kasir Donasi, Akuntansi PSAK 109, dan Penyaluran 8 Asnaf',
    category: 'Enterprise Resource Planning (ERP)',
    badge: 'ERP Khusus Lembaga ZISWAF',
    navDesc:
      'ERP terpadu untuk fundraising, akuntansi PSAK 109, penyaluran 8 Asnaf, approval PPD, dan SDM amil.',
    title: 'Software ZISWAF ERP untuk Lembaga Zakat',
    description:
      'Kelola donasi masuk, rekonsiliasi bank, persetujuan dana (PPD), akuntansi PSAK 109, hingga penyaluran 8 Asnaf dalam satu sistem siap audit.',
    ogimage: '/images/og-solusi-ziswaf-erp.png',
    images: {
      hero: '/images/solusi/hero.jpg',
      penyaluran: '/images/solusi/penyaluran.jpg',
      finance: '/images/solusi/finance.jpg',
      sdm: '/images/solusi/sdm.jpg',
    },
    hero: {
      eyebrow: 'ERP Khusus Lembaga ZISWAF',
      headline: 'Berhenti Rekap Zakat & Infaq Manual di Excel.',
      subheadline:
        'Dari kasir donasi, cocokkan mutasi bank, persetujuan PPD di HP, sampai jurnal PSAK 109. Semua jalan otomatis dalam satu sistem.',
      primaryCta: 'Minta Demo via WhatsApp',
      secondaryCta: 'Cek Masalah Lembaga Anda',
      secondaryCtaHref: '#cek-masalah',
    },
    waMessage:
      'Halo Kriya, saya ingin minta demo Software ZISWAF ERP untuk lembaga zakat kami. Mohon info jadwalnya.',
    schemaType: 'SoftwareApplication',
    compliance: true,
    demoButtonLabel: 'Minta Demo ERP ZISWAF',
    modulesLabel: '11 Modul Inti ERP:',
    trustBannerHeading: 'Dirancang untuk Berbagai Skala Pengelola ZISWAF',
    painPointsTitle: 'Mana Masalah yang Paling Sering Kejadian di Lembaga Anda?',
    painPointsSubtitle: 'Klik salah satu kendala di kiri untuk melihat langsung solusi sistemnya.',
    deepDivesHeading: 'Solusi Langsung per Kendala',
    deepDivesSubheading: 'Pilih masalah operasional untuk melihat cara kerja di sistem.',
    rolesHeading: 'Sesuaikan Tampilan dengan Peran Tim Anda',
    rolesSubheading: 'Pilih peran di bawah untuk melihat ringkasan manfaat dan simulasi layarnya.',
    modulesBadge: '11 Modul Siap Pakai',
    modulesTitle: 'Isi Lengkap 11 Modul Software ZISWAF ERP',
    modulesSubtitle:
      'Pilih kategori atau modul untuk melihat fitur inti. Bisa dipakai bertahap sesuai kesiapan lembaga.',
    impactHeading: 'Dampak Langsung ke Kerja Tim',
    impactSubheading:
      'Perubahan alur kerja setelah berpindah dari spreadsheet terpisah ke satu ERP.',
    faqHeading: 'Pertanyaan yang Sering Ditanyakan',
    faqSubheading: 'Klik pertanyaan untuk melihat jawaban singkatnya.',
    ctaTitle: 'Lihat Langsung Cara Kerjanya dalam 20 Menit',
    ctaDesc:
      'Kami demokan langsung alur donasi sampai laporan PSAK 109 via Zoom/Meet, lalu bahas kecocokan dengan SOP lembaga Anda.',
    ctaButtonLabel: 'Jadwalkan Demo via WhatsApp',
    ctaNote: 'Tim Kriya merespons permintaan jadwal demo maksimal 1x24 jam kerja.',

    // Clients & Social Proof
    clientInstitutions: [
      { name: 'LAZNAS', type: 'Lembaga Amil Zakat Nasional' },
      { name: 'LAZ Daerah', type: 'Skala Provinsi & Kabupaten' },
      { name: 'UPZ', type: 'Korporasi, Instansi & Kampus' },
      { name: 'Yayasan Filantropi', type: 'Pengelola Infaq & Sedekah' },
      { name: 'Nazhir Wakaf', type: 'Pengelola Wakaf Produktif' },
    ],

    // Stats Bar (Factual system specs)
    stats: [
      { value: '11 Modul', label: 'Terhubung dalam 1 database' },
      { value: 'PSAK 109', label: 'Jurnal dana Zakat, Infaq, Wakaf, Amil' },
      { value: '8 Asnaf', label: 'Sesuai kaidah & rasio ACR BAZNAS' },
      { value: '5 Langkah', label: 'Pendampingan migrasi dari Excel' },
    ],

    // Interactive Symptom Checker (concise, scannable)
    painPoints: [
      {
        id: 'rekonsiliasi-lambat',
        number: '01',
        title: 'Rekonsiliasi bank makan waktu berhari-hari',
        desc: 'Tim keuangan pusing mencocokkan ratusan baris mutasi rekening koran dengan bukti transfer manual tiap akhir bulan.',
        solutionTitle: 'Modul Ayat Silang & Kasir ZIS Otomatis',
        impact:
          'Mutasi bank, QRIS, dan kasir dicocokkan sistem dalam hitungan menit, Bukti Setor Zakat langsung terbit.',
        waMsg:
          'Halo Kriya, kami sering terkendala rekonsiliasi bank manual. Saya ingin lihat demo modul Ayat Silang di Software ZISWAF ERP.',
      },
      {
        id: 'approval-lambat',
        number: '02',
        title: 'Pengajuan dana (PPD) tenggelam di WhatsApp & kertas',
        desc: 'Proposal bantuan mustahik harus tunggu tanda tangan fisik atau ketumpuk di grup chat, tidak jelas sudah disetujui siapa.',
        solutionTitle: 'Approval Center Berjenjang di HP & Laptop',
        impact:
          'Manajer hingga Direktur tinggal klik Setujui/Revisi dari HP. Kasir hanya bisa mencairkan dana jika approval lengkap.',
        waMsg:
          'Halo Kriya, kami butuh alur approval PPD yang rapi tanpa kertas. Mohon demo Approval Center Software ZISWAF ERP.',
      },
      {
        id: 'laporan-psak109',
        number: '03',
        title: 'Bikin laporan PSAK 109 di Excel rawan salah rumus',
        desc: 'Pemisahan dana Zakat, Infaq, Wakaf, dan Amil sangat ketat. Salah link satu rumus Excel bisa mengganggu hasil audit.',
        solutionTitle: 'Jurnal & Buku Kas Otomatis PSAK 109',
        impact:
          'Setiap donasi masuk atau dana cair langsung membentuk jurnal syariah otomatis tanpa input ulang oleh akuntan.',
        waMsg:
          'Halo Kriya, kami ingin lihat bagaimana Software ZISWAF ERP menghasilkan laporan keuangan PSAK 109 otomatis.',
      },
      {
        id: 'penyaluran-lpj',
        number: '04',
        title: 'LPJ lapangan menumpuk & penerima bantuan ganda',
        desc: 'Dana sudah cair ke tim lapangan, tapi foto serah terima dan kuitansi riil baru dikumpulkan berbulan-bulan kemudian.',
        solutionTitle: 'Penyaluran 8 Asnaf, Cek NIK & Kunci LPJ',
        impact:
          'NIK ganda otomatis ditolak saat input. Amil wajib unggah foto & kuitansi di HP sebelum bisa ajukan PPD baru.',
        waMsg:
          'Halo Kriya, kami ingin lihat fitur monitoring penyaluran 8 Asnaf dan validasi LPJ lapangan di Software ZISWAF ERP.',
      },
      {
        id: 'rkat-boncos',
        number: '05',
        title: 'Anggaran program (RKAT) jebol tanpa peringatan',
        desc: 'Pengeluaran divisi baru ketahuan melebihi pagu saat rekap akhir bulan setelah uang telanjur dibelanjakan.',
        solutionTitle: 'Budget Control Real-Time pada RKAT 1-2-3',
        impact:
          'Sistem langsung menahan pengajuan dana jika sisa pagu RKAT divisi habis, menjaga porsi hak amil tetap aman.',
        waMsg: 'Halo Kriya, kami ingin tahu cara kerja Budget Control RKAT di Software ZISWAF ERP.',
      },
      {
        id: 'puncak-musim',
        number: '06',
        title: 'Kewalahan saat lonjakan Ramadhan & musim Qurban',
        desc: 'Ribuan muzaki dan mudhohi menumpuk di kasir, kuitansi telat kirim, dan distribusi daging qurban antar titik berantakan.',
        solutionTitle: 'Kasir Cepat, WA Campaign & Modul Qurban',
        impact:
          'Kuitansi tercetak seketika, notifikasi WA terkirim otomatis, dan kuota mudhohi hingga distribusi daging terpantau per lokasi.',
        waMsg:
          'Halo Kriya, kami butuh sistem yang siap menghadapi lonjakan Ramadhan dan Qurban. Mohon info demo Software ZISWAF ERP.',
      },
    ],

    // Root Cause (kept minimal for fallback compatibility)
    rootCause: {
      headline: 'Masalahnya Bukan Tim Anda, Melainkan Data yang Terpecah di 4 Tempat',
      subheadline:
        'Saat donasi, approval, kasir, dan pembukuan memakai alat terpisah, tim amil habis waktu hanya untuk salin-tempel data.',
      silo: [
        {
          title: 'Excel & Buku Kasir',
          problem: 'Rawan selisih saldo dan file tersebar di laptop masing-masing admin.',
        },
        {
          title: 'Chat WhatsApp Pribadi',
          problem: 'Bukti transfer dan persetujuan dana tidak punya jejak audit resmi.',
        },
        {
          title: 'Aplikasi Donasi Web Terpisah',
          problem: 'Hanya catat angka masuk, tidak nyambung ke jurnal PSAK 109.',
        },
        {
          title: 'Formulir & LPJ Kertas',
          problem: 'Lambat diperiksa pimpinan dan menyulitkan audit tahunan.',
        },
      ],
      erpSolution: [
        {
          title: 'Satu Database Terpusat',
          desc: 'Donasi, kasir, approval, dan akuntansi langsung membaca data yang sama.',
        },
        {
          title: 'Jurnal PSAK 109 Otomatis',
          desc: 'Input di loket kasir langsung tercatat di buku besar tanpa ketik ulang.',
        },
        {
          title: 'Jejak Audit Lengkap',
          desc: 'Siapa yang mengajukan, menyetujui, dan mencairkan terekam permanen.',
        },
        {
          title: 'Kepatuhan Terkunci Sistem',
          desc: 'Pagu RKAT, porsi hak amil, dan cek NIK ganda dikawal otomatis.',
        },
      ],
    },

    // Comparison Table (Ultra-concise cells for fast scanning)
    comparison: {
      headline: 'Bedanya Pakai Excel, Aplikasi Donasi Biasa, dan Software ZISWAF ERP',
      subheadline: 'Ringkasan 7 hal krusial yang langsung terasa di operasional harian lembaga.',
      columns: ['Aktivitas Harian', 'Excel / Manual', 'App Donasi Biasa', 'Software ZISWAF ERP'],
      rows: [
        {
          feature: 'Database Muzaki & Kasir',
          manual: 'File tersebar di banyak PC',
          ordinary: 'Hanya donasi online web',
          erp: '1 database: kasir, web, & WA',
        },
        {
          feature: 'Rekonsiliasi Mutasi Bank',
          manual: 'Cocokkan manual berhari-hari',
          ordinary: 'Terbatas gateway tertentu',
          erp: 'Ayat Silang otomatis bank & QRIS',
        },
        {
          feature: 'Akuntansi PSAK 109',
          manual: 'Buat jurnal manual, rawan salah',
          ordinary: 'Tidak ada modul akuntansi',
          erp: 'Jurnal Zakat, Infaq, Wakaf otomatis',
        },
        {
          feature: 'Kontrol Anggaran RKAT',
          manual: 'Ketahuan setelah uang habis',
          ordinary: 'Tidak ada batas anggaran',
          erp: 'Otomatis kunci jika over-budget',
        },
        {
          feature: 'Persetujuan Dana (PPD)',
          manual: 'Nota kertas atau chat WA',
          ordinary: 'Tidak ada alur berjenjang',
          erp: 'Approval berjenjang dari HP',
        },
        {
          feature: 'Penyaluran 8 Asnaf & LPJ',
          manual: 'Kuitansi fisik menumpuk',
          ordinary: 'Form penerima sederhana',
          erp: 'Cek NIK ganda, ACR, & LPJ foto',
        },
        {
          feature: 'SDM & Mutabaah Amil',
          manual: 'Absen manual rawan titip',
          ordinary: 'Tidak tersedia',
          erp: 'Absen wajah + GPS & Mutabaah',
        },
      ],
    },

    // Deep dives (kept concise for compatibility)
    deepDives: [],

    // Complete 11 Modules (Concise, 1-line micro-copy per feature)
    modules: [
      {
        id: 'module-1',
        number: '01',
        group: 'Pimpinan & Kepatuhan',
        title: 'Executive Dashboard & Analytics',
        icon: 'dashboard',
        summary: 'Pantau kas, penghimpunan, dan penyaluran real-time dari satu layar pimpinan.',
        features: [
          {
            name: 'Action Center Harian',
            desc: 'Antrean persetujuan PPD, SPPD, cuti, dan pencairan kasir dalam satu beranda.',
          },
          {
            name: 'Dashboard Fundraising',
            desc: 'Tren donasi per kanal bayar, pertumbuhan muzaki, dan capaian target.',
          },
          {
            name: 'Dashboard 8 Asnaf & 5 Pilar',
            desc: 'Grafik porsi penyaluran Asnaf serta 5 pilar program secara langsung.',
          },
          {
            name: 'Metrik ACR BAZNAS',
            desc: 'Hitung otomatis Allocation to Collection Ratio sesuai standar regulasi.',
          },
          {
            name: 'Peta Sebaran & Pipeline PPD',
            desc: 'Pantau sebaran mustahik dan posisi setiap pengajuan dana lapangan.',
          },
          {
            name: 'Evaluasi Serapan RKAT',
            desc: 'Monitoring pemakaian anggaran per divisi dibandingkan pagu tahunan.',
          },
        ],
      },
      {
        id: 'module-2',
        number: '02',
        group: 'Penghimpunan & Donatur',
        title: 'Penghimpunan (Fundraising) & Donatur',
        icon: 'fundraising',
        summary:
          'Rawat data muzaki, gerai kasir, dan tim telemarketing tanpa spreadsheet terpisah.',
        features: [
          {
            name: 'Database Muzaki 360°',
            desc: 'Profil donatur perorangan/korporasi, riwayat donasi penuh, dan impor Excel.',
          },
          {
            name: 'Kasir ZIS Offline',
            desc: 'Input setoran di gerai/cabang dan cetak Bukti Setor Zakat seketika.',
          },
          {
            name: 'Cash Opname Lapangan',
            desc: 'Cocokkan fisik uang tunai harian dengan catatan transaksi kasir.',
          },
          {
            name: 'Schedule Donasi Rutin',
            desc: 'Catat komitmen donasi bulanan lengkap dengan pengingat jatuh tempo.',
          },
          {
            name: 'Telemarketing & Leads Amil',
            desc: 'Bagi daftar prospek ke tim fundraising dan pantau hasil follow-up.',
          },
          {
            name: 'Referral & Upload Massal',
            desc: 'Lacak donasi lewat kode relawan serta impor setoran kolektif via Excel.',
          },
        ],
      },
      {
        id: 'module-3',
        number: '03',
        group: 'Keuangan & PSAK 109',
        title: 'Kasir, Keuangan & Verifikasi ZIS',
        icon: 'cashier',
        summary: 'Cocokkan mutasi rekening bank dan jalankan pencairan kas dengan otorisasi sah.',
        features: [
          {
            name: 'Verifikasi Multi-Kanal',
            desc: 'Validasi donasi dari transfer bank, QRIS, tunai, dan payment gateway.',
          },
          {
            name: 'Modul Ayat Silang Bank',
            desc: 'Cocokkan mutasi rekening koran dengan data setoran internal otomatis.',
          },
          {
            name: 'Pencairan Kas (Disbursement)',
            desc: 'Kasir hanya mencairkan dana yang sudah lolos persetujuan pimpinan.',
          },
        ],
      },
      {
        id: 'module-4',
        number: '04',
        group: 'Penyaluran & Operasional',
        title: 'Penyaluran Dana & Monitoring LPJ',
        icon: 'distribution',
        summary: 'Atur pengajuan PPD hingga verifikasi foto dan kuitansi LPJ dari lapangan.',
        features: [
          {
            name: 'Master 5 Pilar Program',
            desc: 'Kelompokkan program Pendidikan, Kesehatan, Ekonomi, Kemanusiaan, dan Dakwah.',
          },
          {
            name: 'Pengajuan PPD & Pipeline',
            desc: 'Pantau status dana: Diajukan, Ditinjau, Disetujui, Cair, hingga Selesai LPJ.',
          },
          {
            name: 'Database Mustahik (Cek NIK)',
            desc: 'Master penerima individu dan lembaga binaan dengan deteksi penerima ganda.',
          },
          {
            name: 'Verifikasi LPJ Digital',
            desc: 'Wajib unggah foto serah terima dan kuitansi riil sebelum pengajuan baru.',
          },
        ],
      },
      {
        id: 'module-5',
        number: '05',
        group: 'Pimpinan & Kepatuhan',
        title: 'Pusat Penyetujuan (Approval Center)',
        icon: 'approval',
        summary:
          'Persetujuan berjenjang dari HP atau laptop, menggantikan nota kertas dan chat WA.',
        features: [
          {
            name: 'Matriks Kewenangan Bertingkat',
            desc: 'Atur jalur persetujuan Manajer, Kadiv, hingga Direktur sesuai batas nominal.',
          },
          {
            name: 'Approval PPD, SPPD, Cuti & Lembur',
            desc: 'Semua pengajuan program dan kepegawaian diproses dari satu antrean.',
          },
        ],
      },
      {
        id: 'module-6',
        number: '06',
        group: 'Keuangan & PSAK 109',
        title: 'Akuntansi PSAK 109 & Budget Control',
        icon: 'accounting',
        summary: 'Jurnal syariah terbentuk otomatis dari transaksi dengan pengaman pagu RKAT.',
        features: [
          {
            name: 'Jurnal Otomatis PSAK 109',
            desc: 'Pisahkan buku dana Zakat, Infaq/Sedekah, Wakaf, dan Amil tanpa ketik ulang.',
          },
          {
            name: 'Budget Control Real-Time',
            desc: 'Tahan otomatis pengajuan dana yang melewati sisa anggaran RKAT divisi.',
          },
          {
            name: 'Lembar Kerja RKAT 1, 2, 3',
            desc: 'Susun rencana kerja dan penyesuaian anggaran tahunan per unit kerja.',
          },
          {
            name: 'Reimbursement & Aset Tetap',
            desc: 'Klaim biaya lapangan berkuitansi plus pencatatan penyusutan aset kantor.',
          },
        ],
      },
      {
        id: 'module-7',
        number: '07',
        group: 'Penyaluran & Operasional',
        title: 'SDM, Amil & Tata Kelola Kepegawaian',
        icon: 'hr',
        summary: 'Kelola disiplin kerja, KPI, hingga pembinaan ibadah harian para amil.',
        features: [
          {
            name: 'Data Amil & Hak Akses (RBAC)',
            desc: 'Atur struktur jabatan, penempatan cabang, dan batas akses menu per peran.',
          },
          {
            name: 'Presensi Wajah & Radius GPS',
            desc: 'Cegah titip absen dengan verifikasi kamera wajah dan lokasi kantor/lapangan.',
          },
          {
            name: 'Laporan Kerja Harian & KPI',
            desc: 'Catat aktivitas harian amil dan hitung skor pencapaian kerja berkala.',
          },
          {
            name: 'Mutabaah Yaumiyah & SPPD',
            desc: 'Pantau amalan ibadah harian amil serta surat tugas perjalanan dinas.',
          },
        ],
      },
      {
        id: 'module-8',
        number: '08',
        group: 'Penyaluran & Operasional',
        title: 'Modul Qurban Modern',
        icon: 'qurban',
        summary: 'Tangani lonjakan mudhohi, jadwal sembelih, dan distribusi daging tiap Idul Adha.',
        features: [
          {
            name: 'Registrasi Mudhohi & Patungan',
            desc: 'Catat pesanan kambing, domba, sapi utuh, maupun kolektif 1/7 sapi.',
          },
          {
            name: 'Jadwal RPH & Juru Sembelih',
            desc: 'Atur lokasi pemotongan, kuota per hari, dan penugasan tim penyembelihan.',
          },
          {
            name: 'Distribusi Daging ke Mustahik',
            desc: 'Lacak kuota paket daging agar tepat sasaran ke kantong mustahik daerah.',
          },
        ],
      },
      {
        id: 'module-9',
        number: '09',
        group: 'Penghimpunan & Donatur',
        title: 'WhatsApp Campaign Manager',
        icon: 'whatsapp',
        summary:
          'Kirim bukti setor, pengingat donasi rutin, dan kabar program langsung ke WA muzaki.',
        features: [
          {
            name: 'Notifikasi & Pengingat Otomatis',
            desc: 'Kirim konfirmasi donasi dan pengingat komitmen bulanan secara terjadwal.',
          },
          {
            name: 'Segmentasi & Status Pengiriman',
            desc: 'Kelompokkan kontak berdasarkan minat program dan pantau status terkirim.',
          },
        ],
      },
      {
        id: 'module-10',
        number: '10',
        group: 'Penghimpunan & Donatur',
        title: 'Website CMS & Portal Donasi',
        icon: 'cms',
        summary: 'Galang dana online dan tampilkan profil legalitas lembaga secara transparan.',
        features: [
          {
            name: 'Halaman Campaign & Update',
            desc: 'Terbitkan program donasi online, target dana, serta kabar penyaluran.',
          },
          {
            name: 'Integrasi Payment Gateway',
            desc: 'Donasi online dari publik langsung masuk ke sistem verifikasi kasir.',
          },
          {
            name: 'Artikel, Nisab & Profil SK',
            desc: 'Kelola edukasi zakat, kurs nisab emas, dan dokumen legalitas yayasan.',
          },
        ],
      },
      {
        id: 'module-11',
        number: '11',
        group: 'Pimpinan & Kepatuhan',
        title: 'Integritas & Kepatuhan Tata Kelola',
        icon: 'compliance',
        summary:
          'Jaga kepercayaan publik dengan log aktivitas permanen dan kanal lapor gratifikasi.',
        features: [
          {
            name: 'Kanal Laporan Gratifikasi',
            desc: 'Sarana pelaporan penerimaan hadiah pihak ketiga untuk mencegah benturan kepentingan.',
          },
          {
            name: 'Audit Trail Tidak Bisa Dihapus',
            desc: 'Rekam permanen setiap perubahan transaksi dan persetujuan untuk auditor.',
          },
        ],
      },
    ],

    // Benefits by Stakeholder Role (ultra-concise)
    roles: [
      {
        id: 'direktur',
        role: 'Pimpinan & Direktur',
        summary:
          'Pantau saldo kas, rasio ACR, dan setujui pencairan dana langsung dari HP tanpa tunggu laporan akhir bulan.',
        benefits: [
          'Cek posisi kas & serapan RKAT per divisi kapan saja',
          'Setujui atau revisi pengajuan PPD langsung dari smartphone',
          'Laporan kepatuhan 8 Asnaf & audit trail siap periksa KAP',
        ],
      },
      {
        id: 'keuangan',
        role: 'Keuangan & Akuntan',
        summary:
          'Tutup buku PSAK 109 lebih cepat tanpa lembur mencocokkan mutasi bank dan spreadsheet berulang kali.',
        benefits: [
          'Cocokkan mutasi rekening bank otomatis lewat modul Ayat Silang',
          'Jurnal dana Zakat, Infaq, Wakaf, dan Amil terisi otomatis',
          'Kunci pagu RKAT otomatis menolak pengajuan over-budget',
        ],
      },
      {
        id: 'fundraising',
        role: 'Fundraising & CRM',
        summary:
          'Rawat hubungan dengan muzaki agar rutin berdonasi melalui jadwal pengingat dan kabar penyaluran.',
        benefits: [
          'Riwayat donasi tiap muzaki terkumpul di satu layar CRM',
          'Pengingat komitmen donasi rutin otomatis via WhatsApp',
          'Pantau target panggilan & follow-up telemarketing harian',
        ],
      },
      {
        id: 'program',
        role: 'Program & Lapangan',
        summary:
          'Ajukan PPD tanpa kertas hilang, hindari bantuan ganda, dan bereskan LPJ langsung dari lokasi.',
        benefits: [
          'Form PPD standar dengan posisi antrean persetujuan yang jelas',
          'Deteksi penerima bantuan ganda lewat validasi NIK mustahik',
          'Unggah foto dokumentasi & kuitansi LPJ langsung dari HP',
        ],
      },
      {
        id: 'sdm',
        role: 'SDM & Amil',
        summary:
          'Bangun tim amil yang disiplin dan amanah dengan absensi akurat serta pembinaan ibadah harian.',
        benefits: [
          'Absensi deteksi wajah + GPS dari kantor maupun lapangan',
          'Laporan Kerja Harian (LKH) & skor KPI tercatat rapi',
          'Pantau Mutabaah Yaumiyah dan kanal pelaporan gratifikasi',
        ],
      },
    ],

    // Testimonials (Set to empty to avoid unverified/fictional reviews)
    testimonials: [],

    // Implementation Methodology (Short, scannable)
    customizationHeadline: 'Cara Mulai Pakai Tanpa Mengganggu Operasional',
    customizationSubheadline:
      'Tim Kriya bantu migrasi data Excel lama sampai tim amil terbiasa menggunakan sistem.',
    implementationSteps: [
      {
        step: '01',
        title: 'Bedah Alur & SOP',
        desc: 'Cocokkan batas approval PPD, daftar bank, dan bagan akun (COA) lembaga.',
      },
      {
        step: '02',
        title: 'Setup & Kustomisasi',
        desc: 'Siapkan database khusus, batas pagu RKAT, payment gateway, dan sender WA.',
      },
      {
        step: '03',
        title: 'Migrasi Data Excel',
        desc: 'Bersihkan duplikasi NIK muzaki/mustahik dan masukkan saldo awal PSAK 109.',
      },
      {
        step: '04',
        title: 'Training per Divisi',
        desc: 'Latih kasir, fundraising, program, akuntan, hingga pimpinan pakai sistem.',
      },
      {
        step: '05',
        title: 'Pendampingan Go-Live',
        desc: 'Dampingi transaksi perdana dan tutup buku bulan pertama hingga mandiri.',
      },
    ],

    // FAQ Section (Short questions, 2-sentence answers)
    faqs: [
      {
        q: 'Apakah sudah sesuai PSAK 109 dan pedoman BAZNAS?',
        a: 'Ya. Dana Zakat (8 Asnaf), Infaq/Sedekah, Wakaf, dan Amil dipisah otomatis di buku besar PSAK 109, lengkap dengan hitungan rasio ACR standar BAZNAS.',
      },
      {
        q: 'Data kami masih di Excel, apakah migrasi dibantu?',
        a: 'Dibantu penuh. Tim Kriya membersihkan duplikasi NIK muzaki/mustahik, lalu memindahkan data dan saldo awal pembukuan ke dalam sistem.',
      },
      {
        q: 'Harus langsung pakai semua 11 modul sekaligus?',
        a: 'Tidak harus. Lembaga bisa mulai bertahap dari Kasir, Fundraising, dan Akuntansi dulu, lalu mengaktifkan Approval, SDM, atau Modul Qurban menyusul.',
      },
      {
        q: 'Apakah jenjang approval PPD bisa mengikuti aturan yayasan?',
        a: 'Bisa. Anda bebas mengatur batas nominal otorisasi, misalnya pengajuan di bawah Rp5 juta cukup Manajer, di atas Rp25 juta harus disetujui Direktur.',
      },
      {
        q: 'Bagaimana keamanan data muzaki dan keuangan lembaga?',
        a: 'Setiap peran dibatasi hak aksesnya (RBAC) sehingga staf kasir tidak bisa membuka data gaji atau seluruh daftar muzaki. Semua perubahan juga masuk log audit permanen dan backup berkala.',
      },
      {
        q: 'Bagaimana cara menjadwalkan demo sistem?',
        a: 'Klik tombol WhatsApp di halaman ini untuk pilih jadwal demo online 20 menit via Zoom/Meet atau presentasi langsung bersama tim pimpinan lembaga Anda.',
      },
    ],
  },
  {
    id: 2,
    slug: 'perluasan-jaringan-internet',
    name: 'Jasa Instalasi dan Perluasan Jaringan Wi-Fi',
    tagline: 'Perencanaan dan Instalasi Jaringan Wi-Fi serta LAN Sesuai Kebutuhan Bangunan',
    category: 'Network Infrastructure & Wireless Roaming',
    schemaType: 'Service',
    badge: 'Infrastruktur & Jaringan',
    navDesc:
      'Layanan perencanaan dan instalasi jaringan Wi-Fi serta LAN untuk rumah, kantor, ruko, dan gudang.',
    title: 'Jasa Instalasi Jaringan Wi-Fi & Perluasan Internet',
    description:
      'Layanan instalasi dan perluasan jaringan Wi-Fi serta LAN untuk rumah, kantor, ruko, dan gudang. Konsultasikan kebutuhan jaringan Anda dengan Kriya.',
    ogimage: '/images/og-solusi-jaringan.png',
    images: {
      hero: '/images/solusi/network-hero.jpg',
    },
    hero: {
      eyebrow: 'Infrastruktur Jaringan & Konektivitas Terpadu',
      headline: 'Jasa Instalasi dan Perluasan Jaringan Wi-Fi untuk Rumah dan Kantor',
      subheadline:
        'Atasi area Wi-Fi yang sulit terjangkau, jaringan kantor yang tidak stabil, dan instalasi kabel yang tidak terstruktur. Kriya membantu merencanakan dan memasang jaringan Wi-Fi serta LAN sesuai kebutuhan bangunan Anda.',
      primaryCta: 'Konsultasikan Kebutuhan Jaringan',
      secondaryCta: 'Lihat Proses Instalasi',
      secondaryCtaHref: '#proses-instalasi',
    },
    waMessage:
      'Halo Kriya, saya ingin berkonsultasi mengenai perluasan jaringan Wi-Fi. Jenis bangunan saya [rumah/kantor/gudang], dengan kendala jaringan [jelaskan kendala].',
    demoButtonLabel: 'Konsultasi Jaringan',
    modulesLabel: 'Lingkup 7 Layanan Rekayasa Jaringan:',

    hardwareEcosystem: [
      {
        name: 'Ubiquiti UniFi',
        badge: 'Enterprise Wi-Fi & Switching',
        specialization:
          'Solusi ekosistem terpadu untuk jangkauan sinyal terencana, fast roaming 802.11k/v/r, dan kontrol visual terpusat.',
        recommendedFor: 'Kantor UKM, ruko bertingkat, coworking space, dan hunian bertingkat.',
        devices: [
          'UniFi U6-Pro / U6+ Wi-Fi 6 AP',
          'UniFi Switch PoE+ Gigabit',
          'UniFi Cloud Gateway',
        ],
        features: [
          'Fast BSS transition untuk transisi sinyal antar lantai yang lebih mulus',
          'Desain ceiling mount minimalis yang menyatu dengan estetika plafon',
          'Dashboard UniFi Controller terpusat untuk monitoring perangkat dan klien',
          'Dukungan multi-SSID dan isolasi VLAN tamu berbasis perangkat keras',
        ],
      },
      {
        name: 'MikroTik RouterOS',
        badge: 'Core Gateway & Bandwidth Shaper',
        specialization:
          'Router performa tinggi untuk pembagian bandwidth teratur, proteksi firewall, dan kestabilan routing.',
        recommendedFor:
          'Perkantoran dengan banyak divisi, sistem kasir POS, gudang logistik, dan manajemen multi-WAN.',
        devices: [
          'MikroTik hEX Series (Gigabit)',
          'MikroTik RB5009 / CCR',
          'MikroTik Cloud Router Switch',
        ],
        features: [
          'Dynamic Queue Tree dan PCQ untuk pembagian bandwidth adil antarpengguna',
          'Prioritas jalur kritis (QoS) untuk sistem kasir POS, database kantor, dan VoIP',
          'Multi-WAN failover untuk mengalihkan koneksi ke ISP cadangan saat ISP utama mengalami gangguan',
          'Firewall filtering untuk pengamanan akses jaringan internal',
        ],
      },
      {
        name: 'Ruijie Reyee',
        badge: 'Cloud-Managed Mesh & Smart Gateway',
        specialization:
          'Perangkat jaringan kelas komersial dengan teknologi Self-Organizing Network (SON) dan kemudahan manajemen berbasis cloud.',
        recommendedFor: 'Ruko bisnis, kafe, penginapan, dan hunian residensial bertingkat.',
        devices: [
          'Reyee RG-RAP Wi-Fi 6 AP',
          'Reyee Smart Managed PoE Switch',
          'Reyee Cloud Gateway Router',
        ],
        features: [
          'Self-Organizing Network untuk konfigurasi dan optimasi sinyal terkoordinasi',
          'Pemantauan status jaringan melalui aplikasi mobile Reyee Cloud',
          'Pemisahan jaringan tamu dengan captive portal selamat datang yang rapi',
          'Performa Wi-Fi 6 stabil dengan efisiensi biaya investasi yang terukur',
        ],
      },
      {
        name: 'Aruba Instant On (HPE)',
        badge: 'Business-Grade Security & Reliability',
        specialization:
          'Infrastruktur nirkabel dari Hewlett Packard Enterprise (HPE) yang dirancang untuk keandalan dan keamanan data tingkat bisnis.',
        recommendedFor:
          'Kantor cabang, klinik kesehatan, studio kreatif, dan bisnis dengan beban koneksi tinggi.',
        devices: [
          'Aruba Instant On AP22 / AP25 Wi-Fi 6',
          'Aruba 1930 Series Smart Switch',
          'PoE Injector Gigabit',
        ],
        features: [
          'Standar enkripsi WPA3 dan fitur keamanan terpasang tanpa biaya lisensi tambahan',
          'Optimasi alokasi untuk voice dan video conference guna meminimalkan jitter',
          'Manajemen ganda melalui aplikasi mobile atau web browser lokal',
          'Kualitas perangkat keras standar bisnis dengan durabilitas jangka panjang',
        ],
      },
    ],

    trustBannerHeading: 'Tipe Bangunan yang Telah Kami Layani',
    clientInstitutions: [
      { name: 'Rumah Tinggal Bertingkat', type: 'Residential 2-4 Lantai' },
      { name: 'Perkantoran UKM & Coworking', type: 'Office Network' },
      { name: 'Ruko Bertingkat & Bisnis Ritel', type: 'Commercial Shophouse' },
      { name: 'Gudang Logistik & Workshop', type: 'Industrial Area' },
      { name: 'Gedung Multilantai & Ruang Kompleks', type: 'Multi-Floor Facility' },
    ],

    stats: [
      { value: '1 Gbps', label: 'Standar Backbone Kabel Cat6' },
      { value: 'Wi-Fi 6', label: 'Dukungan Protokol 802.11ax' },
      { value: '< 50 ms', label: 'Handover Roaming Cepat 802.11k/v/r' },
      { value: 'VLAN', label: 'Isolasi Keamanan Jaringan Tamu' },
    ],

    painPointsTitle: 'Masalah Jaringan yang Kami Tangani',
    painPointsSubtitle:
      'Sebagian besar kendala koneksi berasal dari distribusi jaringan internal bangunan yang belum terencana secara teknis.',
    painPoints: [
      {
        id: 'dead-zone-lantai',
        number: '01',
        title: 'Sinyal Drop di Lantai Atas & Ruang Tertutup',
        desc: 'Router bawaan provider internet diletakkan di sudut lantai bawah. Sinyal radio frekuensi teredam oleh dak beton bertulang dan dinding tebal, meninggalkan area sulit sinyal di lantai atas.',
        impact: 'Koneksi terhambat saat bekerja dari kamar atau ruang rapat lantai atas.',
      },
      {
        id: 'repeater-choke',
        number: '02',
        title: 'Wi-Fi Repeater Colokan Menurunkan Throughput & Menambah Latensi',
        desc: 'Repeater nirkabel beroperasi secara half-duplex dengan membagi kapasitas kanal udara, sehingga throughput dapat menurun drastis dan latensi meningkat tergantung kondisi radio dan jarak.',
        impact:
          'Koneksi terasa lambat dan buffering berkepanjangan pada area yang mengandalkan repeater nirkabel.',
      },
      {
        id: 'roaming-putus',
        number: '03',
        title: 'Koneksi Terputus Saat Berpindah Lantai atau Ruangan',
        desc: 'Tanpa protokol fast roaming (802.11k/v/r), gawai cenderung bertahan pada access point yang jauh (sticky client) meskipun sinyal sudah melemah.',
        impact:
          'Panggilan video meeting atau komunikasi online terganggu saat pengguna berpindah posisi.',
      },
      {
        id: 'bandwidth-rebutan',
        number: '04',
        title: 'Bandwidth Rebutan Tanpa Manajemen Lalu Lintas (QoS)',
        desc: 'Ketika salah satu perangkat melakukan aktivitas unduhan berat, aktivitas transaksi kasir dan aplikasi kantor dapat terhambat karena ketiadaan manajemen alokasi bandwidth.',
        impact: 'Operasional bisnis penting terganggu saat utilisasi trafik jaringan meningkat.',
      },
      {
        id: 'kabel-semrawut',
        number: '05',
        title: 'Kabel Melintang Semrawut & Merusak Estetika Dinding',
        desc: 'Instalasi kabel yang dipasang tanpa pipa conduit, ducting, atau patch panel terlihat kumuh di dinding serta rentan risiko fisik.',
        impact:
          'Mengurangi kerapian interior dan berisiko mengalami kerusakan kabel fisik yang sulit dilacak.',
      },
      {
        id: 'risiko-keamanan-tamu',
        number: '06',
        title: 'Tamu Mengakses Satu Subnet dengan Data Internal',
        desc: 'Memberikan kata sandi Wi-Fi kantor kepada pengunjung tanpa pemisahan jaringan membuka risiko keamanan karena perangkat luar berada di segmen yang sama dengan perangkat kerja.',
        impact: 'Membuka celah keamanan data internal perusahaan dan perangkat operasional.',
      },
    ],

    segments: [
      {
        id: 'rumah-bertingkat',
        badge: 'Residensial & Hunian',
        title: 'Rumah dan Rumah Bertingkat',
        targetSpaces: ['Rumah 2-4 Lantai', 'Klaster Hunian', 'Villa & Paviliun', 'Home Office'],
        description:
          'Solusi jangkauan Wi-Fi merata di seluruh lantai tanpa kabel melintang semrawut di dinding, menjaga kenyamanan keluarga dan estetika interior rumah.',
        problem:
          'Sinyal Wi-Fi teredam oleh dak semen cor bertulang antar lantai, repeater colokan menambah latensi, dan kabel semrawut merusak estetika interior.',
        solution:
          'Instalasi jalur tulang punggung kabel Cat6 tersembunyi di plafon atau pipa conduit, dipadukan dengan access point Wi-Fi 6 berfitur fast roaming 802.11k/v/r.',
        outcome:
          'Koneksi stabil di semua ruangan dan lantai tanpa perlu mengganti nama Wi-Fi secara manual, panggilan video tidak terputus saat bergerak antar ruangan.',
        componentsNeeded: [
          'Access Point Ceiling Wi-Fi 6',
          'Switch PoE Gigabit',
          'Kabel UTP Cat6 Pure Copper',
          'Pipa Conduit & Pelindung Dekoratif',
        ],
        waMessage:
          'Halo Kriya, saya ingin berkonsultasi mengenai instalasi jaringan Wi-Fi untuk rumah bertingkat.',
      },
      {
        id: 'kantor-ruang-kerja',
        badge: 'Perkantoran & Co-working',
        title: 'Kantor dan Ruang Kerja',
        targetSpaces: [
          'Kantor 1-3 Lantai',
          'Co-working Space',
          'Studio Kreatif',
          'Ruang Kerja Bersama',
        ],
        description:
          'Infrastruktur jaringan bisnis yang mengutamakan kelancaran komunikasi video, kapasitas koneksi multi-perangkat bersamaan, dan keamanan data internal perusahaan.',
        problem:
          'Koneksi internet melambat drastis saat jam sibuk, meeting video Zoom terputus-putus, dan router bawaan mudah hang saat banyak gawai terhubung.',
        solution:
          'Penerapan gateway router dengan manajemen alokasi bandwidth dinamis (QoS), access point enterprise berkapasitas konkurensi tinggi, serta isolasi VLAN untuk tamu.',
        outcome:
          'Aplikasi bisnis penting dan panggilan video online tetap lancar, perangkat staf terhubung stabil tanpa saling memonopoli bandwidth.',
        componentsNeeded: [
          'Core Gateway Router (MikroTik/UniFi)',
          'Managed PoE Switch Gigabit',
          'Access Point Enterprise High-Concurrency',
          'Patch Panel & Mini Rack Cabinet',
        ],
        waMessage:
          'Halo Kriya, saya ingin berkonsultasi mengenai perbaikan dan instalasi jaringan Wi-Fi untuk kantor.',
      },
      {
        id: 'ruko-bisnis-ritel',
        badge: 'Ruko & Ritel Komersial',
        title: 'Ruko dan Bisnis Ritel',
        targetSpaces: ['Ruko Bisnis', 'Kafe & Resto', 'Toko Ritel', 'Klinik & Salon'],
        description:
          'Pemisahan jalur koneksi yang aman antara sistem operasional pembayaran kasir dengan fasilitas Wi-Fi publik untuk pengunjung.',
        problem:
          'Transaksi kasir POS dan mesin pembayaran QRIS/EDC tersendat ketika pengunjung kafe atau ruko aktif streaming menggunakan jaringan yang sama.',
        solution:
          'Segmentasi subnet menggunakan Virtual LAN (VLAN 802.1Q) dan pembatasan bandwidth terpisah pada SSID tamu agar tidak mengganggu transaksi kasir.',
        outcome:
          'Sistem kasir dan operasional kas selalu prioritas dan responsif, sementara pelanggan tetap mendapatkan akses Wi-Fi yang stabil.',
        componentsNeeded: [
          'Smart Managed Gateway',
          'Managed Switch VLAN-enabled',
          'Access Point Dual-Band',
          'Konfigurasi Captive Portal Tamu [Opsional]',
        ],
        waMessage:
          'Halo Kriya, saya ingin berkonsultasi mengenai solusi jaringan Wi-Fi untuk ruko atau tempat usaha ritel.',
      },
      {
        id: 'gudang-operasional',
        badge: 'Gudang & Logistik',
        title: 'Gudang dan Bangunan Operasional',
        targetSpaces: [
          'Gudang Logistik',
          'Workshop / Bengkel',
          'Area Loading Dock',
          'Pusat Distribusi',
        ],
        description:
          'Distribusi jaringan tahan banting untuk area industri luas berpartisi rak besi tinggi guna mendukung perangkat pemindai barcode dan kamera CCTV pengawas.',
        problem:
          'Jangkauan sinyal terhalang oleh rak besi tinggi dan barang bertumpuk, menimbulkan blind spot bagi scanner barcode nirkabel dan tablet inventori.',
        solution:
          'Penempatan access point high-power dengan antena terarah strategis, jalur kabel data berpelindung conduit kokoh tahan benturan, dan koneksi CCTV NVR.',
        outcome:
          'Pemindaian barcode barang berjalan tanpa delay di seluruh lorong gudang dan koneksi kamera pemantau keamanan perimeter tetap andal.',
        componentsNeeded: [
          'High-Power Industrial Access Point',
          'Pipa Conduit PVC / Logam Heavy Duty',
          'PoE Switch Gigabit High-Wattage',
          'Jalur Integrasi CCTV NVR',
        ],
        waMessage:
          'Halo Kriya, saya ingin berkonsultasi mengenai instalasi jaringan internet untuk area gudang atau workshop.',
      },
      {
        id: 'gedung-banyak-lantai',
        badge: 'Gedung & Multi-Ruang',
        title: 'Gedung dengan Banyak Ruangan atau Lantai',
        targetSpaces: [
          'Gedung Bertingkat',
          'Penginapan / Guest House',
          'Asrama',
          'Pusat Pelatihan',
        ],
        description:
          'Arsitektur jaringan skala gedung dengan perencanaan kanal frekuensi terstruktur untuk mencegah interferensi antar lantai dan manajemen terpusat.',
        problem:
          'Sinyal saling bertubrukan (interferensi co-channel) antar access point yang diletakkan sembarangan, serta kesulitan memantau perangkat yang tersebar di banyak lantai.',
        solution:
          'Desain topologi bertingkat (Core & Distribution switch), perencanaan kanal 2.4/5 GHz non-overlapping, dan monitoring controller berbasis cloud.',
        outcome:
          'Sinyal Wi-Fi terdistribusi secara rapi dan stabil, serta pengelola gedung memiliki visibilitas penuh terhadap status jaringan melalui satu dasbor terpusat.',
        componentsNeeded: [
          'Core Router & Distribution Switch',
          'Multiple Enterprise Access Point',
          'Cloud / Hardware Network Controller',
          'Server Rack Cabinet & Structured Cabling',
        ],
        waMessage:
          'Halo Kriya, saya ingin berkonsultasi mengenai perancangan jaringan Wi-Fi untuk gedung banyak lantai atau ruangan.',
      },
    ],

    rootCause: {
      headline: 'Mengapa Router Bawaan Provider & Wi-Fi Extender Colokan Sering Bermasalah?',
      subheadline:
        'Router bawaan provider umumnya dirancang untuk satu area terbuka terbatas. Saat harus melayani struktur bertingkat, sekat beton tebal, atau banyak perangkat, kualitas koneksi cenderung menurun.',
      siloTitle: 'Metode Sementara: Router Provider + Extender Nirkabel',
      siloSubtitle: 'Penyebab latensi bertambah, sinyal tidak stabil, dan penurunan throughput',
      siloWarning:
        'Akibatnya: Produktivitas kerja terganggu, transaksi kasir terhambat, dan pengguna sering mengalami disconnect.',
      solutionTitle: 'Solusi Kriya: Backbone Kabel Terstruktur & Access Point Terkelola',
      solutionSubtitle: 'Jalur kabel gigabit fisik dengan manajemen perangkat terpusat',
      solutionResult:
        'Hasil: Penetrasi sinyal lebih stabil di setiap lantai, alokasi bandwidth terjaga, dan transisi roaming lebih mulus.',
      silo: [
        {
          title: 'Router Provider di Lokasi Terisolasi',
          problem:
            'Titik masuk fiber optik biasanya di sudut lantai bawah. Frekuensi 5 GHz mengalami redaman kuat saat berhadapan dengan lantai cor semen.',
        },
        {
          title: 'Repeater Nirkabel Membagi Kanal Udara',
          problem:
            'Extender nirkabel menerima dan memancarkan ulang sinyal pada frekuensi yang sama, berpotensi menurunkan throughput riil secara signifikan.',
        },
        {
          title: 'Banyak Nama SSID Berbeda',
          problem:
            'Muncul nama Wi-Fi terpisah di setiap lantai sehingga gawai harus berpindah jaringan secara manual saat bergerak.',
        },
        {
          title: 'Ketiadaan Manajemen Alokasi Bandwidth',
          problem:
            'Satu perangkat yang melakukan unduhan besar dapat menyerap sebagian besar kuota koneksi seluruh gedung.',
        },
      ],
      erpSolution: [
        {
          title: 'Backbone Kabel Cat6 Tembaga Murni',
          desc: 'Setiap access point terhubung kabel fisik langsung ke switch gigabit guna menjaga pasokan data antarlantai.',
        },
        {
          title: 'Satu Nama SSID untuk Seluruh Area (Unified SSID)',
          desc: 'Pengguna cukup terhubung ke satu nama Wi-Fi di seluruh area, dan sistem mengarahkan gawai ke AP terdekat.',
        },
        {
          title: 'Dukungan Fast Roaming (802.11k/v/r)',
          desc: 'Perpindahan sinyal antar AP terjadi lebih cepat sehingga komunikasi online dan video meeting tetap berjalan lancar.',
        },
        {
          title: 'Quality of Service (QoS) & Traffic Shaper',
          desc: 'Router gateway membagi alokasi kecepatan secara teratur dan memprioritaskan aplikasi esensial bisnis.',
        },
      ],
    },

    comparison: {
      headline: 'Perbandingan Pendekatan Distribusi Jaringan di Dalam Bangunan',
      subheadline:
        'Pahami perbedaan teknis mendasar sebelum memutuskan investasi perangkat jaringan Anda.',
      badge: 'Solusi Kriya',
      columns: [
        'Parameter Kualitas Jaringan',
        'Router Bawaan Provider (ISP)',
        'Wi-Fi Repeater / Extender Colokan',
        'Rekayasa Jaringan Kriya',
      ],
      rows: [
        {
          feature: 'Jalur Penghubung Antar Lantai (Backhaul)',
          manual: 'Tidak ada (hanya menjangkau area sekitar router)',
          ordinary: 'Nirkabel (throughput berpotensi turun drastis)',
          erp: 'Kabel UTP Cat6 Gigabit Dedicated (Throughput Maksimal Kabel)',
        },
        {
          feature: 'Protokol Roaming Saat Berpindah Lantai',
          manual: 'Tidak ada roaming (harus reconnect manual)',
          ordinary: 'Sticky client (gawai tertahan di sinyal lemah)',
          erp: 'Fast Roaming 802.11k/v/r (Transisi Sinyal Antar AP Cepat & Mulus)',
        },
        {
          feature: 'Kapasitas Koneksi Bersamaan (Concurrency)',
          manual: '10 hingga 15 gawai (mudah panas dan freeze)',
          ordinary: '5 hingga 10 gawai (rentan terputus sendiri)',
          erp: '40 hingga 100+ gawai per Access Point Enterprise (Sesuai Tipe)',
        },
        {
          feature: 'Manajemen Bandwidth & Prioritas (QoS)',
          manual: 'Tidak ada pembagian kuota prioritas',
          ordinary: 'Tidak ada fitur pengaturan traffic',
          erp: 'Queue Tree & Dynamic QoS (Prioritas Kasir, Server & Video Call)',
        },
        {
          feature: 'Keamanan Jaringan Tamu (Guest Network)',
          manual: 'Satu kata sandi untuk semua pengguna',
          ordinary: 'Tidak dapat memisahkan subnet jaringan',
          erp: 'VLAN 802.1Q Terisolasi (Tamu terpisah dari data kantor)',
        },
        {
          feature: 'Estetika & Kerapian Jalur Kabel',
          manual: 'Kabel instalasi seadanya melintang',
          ordinary: 'Menghabiskan colokan stopkontak dinding',
          erp: 'Conduit Pipa, Pelindung Kabel & Patch Panel Rapi',
        },
        {
          feature: 'Sentralisasi Manajemen & Monitoring',
          manual: 'Akses terpisah ke dashboard router individual',
          ordinary: 'Tidak ada sistem monitoring terpusat',
          erp: 'Controller Terpusat Berbasis Web / Cloud (UniFi / Ruijie / MikroTik)',
        },
      ],
    },

    deepDivesHeading: 'Pilar Rekayasa Teknis untuk Menjamin Kestabilan Koneksi',
    deepDivesSubheading:
      'Setiap instalasi dikerjakan dengan standar teknis jaringan yang teruji dan terukur.',
    deepDives: [
      {
        id: 'backbone-cat6',
        badge: 'Backbone Fisik',
        domain: 'Kabel Cat6 Tembaga Murni & Switch Gigabit PoE',
        painText:
          'Mengandalkan transmisi nirkabel murni antar lantai membuat sinyal sangat rentan terhadap redaman partisi cor beton.',
        solutionText:
          'Kami membangun jalur tulang punggung (backbone) menggunakan kabel Cat6 tembaga murni dengan pelindung terstandar. Access point ditenagai melalui kabel yang sama (Power over Ethernet / PoE) sehingga tidak memerlukan stopkontak listrik tambahan di plafon.',
        benefits: [
          'Transmisi data hingga 1.000 Mbps sesuai kapasitas gigabit fisik',
          'Power over Ethernet (PoE) praktis tanpa stopkontak di plafon',
          'Terminasi rapi menggunakan modular patch panel standar rak server',
          'Labeling kabel terstruktur untuk kemudahan pelacakan berkala',
        ],
        icon: 'cable',
      },
      {
        id: 'seamless-roaming',
        badge: 'Wireless Roaming',
        domain: 'Fast BSS Transition 802.11k/v/r',
        painText:
          'Koneksi putus setiap kali pengguna bergerak dari ruang rapat ke meja kerja atau dari lantai bawah ke lantai atas.',
        solutionText:
          'Dengan controller terpusat dan protokol 802.11k/v/r aktif, access point saling bertukar informasi sinyal gawai secara proaktif. Gawai akan diarahkan ke access point terdekat dengan sinyal yang lebih baik untuk meminimalkan jeda putus saat berpindah ruangan.',
        benefits: [
          'Handover koneksi antar AP berlangsung cepat untuk meminimalkan jeda panggilan video',
          'Satu nama Wi-Fi (SSID) tunggal untuk seluruh lantai dan area luar',
          'Band steering untuk mengarahkan gawai yang mampu ke kanal frekuensi 5 GHz',
          'Mengurangi kendala sticky client yang menahan koneksi pada sinyal lemah',
        ],
        icon: 'wifi',
      },
      {
        id: 'qos-bandwidth',
        badge: 'Manajemen Lalu Lintas',
        domain: 'Alokasi Bandwidth Dinamis & QoS',
        painText:
          'Operasional kasir atau telekonferensi penting melambat saat pengguna lain melakukan pengunduhan berkas besar.',
        solutionText:
          'Penerapan aturan Quality of Service (QoS) pada router gateway cerdas. Alokasi kuota dibagi secara dinamis: aplikasi prioritas seperti kasir POS, database kantor, dan panggilan video mendapatkan alokasi kuota utama yang terjaga.',
        benefits: [
          'Alokasi kuota prioritas bandwidth untuk kasir POS dan sistem operasional',
          'Pembagian kapasitas secara teratur antarpengguna tanpa monopoli trafik',
          'Prioritas paket VoIP dan video call untuk meminimalkan latensi dan stuttering',
          'Batasan kecepatan khusus pada Wi-Fi tamu agar tidak membebani koneksi utama',
        ],
        icon: 'activity',
      },
      {
        id: 'vlan-security',
        badge: 'Keamanan Jaringan',
        domain: 'Segmentasi Subnet & Isolasi Tamu (VLAN)',
        painText:
          'Tamu dan pengunjung berada dalam satu segmen jaringan yang sama dengan server lokal, CCTV, dan komputer kantor.',
        solutionText:
          'Pemisahan subnet menggunakan Virtual LAN (VLAN 802.1Q). Jaringan staf internal, kamera CCTV, dan Wi-Fi pengunjung dipisahkan ke jalur berbeda yang tidak saling tembus untuk menjaga privasi data perusahaan.',
        benefits: [
          'Isolasi perangkat tamu: hanya dapat mengakses internet luar',
          'Aset database kantor, NAS, dan printer terlindungi dari akses gawai asing',
          'Subnet terpisah untuk kamera CCTV guna menjaga stabilitas rekaman video',
          'Captive portal selamat datang yang rapi untuk login pengunjung [Opsional]',
        ],
        icon: 'shield-check',
      },
      {
        id: 'cable-management',
        badge: 'Kerapian Fisik',
        domain: 'Jalur Kabel Tersembunyi & Estetika Interior',
        painText:
          'Kabel yang dipasang sembarangan merusak kerapian interior ruangan dan rentan rusak karena terinjak atau tersangkut.',
        solutionText:
          'Teknisi Kriya merencanakan penarikan kabel melalui jalur tersembunyi. Kabel dialirkan melalui pipa conduit PVC di balik plafon, pelindung kabel dekoratif sewarna dinding, atau lubang shaft khusus dengan penutup yang rapi.',
        benefits: [
          'Jalur kabel terlindung pipa conduit aman dari risiko gigitan tikus dan benturan',
          'Finishing rapi menjaga estetika interior bangunan rumah atau kantor',
          'Penyusunan kabel di dalam mini rack atau kabinet dinding teratur',
          'Dokumentasi skema penarikan kabel diserahkan kepada pelanggan',
        ],
        icon: 'layers',
      },
      {
        id: 'hardware-controller',
        badge: 'Ekosistem Teruji',
        domain: 'Perangkat Kelas Enterprise (UniFi / MikroTik / Ruijie)',
        painText:
          'Perangkat kelas rumahan murah cepat panas dan sering mengalami gangguan saat digunakan untuk beban kerja yang tinggi.',
        solutionText:
          'Kami mengimplementasikan perangkat enterprise standar industri seperti Ubiquiti UniFi, MikroTik RouterOS, dan Ruijie Reyee. Perangkat memiliki sistem pendingin pasif yang baik, komponen stabil, dan dashboard monitoring terpusat.',
        benefits: [
          'Dirancang untuk operasional beban kerja kontinu dengan sistem disipasi panas yang stabil',
          'Pemantauan status access point dan jumlah klien terhubung via aplikasi mobile atau browser',
          'Pembaruan firmware keamanan berkala dari produsen resmi',
          'Perangkat bergaransi resmi distributor dengan ketersediaan suku cadang',
        ],
        icon: 'cpu',
      },
    ],

    rolesHeading: 'Solusi Berdasarkan Kebutuhan Ruang & Aktivitas Pengguna',
    rolesSubheadline:
      'Konfigurasi jaringan yang disesuaikan dengan aktivitas penghuni dan kebutuhan beban kerja masing-masing area.',
    roles: [
      {
        id: 'sme-owner',
        role: 'Pemilik Bisnis & Pengelola Kantor UKM',
        summary:
          'Operasional lancar tanpa komplain internet mati dari staf, sistem kasir selalu online, dan data perusahaan aman terlindungi.',
        benefits: [
          'Transaksi kasir POS dan payment QRIS tetap cepat di jam sibuk',
          'Meeting online tim dengan klien berjalan lancar tanpa video freeze',
          'Jaringan data rahasia kantor terpisah aman dari akses tamu luar',
          'Satu sentralisasi kontrol untuk mengelola akses internet kantor',
        ],
      },
      {
        id: 'warehouse-manager',
        role: 'Pengelola Gudang, Workshop & Ruko',
        summary:
          'Sinyal kuat menembus area gudang luas dan dinding bata tebal, mendukung scanner barcode dan koordinasi logistik.',
        benefits: [
          'Barcode scanner nirkabel dan tablet logistik tetap terhubung stabil',
          'Jangkauan sinyal merata dari area loading dock hingga kantor lantai 2',
          'Kabel data terlindung conduit kokoh tahan debu dan benturan fisik',
          'Konektivitas kamera CCTV keamanan perimeter gudang lebih andal dan stabil',
        ],
      },
      {
        id: 'home-owner',
        role: 'Pemilik Rumah Tinggal Bertingkat & Keluarga',
        summary:
          'Internet stabil di kamar lantai atas, transisi roaming cepat, dan dinding rumah tetap rapi tanpa kabel semrawut.',
        benefits: [
          'Sinyal Wi-Fi stabil di kamar tidur lantai atas tanpa perlu mengganti nama Wi-Fi',
          'Streaming hiburan keluarga dan komunikasi kerja online berjalan lancar',
          'Instalasi kabel rapi di plafon tanpa merusak keindahan arsitektur interior',
          'Fitur parental control untuk membatasi akses internet anak saat jam belajar',
        ],
      },
    ],

    modulesBadge: 'Lingkup Layanan Terstruktur',
    modulesTitle: 'Lingkup Pekerjaan Rekayasa Jaringan',
    modulesSubtitle:
      'Layanan teknis terencana dari survei lokasi, penarikan kabel, konfigurasi perangkat, hingga verifikasi pengujian.',
    modules: [
      {
        id: 'module-1',
        number: '01',
        title: 'Survei Lokasi & Pemetaan Kebutuhan Jaringan',
        icon: 'radar',
        summary:
          'Inspeksi struktur fisik bangunan, identifikasi ketebalan dinding, serta pengukuran redaman sinyal radio frekuensi di setiap lantai.',
        features: [
          {
            name: 'Pemeriksaan Denah Bangunan',
            desc: 'Analisis material partisi (bata, drywall, beton bertulang) untuk menentukan titik penempatan Access Point yang optimal.',
          },
          {
            name: 'Simulasi Heatmap RF',
            desc: 'Simulasi estimasi sebaran sinyal 2.4 GHz dan 5 GHz untuk meminimalkan area sulit sinyal (blank spot).',
          },
          {
            name: 'Pemeriksaan Jalur Pipa & Plafon',
            desc: 'Identifikasi jalur shaft, ruang plafon, dan pipa conduit eksisting guna merencanakan jalur kabel data yang paling efisien.',
          },
        ],
      },
      {
        id: 'module-2',
        number: '02',
        title: 'Perencanaan Posisi Access Point & Jalur Kabel',
        icon: 'layers',
        summary:
          'Penyusunan denah penempatan access point, skema topologi jaringan kabel, dan penentuan kapasitas perangkat yang sesuai.',
        features: [
          {
            name: 'Penentuan Titik Access Point',
            desc: 'Memilih posisi mounting strategis di plafon untuk mengoptimalkan sebaran gelombang radio nirkabel.',
          },
          {
            name: 'Rancangan Jalur Kabel Tersembunyi',
            desc: 'Merencanakan jalur kabel melalui plafon atau conduit agar tidak merusak estetika interior bangunan.',
          },
          {
            name: 'Perencanaan Kapasitas Beban',
            desc: 'Menghitung estimasi jumlah perangkat bersamaan untuk menentukan spesifikasi switch dan access point.',
          },
        ],
      },
      {
        id: 'module-3',
        number: '03',
        title: 'Instalasi Kabel LAN (Cat6) & Terminasi Rapi',
        icon: 'cable',
        summary:
          'Penarikan kabel UTP Cat6 standar gigabit tembaga murni dengan pelindung pipa conduit serta terminasi modular jack.',
        features: [
          {
            name: 'Kabel UTP Cat6 Pure Copper',
            desc: 'Menggunakan kabel tembaga murni berkualitas standar gigabit yang tahan korosi dan memiliki konduktivitas tinggi.',
          },
          {
            name: 'Pelindung Pipa Conduit & Ducting',
            desc: 'Setiap penarikan kabel fisik dilindungi pipa conduit PVC atau ducting dekoratif yang rapi.',
          },
          {
            name: 'Terminasi Modular & Pelabelan',
            desc: 'Terminasi standar T568B pada patch panel dan faceplate modular dengan pelabelan nomor port terstruktur.',
          },
        ],
      },
      {
        id: 'module-4',
        number: '04',
        title: 'Pemasangan & Konfigurasi Access Point Wi-Fi 6',
        icon: 'wifi',
        summary:
          'Pemasangan access point dual-band di plafon atau dinding dengan suplai daya Power over Ethernet (PoE).',
        features: [
          {
            name: 'Pemasangan Ceiling Mount Rapi',
            desc: 'Bracket plafon kokoh dengan kabel tersembunyi rapi di balik partisi tanpa terlihat menjuntai.',
          },
          {
            name: 'Power over Ethernet (PoE)',
            desc: 'Penyaluran daya listrik dan data melalui satu kabel LAN tanpa memerlukan stopkontak terpisah di plafon.',
          },
          {
            name: 'Konfigurasi Kanal Frekuensi Non-Overlapping',
            desc: 'Pengaturan kanal 2.4 GHz dan 5 GHz yang terpisah untuk meminimalkan interferensi gelombang antar AP.',
          },
        ],
      },
      {
        id: 'module-5',
        number: '05',
        title: 'Konfigurasi Switch, VLAN, & QoS Bandwidth [Sesuai Kebutuhan]',
        icon: 'router',
        summary:
          'Pengaturan router gateway dan switch untuk pembagian bandwidth yang teratur serta pemisahan jaringan tamu.',
        features: [
          {
            name: 'Alokasi Bandwidth Dinamis (QoS)',
            desc: 'Membagi kuota kecepatan secara teratur dan memprioritaskan aplikasi esensial operasional bisnis.',
          },
          {
            name: 'Segmentasi Subnet & VLAN Tamu [Opsional]',
            desc: 'Pemisahan lalu lintas data internal kantor dari Wi-Fi pengunjung untuk menjaga keamanan perangkat lokal.',
          },
          {
            name: 'Multi-WAN Failover [Opsional]',
            desc: 'Konfigurasi 2 jalur provider ISP dengan pengalihan otomatis saat salah satu provider mengalami gangguan.',
          },
        ],
      },
      {
        id: 'module-6',
        number: '06',
        title: 'Pengujian Konektivitas, Throughput, & Cakupan',
        icon: 'activity',
        summary:
          'Verifikasi menyeluruh kecepatan data, kestabilan ping, dan transisi roaming sinyal di setiap ruangan.',
        features: [
          {
            name: 'Pengujian Throughput Lokal (iPerf3)',
            desc: 'Verifikasi kecepatan transmisi data lokal antar titik jaringan untuk memastikan kapasitas kabel gigabit terpenuhi.',
          },
          {
            name: 'Pengujian Handover Roaming',
            desc: 'Pengujian transisi sinyal gawai saat berpindah antar lantai saat panggilan suara atau video berlangsung.',
          },
          {
            name: 'Verifikasi Redaman Sinyal (RSSI)',
            desc: 'Pengukuran kekuatan sinyal radio di sudut-sudut ruangan prioritas untuk memastikan stabilitas koneksi.',
          },
        ],
      },
      {
        id: 'module-7',
        number: '07',
        title: 'Dokumentasi Hasil Pekerjaan (Topologi & Serah Terima)',
        icon: 'check-circle',
        summary:
          'Penyerahan skema topologi jaringan fisik, daftar alokasi IP perangkat, dan kredensial akses administratif.',
        features: [
          {
            name: 'Skema Topologi Jaringan (As-Built Drawing)',
            desc: 'Diagram alur kabel, titik access point, dan posisi switch untuk kemudahan pemeliharaan berkala.',
          },
          {
            name: 'Daftar Alokasi IP & Port Map',
            desc: 'Dokumentasi alamat IP perangkat jaringan dan pemetaan nomor port patch panel.',
          },
          {
            name: 'Serah Terima Kredensial Administrator',
            desc: 'Penyerahan hak akses penuh dashboard controller jaringan kepada pelanggan secara transparan.',
          },
        ],
      },
    ],

    customizationHeadline: 'Tahapan Implementasi Instalasi',
    customizationSubheadline:
      'Detail pelaksanaan dan jadwal disesuaikan dengan lingkup pekerjaan serta persetujuan pelanggan.',
    implementationSteps: [
      {
        step: 'Tahap 1',
        title: 'Konsultasi Kebutuhan',
        desc: 'Diskusi awal mengenai kendala jaringan yang dihadapi, denah tipe bangunan, perkiraan jumlah pengguna, serta target konektivitas yang diinginkan.',
      },
      {
        step: 'Tahap 2',
        title: 'Survei Lokasi & Identifikasi Masalah',
        desc: 'Pemeriksaan langsung kondisi fisik bangunan, ketebalan partisi dinding, jalur kabel yang memungkinkan, dan pengukuran redaman sinyal di area prioritas.',
      },
      {
        step: 'Tahap 3',
        title: 'Rekomendasi Desain & Penawaran',
        desc: 'Penyusunan rancangan topologi jaringan, titik penempatan access point, rincian material kabel atau perangkat, serta estimasi biaya yang transparan untuk disetujui pelanggan.',
      },
      {
        step: 'Tahap 4',
        title: 'Instalasi & Konfigurasi',
        desc: 'Penarikan kabel pelindung conduit secara rapi, terminasi modular patch panel, pemasangan access point, serta konfigurasi router, switch, VLAN, dan QoS.',
      },
      {
        step: 'Tahap 5',
        title: 'Pengujian, Serah Terima, & Dokumentasi',
        desc: 'Pengujian throughput dan roaming di seluruh area, penyerahan dokumentasi topologi serta kredensial admin jaringan kepada pelanggan.',
      },
    ],

    impactHeading: 'Pengujian dan Dokumentasi Hasil Pekerjaan',
    impactSubheading:
      'Verifikasi kualitas dan performa jaringan setelah implementasi selesai dikerjakan.',
    impactHighlights: [
      {
        topic: 'Cakupan & Penetrasi Terukur',
        impact: 'Penempatan access point disesuaikan struktur bangunan',
        desc: 'Melalui analisis denah dan pengukuran redaman sinyal, access point ditempatkan pada titik yang optimal untuk mengurangi sudut blank spot di setiap lantai.',
        metric: 'Audit RF Heatmap Terukur',
      },
      {
        topic: 'Stabilitas Roaming & Konektivitas',
        impact: 'Handover antar AP meminimalkan jeda putus',
        desc: 'Penerapan standar fast roaming 802.11k/v/r membantu gawai berpindah ke access point dengan sinyal lebih baik secara lebih halus saat pengguna berjalan antar ruangan.',
        metric: 'Fast Roaming 802.11k/v/r',
      },
      {
        topic: 'Alokasi Bandwidth & Prioritas Operasional',
        impact: 'Aplikasi bisnis penting terlindungi dari lonjakan trafik',
        desc: 'Penerapan manajemen QoS membagi kuota secara teratur agar transaksi kasir POS dan panggilan video online tetap responsif saat penggunaan internet bersamaan meningkat.',
        metric: 'QoS Prioritas Terkonfigurasi',
      },
    ],

    // Testimonials disabled pending verification from business owner (R-18 & R-36 compliance)
    // TODO: Konfirmasi data klien riil dan izin publikasi testimoni layanan jaringan dengan pemilik bisnis
    testimonials: [],

    faqHeading: 'Pertanyaan Umum Seputar Layanan Jaringan Wi-Fi & LAN',
    faqSubheading:
      'Pertanyaan umum seputar biaya, survei lokasi, penyediaan perangkat, dan jangkauan jaringan.',
    faqs: [
      {
        q: 'Berapa biaya instalasi atau perluasan jaringan Wi-Fi?',
        a: 'Biaya instalasi bergantung pada luas dan kondisi fisik bangunan, jumlah titik tarikan kabel LAN, perangkat keras yang diperlukan, jalur conduit kabel, serta lingkup konfigurasi yang diminta. Penawaran biaya diberikan secara transparan berdasarkan hasil konsultasi kebutuhan dan survei lokasi apabila diperlukan.',
      },
      {
        q: 'Apakah Kriya melayani instalasi Wi-Fi untuk kantor dan gudang?',
        a: 'Ya, Kriya melayani instalasi dan optimasi jaringan untuk rumah bertingkat, perkantoran UKM, ruko bisnis, gudang logistik, serta bangunan komersial lainnya di area layanan operasional kami.',
      },
      {
        q: 'Apakah perlu dilakukan survei lokasi?',
        a: 'Survei lokasi sangat dianjurkan untuk memeriksa denah bangunan, ketebalan dinding cor semen, jalur pipa kabel eksisting, serta potensi interferensi sinyal radio. Sebelum survei, tim kami memerlukan informasi awal seperti denah lokasi, kendala koneksi saat ini, dan perkiraan jumlah pengguna.',
      },
      {
        q: 'Apakah Kriya menyediakan perangkat jaringan?',
        a: 'Kriya dapat menyediakan perangkat keras jaringan (access point, switch PoE, router gateway, patch panel, dan kabel Cat6 tembaga murni) secara lengkap dalam satu paket penawaran, atau Anda dapat menggunakan perangkat yang telah Anda miliki jika spesifikasinya memadai.',
      },
      {
        q: 'Apakah jaringan dapat menjangkau seluruh ruangan?',
        a: 'Cakupan sinyal direncanakan berdasarkan denah bangunan, jumlah lantai, ketebalan sekat dinding, dan penempatan access point yang strategis. Hasil jangkauan aktual diverifikasi melalui pengujian redaman sinyal dan throughput setelah pemasangan.',
      },
      {
        q: 'Apakah jaringan yang dipasang dapat dikembangkan di kemudian hari?',
        a: 'Bisa. Arsitektur jaringan kabel terstruktur yang kami bangun dirancang modular, sehingga penambahan access point, titik kabel LAN baru, atau integrasi perangkat kamera CCTV dapat dilakukan dengan mudah tanpa membongkar topologi utama.',
      },
    ],

    ctaTitle: 'Konsultasikan Kebutuhan Jaringan Anda Bersama Kriya',
    ctaDesc:
      'Rencanakan jaringan Wi-Fi dan LAN yang stabil, terstruktur, dan sesuai kebutuhan bangunan Anda. Hubungi tim kami untuk konsultasi awal.',
    ctaButtonLabel: 'Konsultasikan Kebutuhan Jaringan via WhatsApp',
    ctaNote: 'Konsultasi awal via WhatsApp tanpa komitmen.',
  },
];
