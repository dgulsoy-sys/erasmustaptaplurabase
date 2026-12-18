import { ArrowUpRight, ExternalLink, Globe, Instagram, Music, Youtube } from 'lucide-react';
import type { MediaItem, SocialChannel } from '../data/seedData';
import type { LanguageCode } from '../types/portal';
import type { TranslationPack } from '../data/translations';
import { TappingDemo } from './TappingDemo';

interface MediaShowcaseProps {
  lang: LanguageCode;
  t: TranslationPack;
  mediaItems: MediaItem[];
  socialChannels: SocialChannel[];
}

function extractYouTubeId(url: string): string | null {
  try {
    const parsed = new URL(url.trim());
    if (parsed.hostname.includes('youtu.be')) {
      return parsed.pathname.replace('/', '') || null;
    }
    if (parsed.hostname.includes('youtube.com')) {
      const v = parsed.searchParams.get('v');
      if (v) return v;
      const parts = parsed.pathname.split('/').filter(Boolean);
      const embedIdx = parts.indexOf('embed');
      if (embedIdx >= 0 && parts[embedIdx + 1]) return parts[embedIdx + 1];
    }
  } catch {
    return null;
  }
  return null;
}

function getSocialIcon(id: SocialChannel['id']) {
  if (id === 'instagram') return Instagram;
  if (id === 'youtube') return Youtube;
  if (id === 'web') return Globe;
  return ArrowUpRight;
}

function getSocialAccent(id: SocialChannel['id']) {
  if (id === 'instagram') return 'from-[#0055FF] via-[#4F46E5] to-[#EC4899]';
  if (id === 'youtube') return 'from-[#003399] to-[#EF4444]';
  if (id === 'x') return 'from-[#0F172A] to-[#38BDF8]';
  return 'from-[#003399] to-[#FFCC00]';
}

export function MediaShowcase({ lang, t, mediaItems, socialChannels }: MediaShowcaseProps) {
  return (
    <section
      id="media"
      className="relative py-20 lg:py-28 bg-[#050914] border-y border-white/10 overflow-hidden"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 grid-architectural opacity-60" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/4 w-[520px] h-[360px] rounded-full bg-[#0055FF]/18 blur-[120px]"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Header */}
        <div className="max-w-2xl">
          <p className="text-xs font-bold text-[#FFCC00] uppercase tracking-[0.16em] mb-3">
            {t.media.eyebrow}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight mb-3">
            {t.media.title}
          </h2>
          <p className="text-[15px] text-slate-300 leading-relaxed">
            {t.media.subtitle}
          </p>
        </div>

        {/* Real Verified YouTube Song & Tapping Videos */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
          {mediaItems.map((item) => {
            const ytId = item.url ? extractYouTubeId(item.url) : null;
            const hasUrl = Boolean(item.url && item.url.trim().startsWith('https://'));

            return (
              <article
                key={item.id}
                className="surface-obsidian rounded-xl overflow-hidden flex flex-col"
              >
                <div className="h-1 w-full bg-gradient-to-r from-[#003399] via-[#38BDF8] to-[#FFCC00]" />

                {ytId ? (
                  <div className="aspect-video w-full bg-black border-b border-white/10">
                    <iframe
                      src={`https://www.youtube-nocookie.com/embed/${ytId}?rel=0`}
                      title={item.title}
                      loading="lazy"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full border-0"
                    />
                  </div>
                ) : (
                  <div className="aspect-video w-full bg-[#03050C] border-b border-white/10 flex flex-col items-center justify-center p-6 text-slate-400">
                    <Music className="w-9 h-9 text-[#FFCC00] mb-2" />
                    <span className="text-xs font-medium">{item.duration}</span>
                  </div>
                )}

                <div className="p-6 flex flex-col flex-1 justify-between gap-4">
                  <div>
                    <h3 className="font-display text-lg font-bold text-white leading-snug mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-300/85 leading-relaxed">
                      {item.subtitle}
                    </p>
                  </div>

                  {hasUrl && (
                    <div className="pt-3 border-t border-white/10">
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FFCC00] hover:underline"
                      >
                        <span>YouTube’da Aç</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {/* Interactive 4-Point Tapping Demo (Alın, Şakaklar, Çene, Göğüs) */}
        <TappingDemo lang={lang} />

        {/* Real Social Media Channels (@HadiTapTapYap & @igmo06) */}
        <div className="pt-10 border-t border-white/12">
          <div className="max-w-2xl mb-7">
            <p className="text-xs font-bold text-sky-400 uppercase tracking-[0.16em] mb-2">
              {t.media.socialEyebrow}
            </p>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mb-2">
              {t.media.socialTitle}
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              {t.media.socialSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl">
            {socialChannels.map((ch) => {
              const Icon = getSocialIcon(ch.id);
              const validHref = ch.url && ch.url.startsWith('https://') ? ch.url : '#media';
              return (
                <a
                  key={ch.id}
                  href={validHref}
                  target={validHref.startsWith('https://') ? '_blank' : undefined}
                  rel={validHref.startsWith('https://') ? 'noopener noreferrer' : undefined}
                  className="group surface-obsidian rounded-xl overflow-hidden flex flex-col hover:border-sky-400/50 transition-colors"
                >
                  <div className={`h-1 w-full bg-gradient-to-r ${getSocialAccent(ch.id)}`} />
                  <div className="p-5 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className="w-11 h-11 rounded-lg bg-white/[0.06] border border-white/12 flex items-center justify-center text-white group-hover:text-[#FFCC00] transition-colors shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-white truncate">{ch.label}</p>
                        <p className="text-xs text-sky-300 truncate">{ch.handle}</p>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-[#FFCC00] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
