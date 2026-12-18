import type { LanguageCode, ProjectCategory, AnnouncementCategory } from '../types/portal';

export interface LanguageMeta {
  code: LanguageCode;
  nativeName: string;
  shortLabel: string;
}

export const LANGUAGES: LanguageMeta[] = [
  { code: 'tr', nativeName: 'Türkçe', shortLabel: 'TR' },
  { code: 'en', nativeName: 'English', shortLabel: 'EN' },
  { code: 'de', nativeName: 'Deutsch', shortLabel: 'DE' },
  { code: 'fr', nativeName: 'Français', shortLabel: 'FR' },
  { code: 'es', nativeName: 'Español', shortLabel: 'ES' },
  { code: 'it', nativeName: 'Italiano', shortLabel: 'IT' },
  { code: 'pl', nativeName: 'Polski', shortLabel: 'PL' },
];

export interface LocalizedProjectCopy {
  title: string;
  summary: string;
  detail: string;
  outcomes: string[];
  programLabel: string;
}

export interface LocalizedAnnouncementCopy {
  title: string;
  body: string;
}

export interface TranslationPack {
  schoolShort: string;
  schoolFull: string;
  portalBadge: string;
  nav: {
    home: string;
    capacity: string;
    projects: string;
    media: string;
    announcements: string;
    contact: string;
    admin: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    stats: { value: string; label: string }[];
    globeHint: string;
  };
  capacity: {
    eyebrow: string;
    title: string;
    lead: string;
    p1: string;
    p2: string;
    addressLabel: string;
    addressValue: string;
    pillars: { title: string; desc: string }[];
  };
  projects: {
    eyebrow: string;
    title: string;
    subtitle: string;
    filters: Record<'all' | ProjectCategory, string>;
    categories: Record<ProjectCategory, string>;
    viewDetails: string;
    close: string;
    outcomesHeading: string;
    contactCta: string;
    emptyState: string;
    items: Record<string, LocalizedProjectCopy>;
  };
  media: {
    eyebrow: string;
    title: string;
    subtitle: string;
    playLabel: string;
    openLinkLabel: string;
    noLinkHint: string;
    socialEyebrow: string;
    socialTitle: string;
    socialSubtitle: string;
  };
  whyUs: {
    eyebrow: string;
    title: string;
    subtitle: string;
    advantages: { index: string; title: string; desc: string }[];
    formTitle: string;
    formSubtitle: string;
    fields: {
      institutionName: string;
      institutionPlaceholder: string;
      country: string;
      countryPlaceholder: string;
      oidCode: string;
      oidPlaceholder: string;
      projectType: string;
      contactEmail: string;
      emailPlaceholder: string;
      message: string;
      messagePlaceholder: string;
      submit: string;
      submitting: string;
    };
    projectTypeOther: string;
    validationError: string;
    successTitle: string;
    successBody: string;
    sendAnother: string;
    submitError: string;
  };
  announcements: {
    eyebrow: string;
    title: string;
    subtitle: string;
    publishedLabel: string;
    deadlineLabel: string;
    pinnedLabel: string;
    categories: Record<AnnouncementCategory, string>;
    scheduleTitle: string;
    schedule: { date: string; step: string }[];
    criteriaTitle: string;
    criteriaSubtitle: string;
    criteria: { label: string; weight: string; detail: string }[];
    items: Record<string, LocalizedAnnouncementCopy>;
  };
  footer: {
    aboutLine: string;
    contactTitle: string;
    linksTitle: string;
    address: string;
    phoneLabel: string;
    emailLabel: string;
    hoursLabel: string;
    hoursValue: string;
    euDisclaimer: string;
    copyright: string;
  };
}

