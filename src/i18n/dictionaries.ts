import type { Locale } from './config';

const id = {
  meta: {
    home: {
      title: 'Muhammad Farhan — Pengembang Web & Mobile',
      description:
        'Portofolio dan jasa Muhammad Farhan: pembuatan website, aplikasi mobile, sistem pencatatan, serta pendampingan akademik untuk UMKM dan mahasiswa.',
    },
    about: {
      title: 'Tentang — Muhammad Farhan',
      description:
        'Profil, keahlian, pendidikan, dan pengalaman Muhammad Farhan sebagai pengembang web dan mobile.',
    },
    projects: {
      title: 'Proyek — Muhammad Farhan',
      description:
        'Kumpulan proyek web, mobile, dan lainnya yang dikerjakan Muhammad Farhan beserta teknologi yang dipakai.',
    },
    services: {
      title: 'Layanan — Muhammad Farhan',
      description:
        'Layanan pembuatan website, aplikasi mobile, sistem pencatatan, serta pendampingan akademik dengan harga mulai dari.',
    },
    contact: {
      title: 'Kontak — Muhammad Farhan',
      description:
        'Hubungi Muhammad Farhan lewat email, WhatsApp, atau form pesan untuk membahas proyek Anda.',
    },
    privacy: {
      title: 'Kebijakan Privasi — Muhammad Farhan',
      description:
        'Bagaimana data yang Anda kirim lewat form pesanan dikumpulkan, digunakan, dan disimpan.',
    },
    notFound: {
      title: 'Halaman tidak ditemukan — Muhammad Farhan',
      description: 'Halaman yang Anda cari tidak tersedia.',
    },
  },
  nav: {
    projects: 'Proyek',
    services: 'Layanan',
    about: 'Tentang',
    contact: 'Kontak',
    order: 'Pesan',
    menu: 'Menu',
    close: 'Tutup',
    openMenu: 'Buka menu',
    closeMenu: 'Tutup menu',
    skip: 'Lewati ke konten utama',
    switchTo: 'Ganti ke Bahasa Inggris',
    language: 'Bahasa',
  },
  common: {
    all: 'Semua',
    web: 'Web',
    mobile: 'Mobile',
    other: 'Lainnya',
    order: 'Pesan',
    orderService: 'Pesan jasa',
    viewProjects: 'Lihat proyek',
    viewAllProjects: 'Lihat semua proyek',
    viewProject: 'Lihat proyek',
    backToProjects: 'Kembali ke proyek',
    demo: 'Lihat demo',
    repo: 'Lihat kode',
    video: 'Lihat video demo',
    priceFrom: 'Mulai dari',
    estimate: 'Estimasi',
    days: 'hari',
    year: 'Tahun',
    role: 'Peran',
    tech: 'Teknologi',
    external: 'terbuka di tab baru',
    featured: 'Unggulan',
    availability: 'Ketersediaan',
    location: 'Lokasi',
    email: 'Email',
    whatsapp: 'WhatsApp',
    social: 'Media sosial',
    readMore: 'Selengkapnya',
    scroll: 'Gulir',
  },
  home: {
    welcome: 'Selamat datang di portofolio saya',
    featuredKicker: 'Proyek unggulan',
    featuredTitle: 'Karya terpilih',
    featuredBody:
      'Lima proyek yang paling menggambarkan cara saya bekerja: dari web app untuk usaha kecil sampai aplikasi mobile dan template akademik.',
    servicesKicker: 'Layanan',
    servicesTitle: 'Dua cara saya membantu',
    servicesBody:
      'Satu untuk usaha yang butuh kehadiran digital, satu untuk mahasiswa yang butuh pendampingan. Keduanya dikerjakan dengan standar yang sama.',
    testimonialsKicker: 'Testimoni',
    testimonialsTitle: 'Kata mereka',
    testimonialsBody: 'Ulasan yang dikurasi dari klien dan mahasiswa.',
    ctaKicker: 'Mari mulai',
    ctaTitle: 'Punya proyek di pikiran?',
    ctaBody:
      'Ceritakan kebutuhan Anda lewat form atau WhatsApp. Saya membalas dalam 1×24 jam pada hari kerja dengan perkiraan harga dan tenggat.',
    stats: [
      { value: '6', label: 'proyek selesai' },
      { value: '2', label: 'kategori layanan' },
      { value: '24 jam', label: 'waktu balasan' },
    ],
  },
  about: {
    kicker: 'Tentang',
    title: 'Saya membangun hal yang berguna, lalu menjelaskannya dengan sederhana.',
    photoAlt: 'Foto hitam putih Muhammad Farhan',
    skillsTitle: 'Keahlian',
    skillsBody: 'Alat yang saya pakai sehari-hari, bukan daftar panjang yang jarang disentuh.',
    educationTitle: 'Pendidikan',
    experienceTitle: 'Pengalaman',
    principlesTitle: 'Cara saya bekerja',
    ctaKicker: 'Kolaborasi',
    ctaTitle: 'Cocok untuk proyek seperti apa?',
    ctaBody:
      'Website usaha, aplikasi internal, sistem pencatatan, atau pendampingan akademik. Bila kebutuhan Anda belum jelas, kita mulai dari percakapan singkat.',
  },
  projects: {
    kicker: 'Proyek',
    title: 'Karya yang sudah dikerjakan',
    body: 'Setiap kartu membuka cerita lengkap: masalah, keputusan, dan teknologi yang dipakai.',
    filterLabel: 'Saring berdasarkan kategori',
    empty: 'Belum ada proyek di kategori ini.',
    emptyHint: 'Coba pilih kategori lain atau lihat semua proyek.',
    count: '{count} proyek',
  },
  projectDetail: {
    back: 'Kembali ke proyek',
    overview: 'Ringkasan',
    detail: 'Cerita proyek',
    nextSteps: 'Pengembangan selanjutnya',
    gallery: 'Tangkapan layar',
    links: 'Tautan',
    noLinks: 'Tautan demo dan kode belum tersedia untuk proyek ini.',
    next: 'Proyek berikutnya',
    ctaTitle: 'Butuh proyek serupa?',
    ctaBody:
      'Saya bisa membantu dari perencanaan sampai rilis. Ceritakan kebutuhan Anda, dan kita bahas lingkup serta tenggatnya.',
    notFoundTitle: 'Proyek tidak ditemukan',
    notFoundBody:
      'Proyek yang Anda cari mungkin sudah dipindahkan atau disembunyikan. Silakan kembali ke daftar proyek.',
  },
  services: {
    kicker: 'Layanan',
    title: 'Layanan',
    body: 'Harga di bawah adalah titik mulai. Nilai akhir tergantung lingkup, jumlah halaman atau fitur, dan tenggat.',
    ethicsTitle: 'Catatan etika',
    ethicsBody:
      'Layanan akademik di sini berupa pendampingan, penyuntingan, pembuatan template, dan bimbingan — bukan joki yang menggantikan pengerjaan tugas. Saya tidak meminta akun atau kata sandi kampus Anda.',
    orderCta: 'Pesan',
    waCta: 'WhatsApp',
    processKicker: 'Alur kerja',
    processTitle: 'Dari percakapan sampai serah terima',
    processBody: 'Lima langkah yang sama untuk setiap proyek, besar maupun kecil.',
    process: [
      {
        title: 'Konsultasi',
        body: 'Anda menjelaskan masalah dan hasil yang diinginkan. Saya bertanya sampai paham, tanpa biaya.',
      },
      {
        title: 'Penawaran',
        body: 'Saya kirim lingkup, harga, dan tenggat tertulis. Anda bisa menyetujui atau menyesuaikan.',
      },
      {
        title: 'Pengerjaan',
        body: 'Pekerjaan berjalan dengan pembaruan berkala. Anda bisa melihat kemajuan di setiap tahap.',
      },
      {
        title: 'Revisi',
        body: 'Dua putaran revisi dalam lingkup yang disepakati, sampai hasilnya sesuai.',
      },
      {
        title: 'Serah terima',
        body: 'Kode, aset, dan panduan penggunaan diserahkan. Pendampingan singkat setelah rilis disertakan.',
      },
    ],
    testimonialsTitle: 'Apa kata klien',
    faqKicker: 'FAQ',
    faqTitle: 'Pertanyaan umum',
    faqBody: 'Bila jawaban Anda belum ada di sini, tanyakan langsung lewat form atau WhatsApp.',
    formKicker: 'Form pesanan',
    formTitle: 'Pesan jasa',
    formBody: 'Isi form ini dan saya akan membalas lewat kontak yang Anda berikan.',
    notFoundCategory: 'Kategori layanan tidak ditemukan.',
  },
  contact: {
    kicker: 'Kontak',
    title: 'Mari bicara',
    body: 'Pilih jalur yang paling nyaman. Untuk hal cepat, WhatsApp biasanya paling praktis.',
    emailTitle: 'Email',
    emailBody: 'Untuk penawaran, dokumen, atau pertanyaan panjang.',
    waTitle: 'WhatsApp',
    waBody: 'Untuk percakapan cepat dan diskusi awal.',
    socialTitle: 'Media sosial',
    socialBody: 'Karya dan catatan terbaru.',
    formKicker: 'Form pesan',
    formTitle: 'Kirim pesan',
    formBody: 'Ceritakan kebutuhan Anda. Kolom bertanda * wajib diisi.',
    responseNote: 'Balasan dalam 1×24 jam pada hari kerja.',
  },
  form: {
    name: 'Nama',
    namePlaceholder: 'Nama lengkap Anda',
    contact: 'Kontak (WhatsApp atau email)',
    contactPlaceholder: '0812… atau nama@email.com',
    contactHint: 'Saya memakai kontak ini hanya untuk membalas pesanan Anda.',
    service: 'Jenis layanan',
    servicePlaceholder: 'Pilih layanan',
    description: 'Kebutuhan',
    descriptionPlaceholder:
      'Ceritakan proyek Anda: tujuan, siapa penggunanya, dan hal yang wajib ada.',
    descriptionHint: 'Minimal 20 karakter, maksimal 2.000 karakter.',
    deadline: 'Tenggat',
    deadlineHint: 'Boleh dikosongkan. Tanggal tidak boleh di masa lalu.',
    budget: 'Perkiraan anggaran (Rp)',
    budgetPlaceholder: 'Contoh: 1500000',
    ethics:
      'Saya memahami bahwa layanan akademik ini berupa pendampingan, penyuntingan, dan bimbingan — bukan joki yang menggantikan pengerjaan tugas saya.',
    submit: 'Kirim pesanan',
    submitting: 'Mengirim…',
    successTitle: 'Pesanan terkirim',
    successBody:
      'Terima kasih. Saya akan membalas lewat kontak yang Anda isi, biasanya dalam 1×24 jam pada hari kerja.',
    successAgain: 'Kirim pesanan lain',
    errorTitle: 'Pesanan gagal dikirim',
    errorBody:
      'Terjadi gangguan saat menyimpan pesanan. Silakan coba lagi, atau hubungi saya langsung lewat WhatsApp.',
    errorWa: 'Hubungi lewat WhatsApp',
    required: 'Kolom ini wajib diisi.',
    nameLength: 'Nama harus 2 sampai 80 karakter.',
    contactInvalid: 'Isi nomor WhatsApp yang valid atau alamat email.',
    descriptionLength: 'Kebutuhan harus 20 sampai 2.000 karakter.',
    serviceRequired: 'Pilih salah satu layanan.',
    deadlinePast: 'Tenggat tidak boleh di masa lalu.',
    budgetInvalid: 'Anggaran harus berupa angka tidak negatif.',
    ethicsRequired: 'Centang persetujuan etika untuk melanjutkan.',
    captchaRequired: 'Selesaikan verifikasi keamanan terlebih dahulu.',
    rateLimited: 'Terlalu banyak percobaan. Coba lagi beberapa menit lagi.',
    privacyNote: 'Data hanya dipakai untuk membalas pesanan Anda.',
    privacyLink: 'Kebijakan Privasi',
    charCount: '{count}/2000',
    optional: 'opsional',
  },
  footer: {
    tagline: 'Pengembang web & mobile, dan pendamping akademik.',
    navTitle: 'Halaman',
    socialTitle: 'Tautan',
    legalTitle: 'Legal',
    privacy: 'Kebijakan Privasi',
    rights: 'Seluruh hak cipta dilindungi.',
    builtWith: 'Dibangun dengan Next.js dan Tailwind CSS.',
    backToTop: 'Kembali ke atas',
    availability: 'Terbuka untuk proyek baru',
  },
  privacy: {
    kicker: 'Legal',
    title: 'Kebijakan Privasi',
    updated: 'Terakhir diperbarui: 22 November 2026',
    intro:
      'Halaman ini menjelaskan data apa yang dikumpulkan situs ini, mengapa, dan bagaimana data itu disimpan. Situs ini dikelola oleh Muhammad Farhan sebagai pengelola data.',
    sections: [
      {
        heading: 'Data yang dikumpulkan',
        body: 'Saat Anda mengirim form pesanan, saya menerima nama, kontak (nomor WhatsApp atau email), jenis layanan, deskripsi kebutuhan, tenggat, perkiraan anggaran, dan bahasa yang Anda pakai. Tidak ada data lain yang diminta.',
      },
      {
        heading: 'Tujuan penggunaan',
        body: 'Data tersebut hanya dipakai untuk membalas dan menindaklanjuti pesanan Anda: mendiskusikan lingkup, memberi penawaran, dan berkomunikasi selama pengerjaan. Data tidak dijual dan tidak dibagikan untuk pemasaran.',
      },
      {
        heading: 'Penyimpanan dan akses',
        body: 'Pesanan disimpan di basis data dengan akses terbatas pada pengelola. Tabel pesanan tidak dapat dibaca oleh pengunjung situs. Kunci akses hanya tersimpan di lingkungan server, bukan di peramban.',
      },
      {
        heading: 'Masa simpan',
        body: 'Pesanan yang sudah selesai atau tidak ditanggapi dihapus atau dianonimkan setelah 12 bulan. Anda dapat meminta penghapusan lebih awal lewat kontak di halaman Kontak.',
      },
      {
        heading: 'Layanan pihak ketiga',
        body: 'Situs ini dapat memakai penyedia hosting, basis data, pengiriman email, dan verifikasi captcha. Masing-masing hanya menerima data seperlunya untuk menjalankan fungsinya. Bila analitik dipakai, dipilih yang tidak memakai cookie pelacak.',
      },
      {
        heading: 'Layanan akademik',
        body: 'Saya tidak meminta dan tidak menyimpan dokumen tugas, akun, atau kata sandi kampus. Mohon jangan mengirimkan kredensial dalam bentuk apa pun.',
      },
      {
        heading: 'Hak Anda',
        body: 'Anda berhak meminta salinan, koreksi, atau penghapusan data pesanan Anda. Kirim permintaan ke alamat email yang tercantum di halaman Kontak, dan saya akan menindaklanjutinya.',
      },
      {
        heading: 'Perubahan kebijakan',
        body: 'Bila kebijakan ini berubah, tanggal pembaruan di atas akan diubah. Perubahan besar akan diumumkan di halaman ini.',
      },
    ],
  },
  notFound: {
    title: 'Halaman tidak ditemukan',
    body: 'Alamat yang Anda buka tidak tersedia. Mungkin salah ketik, atau halamannya sudah dipindahkan.',
    home: 'Kembali ke beranda',
    projects: 'Lihat proyek',
  },
  wa: {
    generic:
      'Halo Farhan, saya menemukan portofolio Anda dan ingin bertanya tentang layanan yang tersedia.',
    service:
      'Halo Farhan, saya tertarik dengan layanan "{service}". Boleh dibahas lebih lanjut?',
  },
};

