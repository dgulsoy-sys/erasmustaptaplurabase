import { useCallback, useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { collection, getDocs, limit, orderBy, query } from 'firebase/firestore';
import {
  ArrowRight,
  Calendar,
  Clock,
  GraduationCap,
  HeartHandshake,
  Mail,
  MapPin,
  Music,
  Phone,
  Pin,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { auth, db, testFirestoreConnection } from './lib/firebase';
import {
  ALLOWED_ADMIN_EMAIL,
  type AnnouncementRecord,
  type LanguageCode,
  type PartnershipInquiryRecord,
  type ProjectCategory,
  type ProjectRecord,
  type ProjectType,
} from './types/portal';
import { TRANSLATIONS } from './data/translations';
import {
  DEFAULT_MEDIA_ITEMS,
  DEFAULT_SOCIAL_CHANNELS,
  SEED_ANNOUNCEMENTS,
  SEED_PROJECTS,
  type MediaItem,
  type SocialChannel,
} from './data/seedData';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Navbar } from './components/Navbar';
import { ErasmusWordmark, EuFlag, EuFundedLockup } from './components/FlagsAndEmblems';
import { EuropeGlobe3D } from './components/EuropeGlobe3D';
import { TiltCard } from './components/TiltCard';
import { ProjectCard } from './components/ProjectCard';
import { ProjectModal } from './components/ProjectModal';
import { MediaShowcase } from './components/MediaShowcase';
import { PartnershipForm } from './components/PartnershipForm';
import { AdminDashboard } from './components/AdminDashboard';

const LOCAL_KEYS = {
  lang: 'igmo_portal_lang_v2',
  projects: 'igmo_demo_projects_v2',
  announcements: 'igmo_demo_announcements_v2',
  inquiries: 'igmo_demo_inquiries_v2',
  media: 'igmo_demo_media_v3',
  socials: 'igmo_demo_socials_v3',
} as const;

function loadStoredJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

const SCORE_WIDTHS = ['40%', '30%', '15%', '15%'];
const SCORE_BAR_GRADIENTS = [
  'from-[#0066FF] to-[#38BDF8]',
  'from-[#3B82F6] to-[#818CF8]',
  'from-[#FFCC00] to-[#F59E0B]',
  'from-[#38BDF8] to-[#0EA5E9]',
];

function PortalApp() {
  const [lang, setLang] = useState<LanguageCode>(() => {
    const saved = localStorage.getItem(LOCAL_KEYS.lang);
    const valid: LanguageCode[] = ['tr', 'en', 'de', 'fr', 'es', 'it', 'pl'];
    return saved && valid.includes(saved as LanguageCode) ? (saved as LanguageCode) : 'tr';
  });

  const [categoryFilter, setCategoryFilter] = useState<'all' | ProjectCategory>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectRecord | null>(null);
  const [adminOpen, setAdminOpen] = useState(false);

  const [user, setUser] = useState<User | null>(null);

  const [remoteProjects, setRemoteProjects] = useState<ProjectRecord[]>([]);
  const [remoteAnnouncements, setRemoteAnnouncements] = useState<AnnouncementRecord[]>([]);
  const [hasLoadedRemoteProjects, setHasLoadedRemoteProjects] = useState(false);
  const [hasLoadedRemoteAnnouncements, setHasLoadedRemoteAnnouncements] = useState(false);

  const [localProjects, setLocalProjects] = useState<ProjectRecord[]>(() =>
    loadStoredJson<ProjectRecord[]>(LOCAL_KEYS.projects, SEED_PROJECTS),
  );
  const [localAnnouncements, setLocalAnnouncements] = useState<AnnouncementRecord[]>(() =>
    loadStoredJson<AnnouncementRecord[]>(LOCAL_KEYS.announcements, SEED_ANNOUNCEMENTS),
  );
  const [localInquiries, setLocalInquiries] = useState<PartnershipInquiryRecord[]>(() =>
    loadStoredJson<PartnershipInquiryRecord[]>(LOCAL_KEYS.inquiries, []),
  );
  const [mediaItems, setMediaItems] = useState<MediaItem[]>(() =>
    loadStoredJson<MediaItem[]>(LOCAL_KEYS.media, DEFAULT_MEDIA_ITEMS),
  );
  const [socialChannels, setSocialChannels] = useState<SocialChannel[]>(() =>
    loadStoredJson<SocialChannel[]>(LOCAL_KEYS.socials, DEFAULT_SOCIAL_CHANNELS),
  );

  const t = TRANSLATIONS[lang];
  const isLiveAdmin = Boolean(
    user && user.emailVerified && user.email === ALLOWED_ADMIN_EMAIL,
  );

  useEffect(() => {
    localStorage.setItem(LOCAL_KEYS.lang, lang);
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    testFirestoreConnection();
    const unsub = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
    });
    return unsub;
  }, []);

  const refreshPublicData = useCallback(async () => {
    try {
      const pQuery = query(collection(db, 'projects'), orderBy('sortOrder', 'asc'), limit(50));
      const pSnap = await getDocs(pQuery);
      if (!pSnap.empty) {
        setRemoteProjects(
          pSnap.docs.map((d) => {
            const data = d.data();
            return {
              id: d.id,
              title: String(data.title ?? ''),
              titleEn: String(data.titleEn ?? ''),
              summary: String(data.summary ?? ''),
              summaryEn: String(data.summaryEn ?? ''),
              category: (data.category as ProjectCategory) || 'mobility',
              programCode: String(data.programCode ?? 'Erasmus+'),
              year: String(data.year ?? '2025–2026'),
              imageUrl: String(data.imageUrl ?? ''),
              featured: Boolean(data.featured),
              sortOrder: Number(data.sortOrder ?? 0),
              i18nKey: String(data.i18nKey ?? ''),
              authorId: String(data.authorId ?? ''),
            };
          }),
        );
        setHasLoadedRemoteProjects(true);
      } else {
        setHasLoadedRemoteProjects(false);
      }
    } catch {
      setHasLoadedRemoteProjects(false);
    }

    try {
      const aQuery = query(collection(db, 'announcements'), orderBy('publishDate', 'desc'), limit(30));
      const aSnap = await getDocs(aQuery);
      if (!aSnap.empty) {
        setRemoteAnnouncements(
          aSnap.docs.map((d) => {
            const data = d.data();
            return {
              id: d.id,
              title: String(data.title ?? ''),
              titleEn: String(data.titleEn ?? ''),
              body: String(data.body ?? ''),
              bodyEn: String(data.bodyEn ?? ''),
              category: data.category || 'general',
              publishDate: String(data.publishDate ?? ''),
              deadline: String(data.deadline ?? ''),
              pinned: Boolean(data.pinned),
              i18nKey: String(data.i18nKey ?? ''),
              authorId: String(data.authorId ?? ''),
            };
          }),
        );
        setHasLoadedRemoteAnnouncements(true);
      } else {
        setHasLoadedRemoteAnnouncements(false);
      }
    } catch {
      setHasLoadedRemoteAnnouncements(false);
    }
  }, []);

  useEffect(() => {
    refreshPublicData();
  }, [refreshPublicData]);

  const handleLocalProjectsChange = (next: ProjectRecord[]) => {
    setLocalProjects(next);
    localStorage.setItem(LOCAL_KEYS.projects, JSON.stringify(next));
  };
  const handleLocalAnnouncementsChange = (next: AnnouncementRecord[]) => {
    setLocalAnnouncements(next);
    localStorage.setItem(LOCAL_KEYS.announcements, JSON.stringify(next));
  };
  const handleLocalInquiriesChange = (next: PartnershipInquiryRecord[]) => {
    setLocalInquiries(next);
    localStorage.setItem(LOCAL_KEYS.inquiries, JSON.stringify(next));
  };
  const handleMediaItemsChange = (next: MediaItem[]) => {
    setMediaItems(next);
    localStorage.setItem(LOCAL_KEYS.media, JSON.stringify(next));
  };
  const handleSocialChannelsChange = (next: SocialChannel[]) => {
    setSocialChannels(next);
    localStorage.setItem(LOCAL_KEYS.socials, JSON.stringify(next));
  };

  const handleInquirySavedLocally = (entry: {
    institutionName: string;
    country: string;
    oidCode: string;
    projectType: ProjectType;
    contactEmail: string;
    message: string;
    language: LanguageCode;
  }) => {
    handleLocalInquiriesChange([
      {
        id: `inq-${Date.now()}`,
        ...entry,
        status: 'new',
        createdAtIso: new Date().toISOString(),
      },
      ...localInquiries,
    ]);
  };

  const activeProjects = hasLoadedRemoteProjects ? remoteProjects : localProjects;
  const activeAnnouncements = hasLoadedRemoteAnnouncements ? remoteAnnouncements : localAnnouncements;

  const filteredProjects = useMemo(() => {
    if (categoryFilter === 'all') return activeProjects;
    return activeProjects.filter((p) => p.category === categoryFilter);
  }, [activeProjects, categoryFilter]);

  const sortedAnnouncements = useMemo(
    () => [...activeAnnouncements].sort((a, b) => Number(b.pinned) - Number(a.pinned)),
    [activeAnnouncements],
  );

  const scrollToContactForm = () => {
    const el = document.getElementById('host-form');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const filterKeys: ('all' | ProjectCategory)[] = ['all', 'digital', 'wellbeing', 'drama', 'mobility'];
  const capacityIcons = [HeartHandshake, GraduationCap, ShieldCheck];

  return (
    <div className="min-h-screen flex flex-col bg-[#03050C] text-white overflow-x-clip">
      <Navbar
        lang={lang}
        onChangeLang={setLang}
        t={t}
        onOpenAdmin={() => setAdminOpen(true)}
      />

      <main className="flex-1">
        {/* 1. HIGH-CONTRAST OBSIDIAN & ELECTRIC BLUE 3D HERO */}
        <section id="home" className="relative bg-[#03050C] overflow-hidden">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <div className="absolute inset-0 grid-architectural opacity-65" />
            <div className="drift-slow absolute -top-40 right-0 w-[640px] h-[540px] rounded-full bg-[#0044FF]/28 blur-[130px]" />
            <div className="drift-slow absolute bottom-0 -left-32 w-[500px] h-[420px] rounded-full bg-[#003399]/30 blur-[120px]" />
            <div className="perspective-floor absolute inset-x-0 bottom-0 h-[220px] opacity-45" />
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 lg:pt-20 lg:pb-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              {/* Left Typographic Hero */}
              <div className="lg:col-span-6">
                <p className="text-xs font-bold text-sky-400 tracking-[0.14em] uppercase mb-5">
                  {t.hero.eyebrow}
                </p>

                <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-extrabold leading-[1.06] tracking-tight mb-6">
                  <span className="text-electric-gradient">{t.hero.title}</span>
                </h1>

                <p className="text-base sm:text-[17px] text-slate-300 leading-relaxed max-w-xl mb-8">
                  {t.hero.subtitle}
                </p>

                <div className="flex flex-wrap items-center gap-3.5">
                  <a
                    href="#projects"
                    className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-bold text-[#03050C] bg-[#FFCC00] hover:bg-[#FFD942] rounded-md transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>{t.hero.ctaPrimary}</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <a
                    href="#media"
                    className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-white/[0.06] hover:bg-white/[0.12] border border-white/18 rounded-md transition-colors whitespace-nowrap shrink-0"
                  >
                    <Music className="w-4 h-4 text-sky-300" />
                    <span>{t.hero.ctaSecondary}</span>
                  </a>
                </div>
              </div>

              {/* Right Interactive 3D Europe Globe (Zero fake AI photos) */}
              <div className="lg:col-span-6 flex flex-col items-center">
                <div className="relative w-full h-[360px] sm:h-[430px] lg:h-[470px] max-w-[500px]">
                  <EuropeGlobe3D />
                </div>
                <p className="text-[11px] font-medium text-slate-400 mt-1 text-center">
                  {t.hero.globeHint}
                </p>
              </div>
            </div>

            {/* Sharp Architectural Stats Strip */}
            <div className="mt-14 pt-8 border-t border-white/12 grid grid-cols-2 lg:grid-cols-4 gap-6">
              {t.hero.stats.map((stat, idx) => (
                <div key={idx} className="space-y-1">
                  <span className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-tight tabular-nums block">
                    {stat.value}
                  </span>
                  <span className="text-xs sm:text-[13px] text-slate-400 leading-snug block">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 2. WHO WE ARE / SCHOOL IDENTITY */}
        <section id="capacity" className="relative py-20 lg:py-28 bg-[#070C1A] border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-7">
                <p className="text-xs font-bold text-[#FFCC00] uppercase tracking-[0.16em] mb-3">
                  {t.capacity.eyebrow}
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white leading-tight tracking-tight mb-6">
                  {t.capacity.title}
                </h2>
                <p className="text-[17px] font-semibold text-sky-200 leading-relaxed mb-4">
                  {t.capacity.lead}
                </p>
                <p className="text-[15px] text-slate-300 leading-relaxed mb-4">
                  {t.capacity.p1}
                </p>
                <p className="text-[15px] text-slate-300 leading-relaxed">
                  {t.capacity.p2}
                </p>
              </div>

              {/* Clean Official Identity & Location Card (No AI Photo!) */}
              <div className="lg:col-span-5">
                <TiltCard
                  maxTilt={5}
                  sheenColor="rgba(56, 189, 248, 0.14)"
                  className="surface-cobalt rounded-xl p-7 space-y-6"
                >
                  <div className="flex items-center justify-between gap-4 pb-5 border-b border-white/12">
                    <EuFundedLockup lang={lang} />
                    <ErasmusWordmark />
                  </div>

                  <div className="space-y-4">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-sky-300 mb-1">
                        {t.capacity.addressLabel}
                      </p>
                      <p className="text-sm font-semibold text-white flex items-start gap-2">
                        <MapPin className="w-4 h-4 text-[#FFCC00] shrink-0 mt-0.5" />
                        <span>{t.capacity.addressValue}</span>
                      </p>
                    </div>
                    <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10 text-xs">
                      <div>
                        <p className="text-slate-400 mb-1">İlçe / İl</p>
                        <p className="font-bold text-white">Çankaya / Ankara</p>
                      </div>
                      <div>
                        <p className="text-slate-400 mb-1">Program</p>
                        <p className="font-bold text-[#FFCC00]">Erasmus+ SCH</p>
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </div>
            </div>

            {/* 3 Sharp Pillars */}
            <div className="mt-14 pt-10 border-t border-white/10 grid grid-cols-1 md:grid-cols-3 gap-6">
              {t.capacity.pillars.map((pillar, idx) => {
                const Icon = capacityIcons[idx];
                return (
                  <div key={idx} className="surface-obsidian rounded-xl p-6 space-y-3">
                    <div className="w-10 h-10 rounded-lg bg-[#003399]/70 border border-sky-400/25 text-[#FFCC00] flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-display text-lg font-bold text-white">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-slate-300/90 leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. PROJECT SCOPE & ACTIVITIES */}
        <section id="projects" className="relative py-20 lg:py-28 bg-[#03050C] border-t border-white/10 overflow-hidden">
          <div aria-hidden="true" className="pointer-events-none absolute top-1/3 right-0 w-[520px] h-[520px] rounded-full bg-[#0044FF]/16 blur-[140px]" />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl">
                <p className="text-xs font-bold text-sky-400 uppercase tracking-[0.16em] mb-3">
                  {t.projects.eyebrow}
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight mb-3">
                  {t.projects.title}
                </h2>
                <p className="text-[15px] text-slate-300 leading-relaxed">
                  {t.projects.subtitle}
                </p>
              </div>

              <div
                role="tablist"
                aria-label="Filter projects"
                className="flex flex-wrap items-center gap-1.5 bg-[#0A1022] p-1.5 rounded-lg border border-white/12 self-start"
              >
                {filterKeys.map((key) => {
                  const active = categoryFilter === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setCategoryFilter(key)}
                      className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-[#0044CC] text-white'
                          : 'text-slate-300 hover:text-white hover:bg-white/[0.08]'
                      }`}
                    >
                      {t.projects.filters[key]}
                    </button>
                  );
                })}
              </div>
            </div>

            {filteredProjects.length === 0 ? (
              <div className="surface-obsidian rounded-xl p-12 text-center text-sm text-slate-400">
                {t.projects.emptyState}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-7">
                {filteredProjects.map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    lang={lang}
                    t={t}
                    onSelect={setSelectedProject}
                  />
                ))}
              </div>
            )}
          </div>
        </section>

        {/* 4. SONGS, AUDIO, VIDEOS & SOCIAL MEDIA */}
        <MediaShowcase
          lang={lang}
          t={t}
          mediaItems={mediaItems}
          socialChannels={socialChannels}
        />

        {/* 5. ANNOUNCEMENTS & TRANSPARENT ENGLISH EXAM TIMELINE */}
        <section id="announcements" className="relative py-20 lg:py-28 bg-[#03050C]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-12">
              <p className="text-xs font-bold text-[#FFCC00] uppercase tracking-[0.16em] mb-3">
                {t.announcements.eyebrow}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight mb-3">
                {t.announcements.title}
              </h2>
              <p className="text-[15px] text-slate-300 leading-relaxed">
                {t.announcements.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-5">
                {sortedAnnouncements.map((item) => {
                  const localized = item.i18nKey && t.announcements.items[item.i18nKey];
                  const title = localized
                    ? localized.title
                    : lang !== 'tr' && item.titleEn
                      ? item.titleEn
                      : item.title;
                  const body = localized
                    ? localized.body
                    : lang !== 'tr' && item.bodyEn
                      ? item.bodyEn
                      : item.body;

                  return (
                    <article
                      key={item.id}
                      className="surface-obsidian rounded-xl p-6 sm:p-7"
                    >
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-400 mb-3 tabular-nums">
                        {item.pinned && (
                          <>
                            <span className="inline-flex items-center gap-1 text-[#FFCC00] font-bold">
                              <Pin className="w-3.5 h-3.5" />
                              {t.announcements.pinnedLabel}
                            </span>
                            <span aria-hidden="true">·</span>
                          </>
                        )}
                        <span className="text-sky-300 font-semibold">
                          {t.announcements.categories[item.category]}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{t.announcements.publishedLabel}: {item.publishDate}</span>
                        {item.deadline && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-white font-semibold">
                              {t.announcements.deadlineLabel}: {item.deadline}
                            </span>
                          </>
                        )}
                      </div>
                      <h3 className="font-display text-xl font-bold text-white leading-snug mb-2.5">
                        {title}
                      </h3>
                      <p className="text-sm text-slate-300 leading-relaxed">{body}</p>
                    </article>
                  );
                })}
              </div>

              <div className="lg:col-span-5 space-y-6">
                <div className="surface-obsidian rounded-xl p-6">
                  <div className="flex items-center gap-2.5 mb-5">
                    <Calendar className="w-5 h-5 text-[#FFCC00]" />
                    <h3 className="font-display text-lg font-bold text-white">
                      {t.announcements.scheduleTitle}
                    </h3>
                  </div>
                  <ol className="relative space-y-5 pl-6">
                    <div aria-hidden="true" className="absolute left-[6px] top-2 bottom-2 w-px bg-gradient-to-b from-[#FFCC00] via-sky-400 to-[#0044FF]" />
                    {t.announcements.schedule.map((row, idx) => (
                      <li key={idx} className="relative">
                        <span aria-hidden="true" className="absolute -left-[22px] top-1.5 w-2.5 h-2.5 rounded-full bg-sky-400 ring-4 ring-[#050914]" />
                        <p className="text-xs font-bold text-[#FFCC00] tabular-nums mb-0.5">{row.date}</p>
                        <p className="text-sm text-slate-200 leading-snug">{row.step}</p>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="surface-cobalt rounded-xl p-6">
                  <div className="flex items-center gap-2.5 mb-2">
                    <Users className="w-5 h-5 text-[#FFCC00]" />
                    <h3 className="font-display text-lg font-bold text-white">
                      {t.announcements.criteriaTitle}
                    </h3>
                  </div>
                  <p className="text-xs text-slate-300 mb-5">{t.announcements.criteriaSubtitle}</p>
                  <div className="space-y-4">
                    {t.announcements.criteria.map((c, idx) => (
                      <div key={idx}>
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <span className="text-sm font-semibold text-white">{c.label}</span>
                          <span className="text-xs font-bold text-[#FFCC00] tabular-nums shrink-0">{c.weight}</span>
                        </div>
                        <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden mb-1.5">
                          <div className={`h-full rounded-full bg-gradient-to-r ${SCORE_BAR_GRADIENTS[idx]}`} style={{ width: SCORE_WIDTHS[idx] }} />
                        </div>
                        <p className="text-xs text-slate-300/85 leading-relaxed">{c.detail}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. FOR HOST SCHOOLS ABROAD (Not Corporate Recruitment!) */}
        <section id="why-us" className="relative py-20 lg:py-28 bg-[#070C1A] border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-12">
              <p className="text-xs font-bold text-sky-400 uppercase tracking-[0.16em] mb-3">
                {t.whyUs.eyebrow}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight mb-3">
                {t.whyUs.title}
              </h2>
              <p className="text-[15px] text-slate-300 leading-relaxed">
                {t.whyUs.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5 space-y-4">
                {t.whyUs.advantages.map((adv) => (
                  <div key={adv.index} className="surface-obsidian rounded-xl p-5 flex gap-4 items-start">
                    <span className="font-display text-sm font-black text-[#03050C] bg-[#FFCC00] w-9 h-9 rounded-md flex items-center justify-center shrink-0 tabular-nums">
                      {adv.index}
                    </span>
                    <div>
                      <h3 className="font-display text-base font-bold text-white mb-1">{adv.title}</h3>
                      <p className="text-sm text-slate-300 leading-relaxed">{adv.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div id="host-form" className="lg:col-span-7 scroll-mt-24">
                <PartnershipForm
                  lang={lang}
                  t={t}
                  onInquirySavedLocally={handleInquirySavedLocally}
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 7. FOOTER WITH OFFICIAL EU FLAG & MANDATORY ERASMUS+ DISCLAIMER */}
      <footer id="contact" className="bg-[#02040A] border-t border-white/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center gap-3">
                <EuFundedLockup lang={lang} compact />
                <span aria-hidden="true" className="h-7 w-px bg-white/15" />
                <ErasmusWordmark compact />
              </div>
              <p className="text-sm text-slate-400 leading-relaxed max-w-md">
                {t.footer.aboutLine}
              </p>
            </div>

            <div className="md:col-span-4 space-y-3">
              <h3 className="font-display text-sm font-bold text-[#FFCC00] mb-4">{t.footer.contactTitle}</h3>
              <p className="flex items-start gap-2.5 text-sm text-slate-300 leading-relaxed">
                <MapPin className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                <span>{t.footer.address}</span>
              </p>
              <p className="flex items-center gap-2.5 text-sm text-slate-300 tabular-nums">
                <Phone className="w-4 h-4 text-sky-400 shrink-0" />
                <span>{t.footer.phoneLabel}: +90 (312) 418 00 00</span>
              </p>
              <p className="flex items-center gap-2.5 text-sm text-slate-300">
                <Mail className="w-4 h-4 text-sky-400 shrink-0" />
                <a href="mailto:simelakinci@gmail.com" className="hover:text-white hover:underline">
                  {t.footer.emailLabel}: simelakinci@gmail.com
                </a>
              </p>
              <p className="flex items-center gap-2.5 text-sm text-slate-300">
                <Clock className="w-4 h-4 text-sky-400 shrink-0" />
                <span>{t.footer.hoursValue}</span>
              </p>
            </div>

            <div className="md:col-span-3 space-y-2.5">
              <h3 className="font-display text-sm font-bold text-[#FFCC00] mb-4">{t.footer.linksTitle}</h3>
              <ul className="space-y-2 text-sm text-slate-400">
                <li><a href="#home" className="hover:text-white transition-colors">{t.nav.home}</a></li>
                <li><a href="#capacity" className="hover:text-white transition-colors">{t.nav.capacity}</a></li>
                <li><a href="#projects" className="hover:text-white transition-colors">{t.nav.projects}</a></li>
                <li><a href="#media" className="hover:text-white transition-colors">{t.nav.media}</a></li>
                <li><a href="#announcements" className="hover:text-white transition-colors">{t.nav.announcements}</a></li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-start gap-4 max-w-3xl">
              <EuFlag className="w-16 h-11 rounded-[1px] border border-white/25 shrink-0" />
              <p className="text-xs text-slate-400 leading-relaxed">{t.footer.euDisclaimer}</p>
            </div>
            <p className="text-xs text-slate-500 whitespace-nowrap shrink-0">{t.footer.copyright}</p>
          </div>
        </div>
      </footer>

      <ProjectModal
        project={selectedProject}
        lang={lang}
        t={t}
        onClose={() => setSelectedProject(null)}
        onContactClick={scrollToContactForm}
      />

      <AdminDashboard
        open={adminOpen}
        onClose={() => setAdminOpen(false)}
        user={user}
        isLiveAdmin={isLiveAdmin}
        projects={activeProjects}
        announcements={activeAnnouncements}
        localInquiries={localInquiries}
        mediaItems={mediaItems}
        socialChannels={socialChannels}
        onRefreshPublicData={refreshPublicData}
        onLocalProjectsChange={handleLocalProjectsChange}
        onLocalAnnouncementsChange={handleLocalAnnouncementsChange}
        onLocalInquiriesChange={handleLocalInquiriesChange}
        onMediaItemsChange={handleMediaItemsChange}
        onSocialChannelsChange={handleSocialChannelsChange}
      />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <PortalApp />
    </ErrorBoundary>
  );
}