const tr: TranslationPack = {
  schoolShort: 'İl Genel Meclisi Ortaokulu',
  schoolFull: 'Ankara Çankaya İl Genel Meclisi Ortaokulu',
  portalBadge: 'Erasmus+ Proje Tanıtım Sayfası',
  nav: {
    home: 'Ana Sayfa',
    capacity: 'Biz Kimiz?',
    projects: 'Proje Kapsamı',
    media: 'Şarkılar & Medya',
    announcements: 'Duyurular',
    contact: 'İletişim',
    admin: 'Yönetim',
  },
  hero: {
    eyebrow: 'Ankara · Çankaya · Erasmus+ Öğrenci ve Öğretmen Hareketliliği',
    title: 'Projemiz, Şarkılarımız ve Avrupa’ya Uzanan Okul Hikayemiz',
    subtitle:
      'Ankara Çankaya İl Genel Meclisi Ortaokulu olarak kim olduğumuzu, proje kapsamımızı, “Hadi Tap Tap Yap” şarkımızı ve sosyal medya içeriklerimizi paylaşıyoruz. Yurt dışı hareketlilikte bizi kabul edecek Avrupa okullarına hazırız.',
    ctaPrimary: 'Projelerimizi İncele',
    ctaSecondary: 'Şarkılar & Sosyal Medya',
    stats: [
      { value: '4', label: 'Ana Proje & Okul İçi Uygulama' },
      { value: '7–8', label: 'Sınıf Düzeyi Atölye Katılımı' },
      { value: '7 Dil', label: 'Avrupa Okulları İçin Çok Dilli Tanıtım' },
      { value: 'Çankaya', label: 'Ankara’dan Avrupa’ya Hareketlilik' },
    ],
    globeHint: 'Küreyi sürükleyerek döndürebilirsiniz · Ankara → Avrupa rotaları',
  },
  capacity: {
    eyebrow: 'Biz Kimiz?',
    title: 'Projeleriyle Üreten, Avrupa’ya Gitmeye Hazır Bir Ortaokul',
    lead:
      'Harbiye Mah. Nakış Sk. No:15 Çankaya/Ankara adresindeki okulumuz; öğrencilerini yabancı dil, psikososyal iyi oluş, yaratıcı drama ve dijital farkındalık alanlarında yetiştiren bir devlet ortaokuludur.',
    p1:
      'Bu sayfa bir şirket veya ortak toplama platformu değildir. Yurt dışı hareketliliğe çıkacak öğrencilerimizin ve öğretmenlerimizin emeğini, proje içeriklerimizi, şarkılarımızı ve okul kültürümüzü şeffaf biçimde tanıtmak için hazırlanmıştır.',
    p2:
      'Avrupa’daki ev sahibi okulların bizi daha yakından tanıması, sınıf içi uygulamalarımızı ve disiplinli çalışma yaklaşımımızı görmesi bizim için en büyük gururdur.',
    addressLabel: 'Okul Adresimiz',
    addressValue: 'Harbiye Mah. Nakış Sk. No:15 Çankaya / Ankara',
    pillars: [
      {
        title: 'Kapsayıcı & Sıcak Okul Kültürü',
        desc: 'Her öğrencinin kendini güvenle ifade ettiği, fırsat eşitliği ve empatiyi önceleyen bir ortam.',
      },
      {
        title: 'Özgün Atölyeler & Şarkı Üretimi',
        desc: 'Ritim, yaratıcı drama, sınav kaygısı desteği ve dijital farkındalığı sınıf içinde uyguluyoruz.',
      },
      {
        title: 'Hazır & Sorumlu Hareketlilik Ekibi',
        desc: 'Seçme sınavından geçen, kültürel temsile ve öğrenmeye açık öğrenci ve öğretmen kadrosu.',
      },
    ],
  },
  projects: {
    eyebrow: 'Proje Kapsamımız',
    title: 'Erasmus+ Çalışmalarımız ve Okul İçi Uygulamalar',
    subtitle:
      'Okulumuzda aktif olarak yürüttüğümüz dört ana çalışma alanını inceleyebilir, her birinin çıktıları ve sınıf içi hedeflerini görebilirsiniz.',
    filters: {
      all: 'Tümü',
      digital: 'Dijital Farkındalık',
      wellbeing: 'Psikososyal Destek',
      drama: 'Yaratıcı Drama',
      mobility: 'Hareketlilik & Akreditasyon',
    },
    categories: {
      digital: 'Dijital Farkındalık',
      wellbeing: 'Psikososyal Destek',
      drama: 'Yaratıcı Drama',
      mobility: 'Hareketlilik & Akreditasyon',
    },
    viewDetails: 'Kapsamı Gör',
    close: 'Kapat',
    outcomesHeading: 'Neler Yapıyoruz / Temel Çıktılar',
    contactCta: 'Ev Sahibi Okul İletişim',
    emptyState: 'Bu kategoride henüz içerik bulunmuyor.',
    items: {
      tap_tap: {
        title: '“Hadi Tap Tap Yap” (Let’s Tap Tap)',
        summary:
          'Dijital farkındalık, ritim, şarkı ve psikolojik sağlamlık odaklı uluslararası proje çalışmalarımız.',
        detail:
          '“Hadi Tap Tap Yap” projesi, ortaokul öğrencilerinin dijital çağda odaklanma, ritim duygusu ve duygusal dayanıklılık becerilerini güçlendirmeyi amaçlar. Şarkımız, sınıf içi ritim uygulamalarımız ve sosyal medya tanıtım içeriklerimizle projeyi görünür kılıyoruz.',
        outcomes: [
          'Bilinçli teknoloji kullanımı ve dijital denge farkındalığı',
          '“Hadi Tap Tap Yap” özgün proje şarkısı ve ritim etkinlikleri',
          'Çok dilli tanıtım içerikleri ve sosyal medya paylaşımları',
        ],
        programLabel: 'KA210-SCH · Proje Tanıtımı',
      },
      exam_support: {
        title: 'Sınav Kaygısı ve Psikososyal Destek',
        summary:
          'Uzman öğretmenlerimiz rehberliğinde 8. sınıf öğrencilerine yönelik sınıf içi destek ve iyi oluş modülleri.',
        detail:
          '8. sınıf sınav sürecindeki öğrencilerimizin akademik motivasyonlarını korurken kaygı düzeylerini sağlıklı biçimde yönetmelerini sağlayan yapılandırılmış okul destek çalışmasıdır.',
        outcomes: [
          'Haftalık zaman yönetimi ve kaygı düzenleme oturumları',
          'Rehberlik, branş öğretmeni ve veli işbirliği',
          'Sınıf içi olumlu iklim ve akran dayanışması',
        ],
        programLabel: 'İyi Uygulama · 8. Sınıf',
      },
      tapping_drama: {
        title: 'Tapping Drama ile Yaratıcı Öğrenme',
        summary:
          '7. sınıf öğrencileriyle yürütülen, yaratıcı drama ve duygu düzenlemeyi birleştiren atölyeler.',
        detail:
          'Drama tekniklerini duygu düzenleme ve tapping farkındalığıyla buluşturan atölyelerimizde öğrencilerimiz kendilerini güvenle ifade etmeyi, empati kurmayı ve grup içinde üretmeyi deneyimler.',
        outcomes: [
          'İfade gücü, özgüven ve empati becerilerinde gelişim',
          'Uygulanabilir yaratıcı drama etkinlik planları',
          'Okul içi gösterim ve tanıtım videoları',
        ],
        programLabel: 'Atölye Programı · 7. Sınıf',
      },
      accreditation: {
        title: 'Erasmus+ Akreditasyon ve Hareketlilik',
        summary:
          'Avrupa okullarında gerçekleştirilecek öğrenci/öğretmen hareketlilikleri ve işbaşı gözlem hazırlıkları.',
        detail:
          'Yurt dışına giderek Avrupa eğitim ortamlarını yerinde gözlemlemeye, öğrencilerimize kültürlerarası deneyim kazandırmaya ve ülkemizi en iyi şekilde temsil etmeye hazırlanıyoruz.',
        outcomes: [
          'Şeffaf İngilizce seçme sınavı ile belirlenen öğrenci grubu',
          'Öğretmenler için işbaşı gözlem (job shadowing) hedefleri',
          'Dönüşte okul çapında yaygınlaştırma etkinlikleri',
        ],
        programLabel: 'KA121-SCH · Hareketlilik Hazırlığı',
      },
    },
  },
  media: {
    eyebrow: 'Şarkılarımız, Videolarımız & Sosyal Medya',
    title: 'Proje Sesleri ve Tanıtım İçerikleri',
    subtitle:
      'Çalışmalarımızı yalnızca metinlerle değil; ürettiğimiz proje şarkısı, atölye kayıtları ve sosyal medya kanallarımızla paylaşıyoruz. Gerçek bağlantı ve medya adresleri yönetim panelinden güncellenebilir.',
    playLabel: 'Önizlemeyi Dinle',
    openLinkLabel: 'Bağlantıyı Aç',
    noLinkHint: 'Demo ritim önizlemesi aktif · Gerçek video/şarkı linki yönetim panelinden eklenebilir.',
    socialEyebrow: 'Takip Edin & İnceleyin',
    socialTitle: 'Sosyal Medya ve Paylaşım Kanallarımız',
    socialSubtitle:
      'Okulumuzdaki etkinlikler, provalar ve hareketlilik güncellemelerini resmi kanallarımızdan paylaşacağız.',
  },
  whyUs: {
    eyebrow: 'Ev Sahibi Okullar İçin',
    title: 'Yurt Dışına Çıkarken Neyi Temsil Ediyoruz?',
    subtitle:
      'Öğrencilerimizi ve öğretmenlerimizi ağırlamayı düşünen Avrupa okulları için dört temel özelliğimiz ve doğrudan iletişim kutumuz.',
    advantages: [
      {
        index: '01',
        title: 'Üretken & Hazırlıklı Ekip',
        desc: 'Proje şarkısından drama atölyesine kadar somut içerik üreten, zamanında hareket eden disiplinli okul ekibi.',
      },
      {
        index: '02',
        title: 'Adil ve Şeffaf Seçim',
        desc: 'Katılacak öğrencilerimizi açık yazılı-sözlü İngilizce sınavı ve ilan edilmiş puan kriterleriyle belirliyoruz.',
      },
      {
        index: '03',
        title: 'Aktif Dijital & Dil Becerisi',
        desc: 'İngilizce iletişim kurmaya istekli, eTwinning ve dijital araçları etkin kullanan öğrenciler ve öğretmenler.',
      },
      {
        index: '04',
        title: 'Ankara’dan Kültür Elçiliği',
        desc: 'Türkiye’nin başkentinden Avrupa sınıflarına saygılı, meraklı ve paylaşımcı bir kültürel temsil.',
      },
    ],
    formTitle: 'Ev Sahibi Okul İletişim Mesajı',
    formSubtitle:
      'Okulumuzu ve projemizi inceleyen, hareketlilik kapsamında bizimle iletişime geçmek veya davet bilginizi paylaşmak isteyen yurt dışı okulları buradan mesaj bırakabilir.',
    fields: {
      institutionName: 'Okul / Kurum Adı',
      institutionPlaceholder: 'Örn: Scuola / Gymnasium / School...',
      country: 'Ülke / Şehir',
      countryPlaceholder: 'Örn: İtalya, Almanya, Polonya...',
      oidCode: 'OID Kodu (Varsa)',
      oidPlaceholder: 'Örn: E10234567',
      projectType: 'İlgili Program',
      contactEmail: 'İletişim E-postası',
      emailPlaceholder: 'info@school.edu',
      message: 'Mesajınız',
      messagePlaceholder: 'Hareketlilik dönemi, sınıf düzeyi veya davet bilginizi kısaca paylaşabilirsiniz...',
      submit: 'Mesajı İlet',
      submitting: 'Gönderiliyor...',
    },
    projectTypeOther: 'Genel İletişim / Davet',
    validationError: 'Lütfen zorunlu alanları geçerli bilgilerle doldurun.',
    successTitle: 'Mesajınız Ulaştı',
    successBody:
      'İlginiz için teşekkür ederiz. Mesajınız okul koordinatörlüğümüze kaydedildi; e-posta adresiniz üzerinden dönüş yapılacaktır.',
    sendAnother: 'Yeni Mesaj Gönder',
    submitError: 'Bağlantı sırasında bir sorun oluştu. Lütfen tekrar deneyin.',
  },
  announcements: {
    eyebrow: 'Duyurular & Sınav Süreci',
    title: 'Güncel Duyurular ve İngilizce Seçme Takvimi',
    subtitle:
      'Yurt dışı hareketlilik öncesinde uyguladığımız öğrenci seçme takvimi ve objektif puanlama kriterlerimiz herkesin erişimine açıktır.',
    publishedLabel: 'Yayın',
    deadlineLabel: 'Son Tarih / Sınav',
    pinnedLabel: 'Öne Çıkan',
    categories: {
      exam: 'Seçme Sınavı',
      mobility: 'Hareketlilik',
      result: 'Sonuçlar',
      general: 'Duyuru',
    },
    scheduleTitle: 'Değerlendirme Takvimi',
    schedule: [
      { date: '02 – 20 Mart 2026', step: 'Öğrenci Ön Başvuruları ve Veli İzin Belgeleri' },
      { date: '27 Mart 2026', step: 'İngilizce Yazılı Değerlendirme Sınavı' },
      { date: '01 – 03 Nisan 2026', step: 'İngilizce Sözlü İletişim Mülakatları' },
      { date: '08 Nisan 2026', step: 'Asil ve Yedek Öğrenci Listelerinin İlanı' },
    ],
    criteriaTitle: 'Şeffaf Puanlama (100 Puan)',
    criteriaSubtitle: 'Okul komisyonu tarafından nesnel olarak hesaplanır:',
    criteria: [
      { label: 'İngilizce Yazılı Sınav', weight: '40 Puan', detail: 'Okuduğunu anlama, temel dil bilgisi ve yazılı ifade.' },
      { label: 'İngilizce Sözlü Mülakat', weight: '30 Puan', detail: 'Kültürlerarası iletişim istekliliği ve konuşma akıcılığı.' },
      { label: 'Akademik Başarı & Disiplin', weight: '15 Puan', detail: 'Genel not ortalaması ve örnek okul içi davranış.' },
      { label: 'Proje Emeği & Kapsayıcılık', weight: '15 Puan', detail: 'Proje şarkısı/atölye katılımı ve fırsat eşitliği.' },
    ],
    items: {
      english_exam_2026: {
        title: 'Erasmus+ Yurt Dışı Öğrenci Hareketliliği İngilizce Seçme Sınavı',
        body:
          '2025–2026 eğitim-öğretim yılında yurt dışına gidecek öğrenci grubumuzu belirlemek üzere düzenlenecek yazılı ve sözlü İngilizce değerlendirme sınavı başvuruları başlamıştır.',
      },
      partner_call_2026: {
        title: 'Yurt Dışı Hareketlilik Hazırlık ve Tanıtım Dosyası Güncellendi',
        body:
          'Avrupa’da öğrencilerimizi ve öğretmenlerimizi ağırlayacak ev sahibi okullara sunulmak üzere; proje kapsamımız, şarkılarımız, atölye çıktılarımız ve okul profilimiz tek bir çatı altında derlenmiştir.',
      },
    },
  },
  footer: {
    aboutLine:
      'Ankara Çankaya İl Genel Meclisi Ortaokulu — Erasmus+ proje kapsamı, özgün içerikler, şarkılar ve yurt dışı hareketlilik tanıtım sayfası.',
    contactTitle: 'Okul İletişim',
    linksTitle: 'Sayfa Bölümleri',
    address: 'Harbiye Mah. Nakış Sk. No:15 Çankaya / Ankara, Türkiye',
    phoneLabel: 'Telefon',
    emailLabel: 'E-posta',
    hoursLabel: 'Çalışma Saatleri',
    hoursValue: 'Pazartesi – Cuma, 08:30 – 17:00',
    euDisclaimer:
      'Avrupa Birliği tarafından finanse edilmektedir. Ancak burada ifade edilen görüş ve düşünceler yalnızca yazar(lar)a aittir ve Avrupa Birliği\'nin veya Türkiye Ulusal Ajansı\'nın görüşlerini yansıtmak zorunda değildir.',
    copyright: '© 2026 Ankara Çankaya İl Genel Meclisi Ortaokulu.',
  },
};

