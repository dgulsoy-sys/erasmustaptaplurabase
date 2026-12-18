import { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, X } from 'lucide-react';
import type { LanguageCode, ProjectRecord } from '../types/portal';
import type { TranslationPack } from '../data/translations';
import { resolveProjectText } from './ProjectCard';

interface ProjectModalProps {
  project: ProjectRecord | null;
  lang: LanguageCode;
  t: TranslationPack;
  onClose: () => void;
  onContactClick: () => void;
}

export function ProjectModal({
  project,
  lang,
  t,
  onClose,
  onContactClick,
}: ProjectModalProps) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  const copy = resolveProjectText(project, lang, t);
  const hasRealImage = Boolean(project.imageUrl && project.imageUrl.trim() && !imgFailed);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#070C1A] text-white rounded-xl shadow-2xl border border-white/15"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="h-1 w-full bg-[linear-gradient(90deg,#003399_0%,#0077FF_45%,#38BDF8_75%,#FFCC00_100%)]" />

        <button
          type="button"
          onClick={onClose}
          aria-label={t.projects.close}
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-md bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {hasRealImage && (
          <div className="aspect-[16/9] w-full bg-[#03050C] overflow-hidden border-b border-white/10">
            <img
              src={project.imageUrl}
              alt={copy.title}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-400 mb-3 tabular-nums">
            <span className="text-[#FFCC00] font-bold">{copy.programLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{t.projects.categories[project.category]}</span>
            <span aria-hidden="true">·</span>
            <span>{project.year}</span>
          </div>

          <h2
            id="project-modal-title"
            className="font-display text-2xl sm:text-3xl font-bold text-white leading-snug mb-4 pr-10"
          >
            {copy.title}
          </h2>

          <p className="text-[15px] text-slate-300 leading-relaxed mb-6">
            {copy.detail}
          </p>

          {copy.outcomes.length > 0 && (
            <div className="mb-8 pt-5 border-t border-white/10">
              <h3 className="text-sm font-bold text-sky-300 mb-3">
                {t.projects.outcomesHeading}
              </h3>
              <ul className="space-y-2.5">
                {copy.outcomes.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-200 leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-[#FFCC00] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-white/10">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 text-sm font-semibold text-slate-300 hover:text-white hover:bg-white/10 rounded-md transition-colors cursor-pointer"
            >
              {t.projects.close}
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onContactClick();
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-[#03050C] bg-[#FFCC00] hover:bg-[#FFD942] rounded-md transition-colors cursor-pointer"
            >
              <span>{t.projects.contactCta}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
