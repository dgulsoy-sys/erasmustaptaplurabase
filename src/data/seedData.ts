import type {
  AnnouncementRecord,
  PartnershipInquiryRecord,
  ProjectRecord,
} from '../types/portal';

// Empty image URLs by default so crisp editorial geometric artworks render instead of synthetic AI photos.
// Admins can attach real school photos via https:// URL inside the Admin Panel anytime.
export const PORTAL_IMAGES = {
  hero: '',
  aboutCampus: '',
  tapTap: '',
  examSupport: '',
  tappingDrama: '',
  mobility: '',
} as const;

export interface MediaItem {
  id: string;
  kind: 'song' | 'video' | 'podcast';
  title: string;
  subtitle: string;
  duration: string;
  url: string;
  bpm?: number;
}

export interface SocialChannel {
  id: 'instagram' | 'youtube' | 'x' | 'web';
  label: string;
  handle: string;
  url: string;
}

export const DEFAULT_MEDIA_ITEMS: MediaItem[] = [
  {
    id: 'media-en-song',
    kind: 'song',
    title: 'Let’s Tap Tap — English Project Song',
    subtitle: 'Erasmus+ “Hadi Tap Tap Yap!” projemizin İngilizce resmi şarkısı.',
    duration: 'YouTube',
    url: 'https://www.youtube.com/watch?v=VtRmnvfRbYI',
  },
  {
    id: 'media-tr-song',
    kind: 'video',
    title: 'Hadi Tap Tap Yap! — Proje Şarkımız ve Tapping Hareketleri',
    subtitle: 'Ankara Çankaya İl Genel Meclisi Ortaokulu resmi YouTube kanalı (@HadiTapTapYap) paylaşımı.',
    duration: 'YouTube',
    url: 'https://www.youtube.com/watch?v=ryMJmF3-UVg',
  },
];

export const DEFAULT_SOCIAL_CHANNELS: SocialChannel[] = [
  {
    id: 'youtube',
    label: 'YouTube',
    handle: '@HadiTapTapYap',
    url: 'https://www.youtube.com/@HadiTapTapYap',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    handle: '@igmo06',
    url: 'https://www.instagram.com/igmo06/',
  },
];

export const SEED_PROJECTS: ProjectRecord[] = [
  {
    id: 'seed-tap-tap',
    i18nKey: 'tap_tap',
    title: '“Hadi Tap Tap Yap” (Let’s Tap Tap) Erasmus+ Projesi',
    titleEn: '“Let’s Tap Tap” Erasmus+ Project',
    summary:
      'Dijital farkındalık, ritim ve psikolojik sağlamlık odaklı uluslararası uygulama ve tanıtım çalışmaları.',
    summaryEn:
      'International implementation and dissemination activities focused on digital awareness, rhythm, and psychological resilience.',
    category: 'digital',
    programCode: 'KA120-SCH',
    year: '2025–2026',
    imageUrl: '',
    featured: true,
    sortOrder: 1,
    authorId: 'system-seed',
    isLocalSeed: true,
  },
  {
    id: 'seed-exam-support',
    i18nKey: 'exam_support',
    title: 'Sınav Kaygısı ve Psikososyal Destek Uygulamaları',
    titleEn: 'Exam Anxiety & Psychosocial Support Practices',
    summary:
      'Uzman öğretmenlerimiz rehberliğinde 8. sınıf öğrencilerine yönelik yürütülen yapılandırılmış sınıf içi destek ve iyi oluş modülleri.',
    summaryEn:
      'Structured classroom support and student wellbeing modules led by specialist teachers for 8th grade learners.',
    category: 'wellbeing',
    programCode: 'İyi Uygulama',
    year: '2025–2026',
    imageUrl: '',
    featured: true,
    sortOrder: 2,
    authorId: 'system-seed',
    isLocalSeed: true,
  },
  {
    id: 'seed-tapping-drama',
    i18nKey: 'tapping_drama',
    title: 'Tapping Drama ile Yaratıcı Öğrenme',
    titleEn: 'Creative Learning with Tapping Drama',
    summary:
      '7. sınıf öğrencileriyle gerçekleştirilen, drama ve duygu düzenleme tekniklerini birleştiren yenilikçi eğitim atölyeleri.',
    summaryEn:
      'Innovative educational workshops for 7th grade students combining creative drama with emotional regulation techniques.',
    category: 'drama',
    programCode: 'Atölye Programı',
    year: '2025–2026',
    imageUrl: '',
    featured: true,
    sortOrder: 3,
    authorId: 'system-seed',
    isLocalSeed: true,
  },
  {
    id: 'seed-accreditation',
    i18nKey: 'accreditation',
    title: 'Erasmus+ Okul Eğitimi Akreditasyon ve Hareketlilik Programı',
    titleEn: 'Erasmus+ School Education Accreditation & Mobility Programme',
    summary:
      'Öğrenci ve personel hareketlilikleri, işbaşı gözlem (job shadowing) ve Avrupa eğitim ağlarına entegrasyon süreçleri.',
    summaryEn:
      'Student and staff mobilities, job shadowing visits, and integration into collaborative European school education networks.',
    category: 'mobility',
    programCode: 'KA121-SCH',
    year: '2024–2027',
    imageUrl: '',
    featured: true,
    sortOrder: 4,
    authorId: 'system-seed',
    isLocalSeed: true,
  },
];