const en: TranslationPack = {
  schoolShort: 'İl Genel Meclisi Middle School',
  schoolFull: 'Ankara Çankaya İl Genel Meclisi Middle School',
  portalBadge: 'Erasmus+ Project Showcase',
  nav: {
    home: 'Home',
    capacity: 'Who We Are',
    projects: 'Project Scope',
    media: 'Songs & Media',
    announcements: 'Announcements',
    contact: 'Contact',
    admin: 'Admin',
  },
  hero: {
    eyebrow: 'Ankara · Çankaya · Erasmus+ Student & Teacher Mobility',
    title: 'Our Project, Our Songs, and Our School Story Heading to Europe',
    subtitle:
      'We are Ankara Çankaya İl Genel Meclisi Middle School. This showcase presents who we are, our project scope, our “Let’s Tap Tap” song, and our social media channels as we prepare for mobility abroad with welcoming European host schools.',
    ctaPrimary: 'Explore Project Scope',
    ctaSecondary: 'Songs & Social Media',
    stats: [
      { value: '4', label: 'Core Project Areas & School Practices' },
      { value: 'Grades 7–8', label: 'Active Student Workshop Cohorts' },
      { value: '7 Languages', label: 'Multilingual Host-School Presentation' },
      { value: 'Çankaya', label: 'Preparing Mobility from Ankara' },
    ],
    globeHint: 'Drag to rotate the globe · Ankara → European destinations',
  },
  capacity: {
    eyebrow: 'Who We Are',
    title: 'A Public Middle School Ready to Learn and Represent Türkiye Abroad',
    lead:
      'Situated at Harbiye Mah. Nakış Sk. No:15 Çankaya/Ankara, our school nurtures learners across foreign languages, psychosocial wellbeing, creative drama, and digital awareness.',
    p1:
      'This is not a corporate site or a recruitment agency. It is our authentic project showcase—introducing our students’ and teachers’ work, our songs, and our school culture directly to European host schools that may welcome our team.',
    p2:
      'We value transparency, inclusion, and genuine educational exchange during every stage of our mobility journey.',
    addressLabel: 'School Address',
    addressValue: 'Harbiye Mah. Nakış Sk. No:15 Çankaya / Ankara, Türkiye',
    pillars: [
      { title: 'Warm & Inclusive School Culture', desc: 'A safe learning community grounded in equal opportunity, empathy, and respect.' },
      { title: 'Original Workshops & Songs', desc: 'Rhythm, creative drama, exam-stress support, and mindful tech habits in real classrooms.' },
      { title: 'Prepared Mobility Group', desc: 'Students and teachers chosen through transparent criteria, eager to learn abroad.' },
    ],
  },
  projects: {
    eyebrow: 'Project Scope',
    title: 'Our Erasmus+ Works and In-School Practices',
    subtitle:
      'Browse the four core areas of our project work, key classroom outcomes, and dissemination goals.',
    filters: {
      all: 'All',
      digital: 'Digital Awareness',
      wellbeing: 'Psychosocial Support',
      drama: 'Creative Drama',
      mobility: 'Mobility & Accreditation',
    },
    categories: {
      digital: 'Digital Awareness',
      wellbeing: 'Psychosocial Support',
      drama: 'Creative Drama',
      mobility: 'Mobility & Accreditation',
    },
    viewDetails: 'View Scope',
    close: 'Close',
    outcomesHeading: 'What We Do / Key Outputs',
    contactCta: 'Contact Our School',
    emptyState: 'No items listed in this category yet.',
    items: {
      tap_tap: {
        title: '“Let’s Tap Tap” (Hadi Tap Tap Yap)',
        summary: 'Our flagship project focusing on digital awareness, rhythm, original song creation, and resilience.',
        detail: 'Designed to strengthen focus, rhythmic expression, and emotional wellbeing among middle school students through music, classroom routines, and social media sharing.',
        outcomes: ['Mindful technology habits and digital balance', 'Original “Let’s Tap Tap” project song and rhythm activities', 'Multilingual sharing across social channels'],
        programLabel: 'KA210-SCH · Project Showcase',
      },
      exam_support: {
        title: 'Exam Anxiety & Psychosocial Support',
        summary: 'Structured classroom wellbeing modules supporting 8th grade students through exam season.',
        detail: 'Led by specialist school teachers and counselors, blending weekly regulation sessions with family communication and positive peer support.',
        outcomes: ['Weekly time-management and anxiety-regulation workshops', 'Teacher, counselor, and parent collaboration', 'Calmer classroom climate'],
        programLabel: 'Good Practice · Grade 8',
      },
      tapping_drama: {
        title: 'Creative Learning with Tapping Drama',
        summary: 'Innovative 7th grade workshops blending expressive drama with emotional regulation techniques.',
        detail: 'Helps students build speaking confidence, empathy, and collaborative creativity through guided movement and drama.',
        outcomes: ['Growth in expression, confidence, and empathy', 'Reusable classroom drama session plans', 'Student showcase recordings'],
        programLabel: 'Workshop Programme · Grade 7',
      },
      accreditation: {
        title: 'Erasmus+ Accreditation & Mobility',
        summary: 'Student and staff mobility preparations and job shadowing goals across Europe.',
        detail: 'Preparing our selected students and educators to visit European host schools, observe innovative classrooms, and share outputs back in Ankara.',
        outcomes: ['Students selected via transparent English assessment', 'Job shadowing goals for our educators', 'School-wide dissemination upon return'],
        programLabel: 'KA121-SCH · Mobility Preparation',
      },
    },
  },
  media: {
    eyebrow: 'Songs, Videos & Social Media',
    title: 'Project Audio and Showcase Media',
    subtitle:
      'We share our project not only in words, but through our song, workshop highlights, and social media channels. Real YouTube/MP3 links can be updated anytime from the Admin panel.',
    playLabel: 'Play Preview',
    openLinkLabel: 'Open Link',
    noLinkHint: 'Demo rhythm preview active · Real song/video URLs can be attached in the Admin panel.',
    socialEyebrow: 'Follow & Explore',
    socialTitle: 'Our Social Media & Channels',
    socialSubtitle: 'Follow classroom rehearsals, project milestones, and mobility updates across our official accounts.',
  },
  whyUs: {
    eyebrow: 'For European Host Schools',
    title: 'What We Bring as a Visiting School',
    subtitle:
      'Four concise points for European schools considering hosting or connecting with our students and teachers.',
    advantages: [
      { index: '01', title: 'Creative & Prepared Team', desc: 'From our project song to drama workshops, we produce tangible work and stay organized.' },
      { index: '02', title: 'Transparent & Fair Selection', desc: 'Mobility students are chosen through an open written/spoken English exam and published rubric.' },
      { index: '03', title: 'Active Digital & Language Skills', desc: 'Motivated students and educators comfortable with English communication and eTwinning tools.' },
      { index: '04', title: 'Cultural Representation from Ankara', desc: 'Respectful, curious, and collaborative representation from Türkiye’s capital.' },
    ],
    formTitle: 'Message from a Host School',
    formSubtitle:
      'If your school has reviewed our profile and would like to get in touch regarding hosting or inviting our mobility group, leave a note below.',
    fields: {
      institutionName: 'School / Institution Name',
      institutionPlaceholder: 'e.g. Liceo / Realschule / Secondary School...',
      country: 'Country / City',
      countryPlaceholder: 'e.g. Italy, Germany, Poland...',
      oidCode: 'OID Code (Optional)',
      oidPlaceholder: 'e.g. E10234567',
      projectType: 'Programme Type',
      contactEmail: 'Contact Email',
      emailPlaceholder: 'info@school.edu',
      message: 'Your Message',
      messagePlaceholder: 'Share preferred mobility dates, grade levels, or hosting details...',
      submit: 'Send Message',
      submitting: 'Sending...',
    },
    projectTypeOther: 'General Contact / Invitation',
    validationError: 'Please complete all required fields with valid details.',
    successTitle: 'Message Received',
    successBody: 'Thank you for reaching out. Your message has been logged for our school coordinator.',
    sendAnother: 'Send Another Message',
    submitError: 'A connection error occurred. Please try again.',
  },
  announcements: {
    eyebrow: 'Announcements & Selection',
    title: 'School Notices & English Selection Schedule',
    subtitle: 'Our student selection timeline and 100-point rubric are published openly for transparency.',
    publishedLabel: 'Published',
    deadlineLabel: 'Deadline / Exam',
    pinnedLabel: 'Featured',
    categories: { exam: 'Selection Exam', mobility: 'Mobility', result: 'Results', general: 'Notice' },
    scheduleTitle: 'Selection Timeline',
    schedule: [
      { date: '02 – 20 March 2026', step: 'Student Pre-Registration & Parental Consent' },
      { date: '27 March 2026', step: 'Written English Assessment Exam' },
      { date: '01 – 03 April 2026', step: 'Spoken English Interviews' },
      { date: '08 April 2026', step: 'Publication of Principal & Reserve Lists' },
    ],
    criteriaTitle: 'Transparent Scoring (100 pts)',
    criteriaSubtitle: 'Objectively calculated by the school commission:',
    criteria: [
      { label: 'Written English Exam', weight: '40 pts', detail: 'Reading comprehension, grammar, and written expression.' },
      { label: 'Spoken English Interview', weight: '30 pts', detail: 'Intercultural readiness and speaking fluency.' },
      { label: 'Academic Standing & Conduct', weight: '15 pts', detail: 'Overall GPA and exemplary school citizenship.' },
      { label: 'Project Effort & Inclusion', weight: '15 pts', detail: 'Song/workshop involvement and equal opportunity.' },
    ],
    items: {
      english_exam_2026: {
        title: 'Erasmus+ International Student Mobility English Selection Exam',
        body: 'Applications are open for the written and spoken English assessment exam to select students for the 2025–2026 mobility cohort.',
      },
      partner_call_2026: {
        title: 'Mobility Preparation & School Showcase Updated',
        body: 'Our project scope, song showcase, workshop outputs, and school profile are gathered here for European host schools.',
      },
    },
  },
  footer: {
    aboutLine: 'Ankara Çankaya İl Genel Meclisi Middle School — Erasmus+ project scope, original media, songs, and mobility showcase.',
    contactTitle: 'School Contact',
    linksTitle: 'Sections',
    address: 'Harbiye Mah. Nakış Sk. No:15 Çankaya / Ankara, Türkiye',
    phoneLabel: 'Phone',
    emailLabel: 'Email',
    hoursLabel: 'Hours',
    hoursValue: 'Monday – Friday, 08:30 – 17:00',
    euDisclaimer:
      'Funded by the European Union. Views and opinions expressed are however those of the author(s) only and do not necessarily reflect those of the European Union or the Turkish National Agency. Neither the European Union nor the granting authority can be held responsible for them.',
    copyright: '© 2026 Ankara Çankaya İl Genel Meclisi Middle School.',
  },
};

