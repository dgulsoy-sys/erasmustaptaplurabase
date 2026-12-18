export type LanguageCode = 'tr' | 'en' | 'de' | 'fr' | 'es' | 'it' | 'pl';

export type ProjectCategory = 'digital' | 'wellbeing' | 'drama' | 'mobility';

export type AnnouncementCategory = 'exam' | 'mobility' | 'result' | 'general';

export type ProjectType = 'KA122' | 'KA210' | 'KA220' | 'KA121' | 'eTwinning' | 'Other';

export type InquiryStatus = 'new' | 'reviewed' | 'accepted' | 'archived';

// Validation constants synchronized verbatim with firebase-blueprint.json
export const FIELD_LIMITS = {
  project: {
    titleMin: 2,
    titleMax: 200,
    summaryMin: 10,
    summaryMax: 1500,
    programCodeMax: 40,
    yearMax: 24,
    imageUrlMax: 600,
    i18nKeyMax: 60,
  },
  announcement: {
    titleMin: 3,
    titleMax: 200,
    bodyMin: 10,
    bodyMax: 2500,
    dateMax: 40,
    i18nKeyMax: 60,
  },
  inquiry: {
    institutionMin: 2,
    institutionMax: 200,
    countryMin: 2,
    countryMax: 100,
    oidMax: 20,
    oidPattern: /^[A-Za-z0-9-]*$/,
    emailMin: 5,
    emailMax: 160,
    messageMin: 10,
    messageMax: 2000,
  },
} as const;

export const ALLOWED_ADMIN_EMAIL = 'gulsoydaglar@gmail.com';

export interface ProjectRecord {
  id: string;
  title: string;
  titleEn?: string;
  summary: string;
  summaryEn?: string;
  category: ProjectCategory;
  programCode: string;
  year: string;
  imageUrl: string;
  featured: boolean;
  sortOrder: number;
  i18nKey?: string;
  authorId: string;
  createdAt?: unknown;
  updatedAt?: unknown;
  isLocalSeed?: boolean;
}

export interface AnnouncementRecord {
  id: string;
  title: string;
  titleEn?: string;
  body: string;
  bodyEn?: string;
  category: AnnouncementCategory;
  publishDate: string;
  deadline?: string;
  pinned: boolean;
  i18nKey?: string;
  authorId: string;
  createdAt?: unknown;
  updatedAt?: unknown;
  isLocalSeed?: boolean;
}

export interface PartnershipInquiryRecord {
  id: string;
  institutionName: string;
  country: string;
  oidCode: string;
  projectType: ProjectType;
  contactEmail: string;
  message: string;
  language: LanguageCode;
  status: InquiryStatus;
  createdAt?: unknown;
  updatedAt?: unknown;
  createdAtIso?: string;
}

export interface AdminUserRecord {
  email: string;
  role: 'admin';
}