export const SEED_ANNOUNCEMENTS: AnnouncementRecord[] = [
  {
    id: 'seed-english-exam-2026',
    i18nKey: 'english_exam_2026',
    title: 'Erasmus+ Yurt Dışı Öğrenci Hareketliliği İngilizce Seçme Sınavı',
    titleEn: 'Erasmus+ International Student Mobility English Selection Exam',
    body:
      '2025–2026 eğitim-öğretim yılı öğrenci hareketliliklerinde görev alacak öğrencilerimizin belirlenmesi amacıyla düzenlenecek yazılı ve sözlü İngilizce değerlendirme sınavı başvuruları başlamıştır. Değerlendirme; şeffaflık, fırsat eşitliği ve kapsayıcılık ilkeleri doğrultusunda komisyon tarafından gerçekleştirilecektir.',
    bodyEn:
      'Applications are now open for the written and spoken English assessment exam to select students for the 2025–2026 international mobility cohorts. Evaluation is conducted transparently by our school committee under strict equal-opportunity and inclusion principles.',
    category: 'exam',
    publishDate: '2026-03-02',
    deadline: '2026-03-27',
    pinned: true,
    authorId: 'system-seed',
    isLocalSeed: true,
  },
  {
    id: 'seed-host-info-2026',
    i18nKey: 'partner_call_2026',
    title: 'Yurt Dışı Hareketlilik Hazırlık ve Tanıtım Dosyası Güncellendi',
    titleEn: 'International Mobility Preparation & School Profile Updated',
    body:
      'Avrupa’da öğrencilerimizi ve öğretmenlerimizi ağırlayacak ev sahibi okullara sunulmak üzere; proje kapsamımız, şarkılarımız, atölye çıktılarımız ve okul profilimiz tek bir çatı altında derlenmiştir.',
    bodyEn:
      'Our project scope, songs, workshop outputs, and school profile have been compiled together for European host schools considering welcoming our students and teachers.',
    category: 'mobility',
    publishDate: '2026-02-18',
    deadline: '',
    pinned: false,
    authorId: 'system-seed',
    isLocalSeed: true,
  },
];

export const DEMO_PREVIEW_INQUIRIES: PartnershipInquiryRecord[] = [
  {
    id: 'demo-inq-1',
    institutionName: 'Scuola Secondaria di Primo Grado “Aldo Moro”',
    country: 'Italy',
    oidCode: 'E10284751',
    projectType: 'KA121',
    contactEmail: 'erasmus@aldomoro-demo.example',
    message:
      'We viewed your Tap Tap project presentation and song showcase. Our school in Bologna would be pleased to discuss hosting your student mobility group.',
    language: 'it',
    status: 'new',
    createdAtIso: '2026-03-10T10:15:00Z',
  },
  {
    id: 'demo-inq-2',
    institutionName: 'Szkoła Podstawowa nr 14 im. Jana Pawła II',
    country: 'Poland',
    oidCode: 'E10391204',
    projectType: 'KA122',
    contactEmail: 'mobility@sp14-demo.example',
    message:
      'Greetings from Kraków! We loved your psychosocial support and creative drama modules and would like to invite your teachers for job shadowing.',
    language: 'pl',
    status: 'reviewed',
    createdAtIso: '2026-03-04T14:40:00Z',
  },
];