const de: TranslationPack = {
  ...en,
  schoolShort: 'İl Genel Meclisi Mittelschule',
  schoolFull: 'Ankara Çankaya İl Genel Meclisi Mittelschule',
  portalBadge: 'Erasmus+ Projektvorstellung',
  nav: {
    home: 'Start',
    capacity: 'Wer wir sind',
    projects: 'Projektumfang',
    media: 'Songs & Medien',
    announcements: 'Hinweise',
    contact: 'Kontakt',
    admin: 'Admin',
  },
  hero: {
    eyebrow: 'Ankara · Çankaya · Erasmus+ Schüler- & Lehrkräftemobilität',
    title: 'Unser Projekt, unsere Songs und unsere Schulgeschichte auf dem Weg nach Europa',
    subtitle:
      'Wir sind die İl Genel Meclisi Mittelschule aus Ankara Çankaya. Hier stellen wir uns, unseren Projektumfang, unseren Song „Let’s Tap Tap“ und unsere sozialen Medien für gastgebende Schulen in Europa vor.',
    ctaPrimary: 'Projektumfang ansehen',
    ctaSecondary: 'Songs & Social Media',
    stats: [
      { value: '4', label: 'Zentrale Projektbereiche & Praxismodule' },
      { value: 'Kl. 7–8', label: 'Aktive Workshop-Jahrgänge' },
      { value: '7 Sprachen', label: 'Mehrsprachige Projektvorstellung' },
      { value: 'Çankaya', label: 'Mobilität aus Ankara nach Europa' },
    ],
    globeHint: 'Globus ziehen zum Drehen · Ankara → Europa',
  },
  media: {
    ...en.media,
    eyebrow: 'Songs, Videos & Social Media',
    title: 'Projektklänge und Medieninhalte',
    playLabel: 'Vorschau abspielen',
    openLinkLabel: 'Link öffnen',
    socialEyebrow: 'Folgen & Entdecken',
    socialTitle: 'Unsere Social-Media-Kanäle',
  },
  whyUs: {
    ...en.whyUs,
    eyebrow: 'Für europäische Gastschulen',
    title: 'Was wir als Gastgruppe mitbringen',
    formTitle: 'Nachricht einer Gastschule',
    fields: { ...en.whyUs.fields, submit: 'Nachricht senden' },
  },
  footer: {
    ...en.footer,
    euDisclaimer:
      'Finanziert durch die Europäische Union. Die geäußerten Ansichten und Meinungen entsprechen jedoch ausschließlich denen des Autors bzw. der Autoren und spiegeln nicht zwingend die der Europäischen Union oder der Türkischen Nationalagentur wider.',
    copyright: '© 2026 Ankara Çankaya İl Genel Meclisi Mittelschule.',
  },
};