const en: typeof id = {
  meta: {
    home: {
      title: 'Muhammad Farhan — Web & Mobile Developer',
      description:
        'Portfolio and services of Muhammad Farhan: websites, mobile apps, record-keeping systems, and academic mentoring for small businesses and students.',
    },
    about: {
      title: 'About — Muhammad Farhan',
      description:
        'Profile, skills, education, and experience of Muhammad Farhan, a web and mobile developer.',
    },
    projects: {
      title: 'Projects — Muhammad Farhan',
      description:
        'A collection of web, mobile, and other projects by Muhammad Farhan, with the technologies used.',
    },
    services: {
      title: 'Services — Muhammad Farhan',
      description:
        'Website development, mobile apps, record-keeping systems, and academic mentoring with starting prices.',
    },
    contact: {
      title: 'Contact — Muhammad Farhan',
      description:
        'Reach Muhammad Farhan by email, WhatsApp, or the message form to discuss your project.',
    },
    privacy: {
      title: 'Privacy Policy — Muhammad Farhan',
      description:
        'How the data you submit through the order form is collected, used, and stored.',
    },
    notFound: {
      title: 'Page not found — Muhammad Farhan',
      description: 'The page you are looking for is unavailable.',
    },
  },
  nav: {
    projects: 'Projects',
    services: 'Services',
    about: 'About',
    contact: 'Contact',
    order: 'Order',
    menu: 'Menu',
    close: 'Close',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    skip: 'Skip to main content',
    switchTo: 'Switch to Indonesian',
    language: 'Language',
  },
  common: {
    all: 'All',
    web: 'Web',
    mobile: 'Mobile',
    other: 'Other',
    order: 'Order',
    orderService: 'Order service',
    viewProjects: 'View projects',
    viewAllProjects: 'View all projects',
    viewProject: 'View project',
    backToProjects: 'Back to projects',
    demo: 'View demo',
    repo: 'View code',
    video: 'Watch demo video',
    priceFrom: 'Starting from',
    estimate: 'Estimate',
    days: 'days',
    year: 'Year',
    role: 'Role',
    tech: 'Tech stack',
    external: 'opens in a new tab',
    featured: 'Featured',
    availability: 'Availability',
    location: 'Location',
    email: 'Email',
    whatsapp: 'WhatsApp',
    social: 'Social media',
    readMore: 'Read more',
    scroll: 'Scroll',
  },
  home: {
    welcome: 'Welcome to my portfolio',
    featuredKicker: 'Featured work',
    featuredTitle: 'Selected work',
    featuredBody:
      'Five projects that best show how I work: from web apps for small businesses to mobile apps and academic templates.',
    servicesKicker: 'Services',
    servicesTitle: 'Two ways I help',
    servicesBody:
      'One for businesses that need a digital presence, one for students who need guidance. Both are held to the same standard.',
    testimonialsKicker: 'Testimonials',
    testimonialsTitle: 'What they say',
    testimonialsBody: 'Curated reviews from clients and students.',
    ctaKicker: 'Let us begin',
    ctaTitle: 'Got a project in mind?',
    ctaBody:
      'Tell me what you need through the form or WhatsApp. I reply within 24 hours on weekdays with an estimate and timeline.',
    stats: [
      { value: '6', label: 'projects delivered' },
      { value: '2', label: 'service categories' },
      { value: '24 h', label: 'response time' },
    ],
  },
  about: {
    kicker: 'About',
    title: 'I build useful things, then explain them simply.',
    photoAlt: 'Black and white portrait of Muhammad Farhan',
    skillsTitle: 'Skills',
    skillsBody: 'Tools I use day to day, not a long list I rarely touch.',
    educationTitle: 'Education',
    experienceTitle: 'Experience',
    principlesTitle: 'How I work',
    ctaKicker: 'Collaboration',
    ctaTitle: 'What kind of projects fit?',
    ctaBody:
      'Business websites, internal apps, record-keeping systems, or academic mentoring. If your needs are not clear yet, we start with a short conversation.',
  },
  projects: {
    kicker: 'Projects',
    title: 'Work already delivered',
    body: 'Each card opens the full story: the problem, the decisions, and the technology used.',
    filterLabel: 'Filter by category',
    empty: 'No projects in this category yet.',
    emptyHint: 'Try another category or view all projects.',
    count: '{count} projects',
  },
  projectDetail: {
    back: 'Back to projects',
    overview: 'Overview',
    detail: 'Project story',
    nextSteps: 'Next steps',
    gallery: 'Screenshots',
    links: 'Links',
    noLinks: 'Demo and code links are not available for this project yet.',
    next: 'Next project',
    ctaTitle: 'Need something similar?',
    ctaBody:
      'I can help from planning through release. Tell me what you need and we will agree on scope and timeline.',
    notFoundTitle: 'Project not found',
    notFoundBody:
      'The project you are looking for may have moved or been hidden. Please return to the project list.',
  },
  services: {
    kicker: 'Services',
    title: 'Services',
    body: 'The prices below are starting points. The final quote depends on scope, number of pages or features, and deadline.',
    ethicsTitle: 'A note on ethics',
    ethicsBody:
      'Academic services here are mentoring, editing, template creation, and tutoring — not ghostwriting that replaces your work. I never ask for your campus account or password.',
    orderCta: 'Order',
    waCta: 'WhatsApp',
    processKicker: 'Process',
    processTitle: 'From conversation to handover',
    processBody: 'The same five steps for every project, big or small.',
    process: [
      {
        title: 'Consultation',
        body: 'You describe the problem and the outcome you want. I ask questions until I understand, at no cost.',
      },
      {
        title: 'Proposal',
        body: 'I send scope, price, and deadline in writing. You can approve it or adjust it.',
      },
      {
        title: 'Build',
        body: 'Work proceeds with regular updates. You can see progress at every stage.',
      },
      {
        title: 'Revision',
        body: 'Two revision rounds within the agreed scope, until the result fits.',
      },
      {
        title: 'Handover',
        body: 'Code, assets, and a usage guide are handed over. A short post-release support period is included.',
      },
    ],
    testimonialsTitle: 'What clients say',
    faqKicker: 'FAQ',
    faqTitle: 'Common questions',
    faqBody: 'If your answer is not here, ask directly through the form or WhatsApp.',
    formKicker: 'Order form',
    formTitle: 'Order a service',
    formBody: 'Fill in this form and I will reply through the contact you provide.',
    notFoundCategory: 'Service category not found.',
  },
  contact: {
    kicker: 'Contact',
    title: 'Let us talk',
    body: 'Pick whichever channel is easiest. For quick questions, WhatsApp is usually the most practical.',
    emailTitle: 'Email',
    emailBody: 'For proposals, documents, or longer questions.',
    waTitle: 'WhatsApp',
    waBody: 'For quick conversations and an initial discussion.',
    socialTitle: 'Social media',
    socialBody: 'Latest work and notes.',
    formKicker: 'Message form',
    formTitle: 'Send a message',
    formBody: 'Tell me what you need. Fields marked * are required.',
    responseNote: 'Replies within 24 hours on weekdays.',
  },
  form: {
    name: 'Name',
    namePlaceholder: 'Your full name',
    contact: 'Contact (WhatsApp or email)',
    contactPlaceholder: '0812… or name@email.com',
    contactHint: 'I use this contact only to reply to your order.',
    service: 'Service type',
    servicePlaceholder: 'Choose a service',
    description: 'Requirements',
    descriptionPlaceholder:
      'Tell me about the project: the goal, who uses it, and what must be included.',
    descriptionHint: 'Minimum 20 characters, maximum 2,000 characters.',
    deadline: 'Deadline',
    deadlineHint: 'Optional. The date cannot be in the past.',
    budget: 'Estimated budget (IDR)',
    budgetPlaceholder: 'Example: 1500000',
    ethics:
      'I understand that this academic service is mentoring, editing, and guidance — not ghostwriting that replaces my own work.',
    submit: 'Send order',
    submitting: 'Sending…',
    successTitle: 'Order sent',
    successBody:
      'Thank you. I will reply through the contact you provided, usually within 24 hours on weekdays.',
    successAgain: 'Send another order',
    errorTitle: 'Could not send the order',
    errorBody:
      'Something went wrong while saving your order. Please try again, or reach me directly on WhatsApp.',
    errorWa: 'Contact via WhatsApp',
    required: 'This field is required.',
    nameLength: 'Name must be between 2 and 80 characters.',
    contactInvalid: 'Enter a valid WhatsApp number or email address.',
    descriptionLength: 'Requirements must be between 20 and 2,000 characters.',
    serviceRequired: 'Choose one of the services.',
    deadlinePast: 'The deadline cannot be in the past.',
    budgetInvalid: 'Budget must be a non-negative number.',
    ethicsRequired: 'Tick the ethics consent to continue.',
    captchaRequired: 'Complete the security check first.',
    rateLimited: 'Too many attempts. Please try again in a few minutes.',
    privacyNote: 'Your data is used only to reply to your order.',
    privacyLink: 'Privacy Policy',
    charCount: '{count}/2000',
    optional: 'optional',
  },
  footer: {
    tagline: 'Web & mobile developer, and academic mentor.',
    navTitle: 'Pages',
    socialTitle: 'Links',
    legalTitle: 'Legal',
    privacy: 'Privacy Policy',
    rights: 'All rights reserved.',
    builtWith: 'Built with Next.js and Tailwind CSS.',
    backToTop: 'Back to top',
    availability: 'Open for new projects',
  },
  privacy: {
    kicker: 'Legal',
    title: 'Privacy Policy',
    updated: 'Last updated: 22 November 2026',
    intro:
      'This page explains what data this site collects, why, and how it is stored. The site is managed by Muhammad Farhan as the data controller.',
    sections: [
      {
        heading: 'Data collected',
        body: 'When you submit the order form, I receive your name, contact (WhatsApp number or email), service type, requirements description, deadline, estimated budget, and the language you used. No other data is requested.',
      },
      {
        heading: 'Purpose of use',
        body: 'This data is used only to reply to and follow up on your order: discussing scope, sending a quote, and communicating during the work. It is never sold or shared for marketing.',
      },
      {
        heading: 'Storage and access',
        body: 'Orders are stored in a database with access limited to the site owner. The orders table cannot be read by site visitors. Access keys live only in the server environment, never in the browser.',
      },
      {
        heading: 'Retention',
        body: 'Orders that are completed or left unanswered are deleted or anonymised after 12 months. You may request earlier deletion through the contact details on the Contact page.',
      },
      {
        heading: 'Third-party services',
        body: 'This site may use hosting, database, email delivery, and captcha providers. Each receives only the data needed to perform its function. If analytics are used, a cookieless option is chosen.',
      },
      {
        heading: 'Academic services',
        body: 'I do not request or store assignment documents, campus accounts, or passwords. Please do not send credentials in any form.',
      },
      {
        heading: 'Your rights',
        body: 'You have the right to request a copy, correction, or deletion of your order data. Send a request to the email address listed on the Contact page and I will follow up.',
      },
      {
        heading: 'Policy changes',
        body: 'If this policy changes, the update date above will change. Significant changes will be announced on this page.',
      },
    ],
  },
  notFound: {
    title: 'Page not found',
    body: 'The address you opened is unavailable. It may be a typo, or the page has moved.',
    home: 'Back to home',
    projects: 'View projects',
  },
  wa: {
    generic:
      'Hi Farhan, I found your portfolio and would like to ask about the services you offer.',
    service:
      'Hi Farhan, I am interested in the "{service}" service. Could we discuss it further?',
  },
};

export const dictionaries = { id, en } satisfies Record<Locale, typeof id>;

export type Dictionary = typeof id;

export const getDictionary = (locale: Locale): Dictionary => dictionaries[locale];

/** Isi teks terjemahan; bila kosong, pakai versi Indonesia (UC-07 alur 2a). */
export function localize(
  locale: Locale,
  value: { id: string; en?: string } | string,
): string {
  if (typeof value === 'string') return value;
  if (locale === 'en' && value.en?.trim()) return value.en;
  return value.id;
}

export function interpolate(
  template: string,
  values: Record<string, string | number>,
): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) =>
    String(values[key] ?? `{${key}}`),
  );
}
