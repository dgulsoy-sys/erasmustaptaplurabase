import type { LanguageCode } from '../types/portal';

/** Exact official-proportion European Union Flag (3:2 ratio, 12 upright 5-pointed gold stars on Reflex Blue #003399) */
export function EuFlag({ className = 'w-14 h-9' }: { className?: string }) {
  const stars = Array.from({ length: 12 }, (_, idx) => {
    const angle = (idx * 30 - 90) * (Math.PI / 180);
    const cx = 27 + Math.cos(angle) * 12;
    const cy = 18 + Math.sin(angle) * 12;
    const points: string[] = [];
    // All EU stars stand upright pointing straight up
    for (let k = 0; k < 10; k++) {
      const r = k % 2 === 0 ? 2.0 : 0.78;
      const a = (k * 36 - 90) * (Math.PI / 180);
      points.push(`${(cx + Math.cos(a) * r).toFixed(2)},${(cy + Math.sin(a) * r).toFixed(2)}`);
    }
    return points.join(' ');
  });

  return (
    <svg viewBox="0 0 54 36" className={className} role="img" aria-label="European Union Flag">
      <rect width="54" height="36" fill="#003399" />
      {stars.map((pts, i) => (
        <polygon key={i} points={pts} fill="#FFCC00" />
      ))}
    </svg>
  );
}

/** Authentic standard EU co-funding lockup used in official Erasmus+ headers and portals */
export function EuFundedLockup({
  lang,
  compact = false,
}: {
  lang: LanguageCode;
  compact?: boolean;
}) {
  const labels: Record<LanguageCode, [string, string]> = {
    tr: ['Avrupa Birliği tarafından', 'finanse edilmektedir'],
    en: ['Co-funded by the', 'European Union'],
    de: ['Kofinanziert von der', 'Europäischen Union'],
    fr: ['Cofinancé par', 'l’Union européenne'],
    es: ['Cofinanciado por', 'la Unión Europea'],
    it: ['Cofinanziato dall’', 'Unione europea'],
    pl: ['Współfinansowane przez', 'Unię Europejską'],
  };
  const [line1, line2] = labels[lang];

  return (
    <div className="inline-flex items-center gap-2 shrink-0 select-none">
      <EuFlag
        className={`${
          compact ? 'w-9 h-6' : 'w-11 h-[30px]'
        } shrink-0 border border-white/25 rounded-[1px]`}
      />
      <div
        className={`flex flex-col leading-[1.12] text-white font-semibold tracking-[-0.01em] ${
          compact ? 'text-[9.5px]' : 'text-[10.5px]'
        }`}
      >
        <span>{line1}</span>
        <span>{line2}</span>
      </div>
    </div>
  );
}

/** Clean standard Erasmus+ typographic wordmark (official-inspired clean blue/gold editorial mark) */
export function ErasmusWordmark({ compact = false }: { compact?: boolean }) {
  return (
    <div className="inline-flex items-baseline gap-0.5 shrink-0 select-none font-display">
      <span
        className={`font-extrabold tracking-tight text-white ${
          compact ? 'text-[17px]' : 'text-[22px]'
        }`}
      >
        Erasmus
      </span>
      <span
        className={`font-black text-[#FFCC00] leading-none ${
          compact ? 'text-[18px]' : 'text-[23px]'
        }`}
      >
        +
      </span>
    </div>
  );
}

/** Clean geometric vector emblem replacing EuCrest for backwards compatibility */
export function EuCrest({ className = 'w-10 h-7' }: { className?: string }) {
  return <EuFlag className={`${className} rounded-[1px] border border-white/20`} />;
}

/** Crisp vector mini-flags ensuring consistent display across Windows/macOS/Linux */
export function LanguageFlag({
  code,
  className = 'w-5 h-3.5 rounded-[2px] overflow-hidden shrink-0',
}: {
  code: LanguageCode;
  className?: string;
}) {
  switch (code) {
    case 'tr':
      return (
        <svg viewBox="0 0 24 16" className={className} aria-hidden="true">
          <rect width="24" height="16" fill="#E30A17" />
          <circle cx="9.2" cy="8" r="4" fill="#FFFFFF" />
          <circle cx="10.2" cy="8" r="3.2" fill="#E30A17" />
          <polygon
            points="14.5,6.3 15.1,7.7 16.6,7.7 15.4,8.6 15.8,10 14.5,9.1 13.2,10 13.6,8.6 12.4,7.7 13.9,7.7"
            fill="#FFFFFF"
          />
        </svg>
      );
    case 'en':
      return (
        <svg viewBox="0 0 24 16" className={className} aria-hidden="true">
          <rect width="24" height="16" fill="#012169" />
          <path d="M0,0 L24,16 M24,0 L0,16" stroke="#FFFFFF" strokeWidth="2.8" />
          <path d="M0,0 L24,16 M24,0 L0,16" stroke="#C8102E" strokeWidth="1.4" />
          <path d="M12,0 V16 M0,8 H24" stroke="#FFFFFF" strokeWidth="4.4" />
          <path d="M12,0 V16 M0,8 H24" stroke="#C8102E" strokeWidth="2.5" />
        </svg>
      );
    case 'de':
      return (
        <svg viewBox="0 0 24 16" className={className} aria-hidden="true">
          <rect width="24" height="5.34" y="0" fill="#111827" />
          <rect width="24" height="5.34" y="5.33" fill="#DD0000" />
          <rect width="24" height="5.34" y="10.66" fill="#FFCE00" />
        </svg>
      );
    case 'fr':
      return (
        <svg viewBox="0 0 24 16" className={className} aria-hidden="true">
          <rect width="8" height="16" x="0" fill="#002395" />
          <rect width="8" height="16" x="8" fill="#FFFFFF" />
          <rect width="8" height="16" x="16" fill="#ED2939" />
        </svg>
      );
    case 'es':
      return (
        <svg viewBox="0 0 24 16" className={className} aria-hidden="true">
          <rect width="24" height="4" y="0" fill="#AA151B" />
          <rect width="24" height="8" y="4" fill="#F1BF00" />
          <rect width="24" height="4" y="12" fill="#AA151B" />
          <rect width="2.2" height="3.2" x="5.5" y="6.4" rx="0.6" fill="#AA151B" />
        </svg>
      );
    case 'it':
      return (
        <svg viewBox="0 0 24 16" className={className} aria-hidden="true">
          <rect width="8" height="16" x="0" fill="#009246" />
          <rect width="8" height="16" x="8" fill="#FFFFFF" />
          <rect width="8" height="16" x="16" fill="#CE2B37" />
        </svg>
      );
    case 'pl':
      return (
        <svg viewBox="0 0 24 16" className={className} aria-hidden="true">
          <rect width="24" height="8" y="0" fill="#FFFFFF" />
          <rect width="24" height="8" y="8" fill="#DC143C" />
        </svg>
      );
  }
}