const fr: TranslationPack = {
  ...en,
  schoolShort: 'Collège İl Genel Meclisi',
  schoolFull: 'Collège İl Genel Meclisi, Çankaya / Ankara',
  portalBadge: 'Présentation Projet Erasmus+',
  nav: {
    home: 'Accueil',
    capacity: 'Qui sommes-nous',
    projects: 'Projet',
    media: 'Chansons & Médias',
    announcements: 'Annonces',
    contact: 'Contact',
    admin: 'Admin',
  },
  hero: {
    eyebrow: 'Ankara · Çankaya · Mobilité élèves et enseignants Erasmus+',
    title: 'Notre projet, nos chansons et notre histoire scolaire vers l’Europe',
    subtitle:
      'Nous sommes le collège İl Genel Meclisi de Çankaya (Ankara). Cette vitrine présente qui nous sommes, notre projet « Let’s Tap Tap », notre chanson et nos réseaux sociaux aux écoles d’accueil européennes.',
    ctaPrimary: 'Voir le projet',
    ctaSecondary: 'Chansons & Réseaux',
    stats: [
      { value: '4', label: 'Axes de projet & pratiques scolaires' },
      { value: '7e–8e', label: 'Classes participantes aux ateliers' },
      { value: '7 langues', label: 'Présentation multilingue' },
      { value: 'Çankaya', label: 'En route depuis Ankara' },
    ],
    globeHint: 'Faites glisser pour tourner le globe · Ankara → Europe',
  },
  media: {
    ...en.media,
    eyebrow: 'Chansons, Vidéos & Réseaux',
    title: 'Sons et contenus du projet',
    playLabel: 'Écouter l’aperçu',
    openLinkLabel: 'Ouvrir le lien',
    socialEyebrow: 'Suivez-nous',
    socialTitle: 'Nos réseaux sociaux',
  },
  whyUs: {
    ...en.whyUs,
    eyebrow: 'Pour les écoles d’accueil',
    title: 'Ce que nous représentons en mobilité',
    formTitle: 'Message d’une école d’accueil',
    fields: { ...en.whyUs.fields, submit: 'Envoyer le message' },
  },
  footer: {
    ...en.footer,
    euDisclaimer:
      'Financé par l’Union européenne. Les points de vue et avis exprimés n’engagent toutefois que leur(s) auteur(s) et ne reflètent pas nécessairement ceux de l’Union européenne ou de l’Agence nationale turque.',
    copyright: '© 2026 Collège İl Genel Meclisi, Çankaya / Ankara.',
  },
};

