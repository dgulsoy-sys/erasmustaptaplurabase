import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { LanguageCode, ProjectCategory, ProjectRecord } from '../types/portal';
import type { TranslationPack } from '../data/translations';
import { TiltCard } from './TiltCard';

interface ProjectCardProps {
  project: ProjectRecord;
  lang: LanguageCode;
  t: TranslationPack;
  onSelect: (project: ProjectRecord) => void;
}

const CATEGORY_INDEX: Record<ProjectCategory, string> = {
  digital: '01',
  wellbeing: '02',
  drama: '03',
  mobility: '04',
};

const CATEGORY_TOP_BAR: Record<ProjectCategory, string> = {
  digital: 'from-[#0066FF] to-[#38BDF8]',
  wellbeing: 'from-[#003399] to-[#60A5FA]',
  drama: 'from-[#4F46E5] to-[#38BDF8]',
  mobility: 'from-[#FFCC00] to-[#0066FF]',
};

/** Sharp geometric SVG compositions replacing synthetic AI photographs */
function CategoryArtwork({ category, code }: { category: ProjectCategory; code: string }) {
  return (
    <div className="relative w-full h-full bg-[#040814] overflow-hidden flex items-end justify-between p-6">
      <div aria-hidden="true" className="absolute inset-0 grid-architectural opacity-90" />

      {/* Category-specific minimalist graphic motif */}
      {category === 'digital' && (
        <svg viewBox="0 0 360 220" className="absolute inset-0 w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id="digGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0055FF" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.1" />
            </linearGradient>
          </defs>
          <circle cx="240" cy="95" r="92" fill="url(#digGrad)" />
          <circle cx="240" cy="95" r="64" fill="none" stroke="#38BDF8" strokeOpacity="0.45" strokeWidth="1.2" />
          <circle cx="240" cy="95" r="36" fill="none" stroke="#FFCC00" strokeOpacity="0.65" strokeWidth="1.4" strokeDasharray="4 6" />
          {[32, 54, 78, 46, 92, 62, 40].map((h, i) => (
            <rect
              key={i}
              x={44 + i * 18}
              y={128 - h / 2}
              width="7"
              height={h}
              rx="2"
              fill={i === 4 ? '#FFCC00' : '#38BDF8'}
              fillOpacity={0.28 + i * 0.1}
            />
          ))}
        </svg>
      )}

      {category === 'wellbeing' && (
        <svg viewBox="0 0 360 220" className="absolute inset-0 w-full h-full" aria-hidden="true">
          <defs>
            <radialGradient id="wbGrad" cx="72%" cy="40%" r="60%">
              <stop offset="0%" stopColor="#0066FF" stopOpacity="0.52" />
              <stop offset="100%" stopColor="#040814" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="360" height="220" fill="url(#wbGrad)" />
          <path
            d="M0 155 Q 70 110, 140 135 T 270 85 T 360 65"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="2"
            strokeOpacity="0.7"
          />
          <path
            d="M0 175 Q 80 135, 160 155 T 290 108 T 360 92"
            fill="none"
            stroke="#0055FF"
            strokeWidth="1.5"
            strokeOpacity="0.55"
          />
          <circle cx="270" cy="85" r="6" fill="#FFCC00" />
        </svg>
      )}

      {category === 'drama' && (
        <svg viewBox="0 0 360 220" className="absolute inset-0 w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id="drGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#4F46E5" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#0055FF" stopOpacity="0.08" />
            </linearGradient>
          </defs>
          <polygon points="210,18 338,110 210,198 145,110" fill="url(#drGrad)" stroke="#818CF8" strokeOpacity="0.4" strokeWidth="1.2" />
          <polygon points="150,42 252,110 150,178 90,110" fill="none" stroke="#38BDF8" strokeOpacity="0.4" strokeWidth="1.2" />
          <line x1="36" y1="165" x2="320" y2="48" stroke="#FFCC00" strokeOpacity="0.45" strokeWidth="1.2" strokeDasharray="5 7" />
        </svg>
      )}

      {category === 'mobility' && (
        <svg viewBox="0 0 360 220" className="absolute inset-0 w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id="mbGrad" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="#FFCC00" stopOpacity="0.85" />
              <stop offset="55%" stopColor="#38BDF8" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#0055FF" stopOpacity="0.9" />
            </linearGradient>
          </defs>
          <circle cx="88" cy="140" r="6" fill="#FFCC00" />
          <circle cx="268" cy="70" r="5" fill="#38BDF8" />
          <circle cx="212" cy="52" r="4" fill="#60A5FA" />
          <circle cx="298" cy="126" r="4" fill="#818CF8" />
          <path d="M88 140 Q 150 42, 268 70" fill="none" stroke="url(#mbGrad)" strokeWidth="2" />
          <path d="M88 140 Q 130 62, 212 52" fill="none" stroke="#38BDF8" strokeOpacity="0.55" strokeWidth="1.3" strokeDasharray="4 4" />
          <path d="M88 140 Q 190 92, 298 126" fill="none" stroke="#818CF8" strokeOpacity="0.5" strokeWidth="1.3" />
        </svg>
      )}

      {/* Large sharp editorial index + action code */}
      <span className="relative font-display text-6xl font-black tracking-tighter text-white/14 leading-none select-none tabular-nums">
        {CATEGORY_INDEX[category]}
      </span>
      <span className="relative text-[11px] font-bold tracking-[0.12em] uppercase text-[#FFCC00] bg-[#03050C]/90 border border-white/15 px-2.5 py-1 rounded">
        {code}
      </span>
    </div>
  );
}