const es: TranslationPack = {
  ...en,
  schoolShort: 'Escuela İl Genel Meclisi',
  schoolFull: 'Escuela Secundaria İl Genel Meclisi, Çankaya / Ankara',
  portalBadge: 'Presentación Proyecto Erasmus+',
  nav: {
    home: 'Inicio',
    capacity: 'Quiénes somos',
    projects: 'Proyecto',
    media: 'Canciones y Medios',
    announcements: 'Avisos',
    contact: 'Contacto',
    admin: 'Admin',
  },
  hero: {
    eyebrow: 'Ankara · Çankaya · Movilidad Erasmus+ de alumnos y docentes',
    title: 'Nuestro proyecto, nuestras canciones y nuestra historia escolar rumbo a Europa',
    subtitle:
      'Somos la Escuela Secundaria İl Genel Meclisi de Çankaya, Ankara. Presentamos quiénes somos, el alcance de nuestro proyecto, nuestra canción «Let’s Tap Tap» y nuestras redes sociales para los centros anfitriones en Europa.',
    ctaPrimary: 'Ver alcance del proyecto',
    ctaSecondary: 'Canciones y Redes',
    stats: [
      { value: '4', label: 'Áreas del proyecto y buenas prácticas' },
      { value: '7.º–8.º', label: 'Cursos activos en talleres' },
      { value: '7 idiomas', label: 'Presentación multilingüe' },
      { value: 'Çankaya', label: 'Movilidad desde Ankara' },
    ],
    globeHint: 'Arrastra para girar el globo · Ankara → Europa',
  },
  media: {
    ...en.media,
    eyebrow: 'Canciones, Vídeos y Redes Sociales',
    title: 'Audios y contenidos del proyecto',
    playLabel: 'Escuchar vista previa',
    openLinkLabel: 'Abrir enlace',
    socialEyebrow: 'Síguenos',
    socialTitle: 'Nuestras redes sociales',
  },
  whyUs: {
    ...en.whyUs,
    eyebrow: 'Para centros anfitriones',
    title: 'Qué representamos al viajar',
    formTitle: 'Mensaje de un centro anfitrión',
    fields: { ...en.whyUs.fields, submit: 'Enviar mensaje' },
  },
  footer: {
    ...en.footer,
    euDisclaimer:
      'Financiado por la Unión Europea. Las opiniones y puntos de vista expresados solo comprometen a su(s) autor(es) y no reflejan necesariamente los de la Unión Europea ni los de la Agencia Nacional Turca.',
    copyright: '© 2026 Escuela İl Genel Meclisi, Çankaya / Ankara.',
  },
};

const it: TranslationPack = {
  ...en,
  schoolShort: 'Scuola İl Genel Meclisi',
  schoolFull: 'Scuola Secondaria İl Genel Meclisi, Çankaya / Ankara',
  portalBadge: 'Vetrina Progetto Erasmus+',
  nav: {
    home: 'Home',
    capacity: 'Chi siamo',
    projects: 'Progetto',
    media: 'Canzoni & Media',
    announcements: 'Avvisi',
    contact: 'Contatti',
    admin: 'Admin',
  },
  hero: {
    eyebrow: 'Ankara · Çankaya · Mobilità studenti e docenti Erasmus+',
    title: 'Il nostro progetto, le nostre canzoni e la nostra scuola verso l’Europa',
    subtitle:
      'Siamo la scuola media İl Genel Meclisi di Çankaya, Ankara. Questa pagina racconta chi siamo, il nostro progetto «Let’s Tap Tap», la nostra canzone e i canali social per le scuole ospitanti europee.',
    ctaPrimary: 'Scopri il progetto',
    ctaSecondary: 'Canzoni & Social',
    stats: [
      { value: '4', label: 'Aree del progetto e laboratori' },
      { value: '7ª–8ª', label: 'Classi coinvolte nei laboratori' },
      { value: '7 lingue', label: 'Presentazione multilingue' },
      { value: 'Çankaya', label: 'In viaggio da Ankara' },
    ],
    globeHint: 'Trascina per ruotare il globo · Ankara → Europa',
  },
  media: {
    ...en.media,
    eyebrow: 'Canzoni, Video & Social',
    title: 'Audio e contenuti del progetto',
    playLabel: 'Ascolta anteprima',
    openLinkLabel: 'Apri link',
    socialEyebrow: 'Seguici',
    socialTitle: 'I nostri canali social',
  },
  whyUs: {
    ...en.whyUs,
    eyebrow: 'Per le scuole ospitanti',
    title: 'Cosa portiamo con noi in mobilità',
    formTitle: 'Messaggio da una scuola ospitante',
    fields: { ...en.whyUs.fields, submit: 'Invia messaggio' },
  },
  footer: {
    ...en.footer,
    euDisclaimer:
      'Finanziato dall’Unione europea. Le opinioni espresse appartengono tuttavia esclusivamente all’autore o agli autori e non riflettono necessariamente quelle dell’Unione europea o dell’Agenzia nazionale turca.',
    copyright: '© 2026 Scuola İl Genel Meclisi, Çankaya / Ankara.',
  },
};