export function resolveProjectText(
  project: ProjectRecord,
  lang: LanguageCode,
  t: TranslationPack,
) {
  if (project.i18nKey && t.projects.items[project.i18nKey]) {
    const localized = t.projects.items[project.i18nKey];
    return {
      title: localized.title,
      summary: localized.summary,
      detail: localized.detail,
      outcomes: localized.outcomes,
      programLabel: localized.programLabel,
    };
  }

  const useEn = lang !== 'tr' && project.titleEn && project.titleEn.trim().length > 0;
  const useEnSummary = lang !== 'tr' && project.summaryEn && project.summaryEn.trim().length > 0;

  return {
    title: useEn ? project.titleEn! : project.title,
    summary: useEnSummary ? project.summaryEn! : project.summary,
    detail: useEnSummary ? project.summaryEn! : project.summary,
    outcomes: [] as string[],
    programLabel: project.programCode || t.projects.categories[project.category],
  };
}

export function ProjectCard({ project, lang, t, onSelect }: ProjectCardProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const copy = resolveProjectText(project, lang, t);
  const categoryLabel = t.projects.categories[project.category];
  const hasRealImage = Boolean(project.imageUrl && project.imageUrl.trim() && !imgFailed);

  return (
    <TiltCard
      maxTilt={5}
      sheenColor="rgba(56, 189, 248, 0.16)"
      role="button"
      tabIndex={0}
      onClick={() => onSelect(project)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(project);
        }
      }}
      className="group surface-obsidian rounded-xl flex flex-col cursor-pointer hover:border-sky-400/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFCC00]"
    >
      {/* Crisp top accent rule */}
      <div className={`h-1 w-full bg-gradient-to-r ${CATEGORY_TOP_BAR[project.category]}`} />

      {/* Graphic artwork header OR real school photo added by Admin */}
      <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-white/10">
        {hasRealImage ? (
          <>
            <img
              src={project.imageUrl}
              alt={copy.title}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#03050C]/85 via-transparent to-transparent" />
            <span className="absolute bottom-3 right-4 text-[11px] font-bold tracking-[0.12em] uppercase text-[#FFCC00] bg-[#03050C]/85 border border-white/15 px-2.5 py-1 rounded">
              {project.programCode}
            </span>
          </>
        ) : (
          <CategoryArtwork category={project.category} code={project.programCode} />
        )}
      </div>

      {/* Card body */}
      <div className="p-6 flex flex-col flex-1">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-400 mb-3 tabular-nums">
          <span className="text-sky-300 font-semibold">{categoryLabel}</span>
          <span aria-hidden="true">·</span>
          <span>{project.year}</span>
        </div>

        <h3 className="font-display text-xl font-bold text-white leading-snug mb-2.5 group-hover:text-sky-300 transition-colors">
          {copy.title}
        </h3>

        <p className="text-sm text-slate-300/90 leading-relaxed flex-1 mb-6">
          {copy.summary}
        </p>

        <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-bold text-[#FFCC00]">
          <span>{t.projects.viewDetails}</span>
          <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </div>
    </TiltCard>
  );
}