const pl: TranslationPack = {
  ...en,
  schoolShort: 'Szkoła İl Genel Meclisi',
  schoolFull: 'Szkoła Podstawowa İl Genel Meclisi, Çankaya / Ankara',
  portalBadge: 'Prezentacja Projektu Erasmus+',
  nav: {
    home: 'Start',
    capacity: 'Kim jesteśmy',
    projects: 'Projekt',
    media: 'Piosenki & Media',
    announcements: 'Ogłoszenia',
    contact: 'Kontakt',
    admin: 'Admin',
  },
  hero: {
    eyebrow: 'Ankara · Çankaya · Mobilność uczniów i nauczycieli Erasmus+',
    title: 'Nasz projekt, nasze piosenki i historia naszej szkoły w drodze do Europy',
    subtitle:
      'Jesteśmy szkołą İl Genel Meclisi z Çankaya w Ankarze. Prezentujemy tu nasz projekt „Let’s Tap Tap”, piosenkę projektową i media społecznościowe dla europejskich szkół goszczących.',
    ctaPrimary: 'Poznaj projekt',
    ctaSecondary: 'Piosenki & Social',
    stats: [
      { value: '4', label: 'Obszary projektu i dobre praktyki' },
      { value: 'Kl. 7–8', label: 'Klasy biorące udział w warsztatach' },
      { value: '7 języków', label: 'Wielojęzyczna prezentacja' },
      { value: 'Çankaya', label: 'Mobilność z Ankary' },
    ],
    globeHint: 'Przeciągnij, aby obrócić globus · Ankara → Europa',
  },
  media: {
    ...en.media,
    eyebrow: 'Piosenki, Wideo & Social Media',
    title: 'Dźwięki i materiały projektu',
    playLabel: 'Odtwórz zapowiedź',
    openLinkLabel: 'Otwórz link',
    socialEyebrow: 'Obserwuj nas',
    socialTitle: 'Nasze media społecznościowe',
  },
  whyUs: {
    ...en.whyUs,
    eyebrow: 'Dla szkół goszczących',
    title: 'Co reprezentujemy podczas wyjazdu',
    formTitle: 'Wiadomość od szkoły goszczącej',
    fields: { ...en.whyUs.fields, submit: 'Wyślij wiadomość' },
  },
  footer: {
    ...en.footer,
    euDisclaimer:
      'Sfinansowane ze środków Unii Europejskiej. Wyrażone poglądy i opinie są jedynie opiniami autora lub autorów i niekoniecznie odzwierciedlają poglądy Unii Europejskiej lub Tureckiej Agencji Narodowej.',
    copyright: '© 2026 Szkoła İl Genel Meclisi, Çankaya / Ankara.',
  },
};

export const TRANSLATIONS: Record<LanguageCode, TranslationPack> = {
  tr,
  en,
  de,
  fr,
  es,
  it,
  pl,
};
