import { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import type { LanguageCode } from '../types/portal';

type TappingPointId = 'forehead' | 'temples' | 'chin' | 'chest';

interface PointDef {
  id: TappingPointId;
  order: number;
  cx: number;
  cy: number;
  /** Optional mirror coordinate (for temples) */
  mirrorX?: number;
  label: Record<LanguageCode, string>;
  tip: Record<LanguageCode, string>;
}

const TAPPING_POINTS: PointDef[] = [
  {
    id: 'forehead',
    order: 1,
    cx: 120,
    cy: 72,
    label: {
      tr: 'Alın',
      en: 'Forehead',
      de: 'Stirn',
      fr: 'Front',
      es: 'Frente',
      it: 'Fronte',
      pl: 'Czoło',
    },
    tip: {
      tr: 'İki parmak ucuyla alnın orta bölgesine ritmik ve yumuşak vuruşlar yapın.',
      en: 'Tap gently and rhythmically on the center of the forehead with two fingertips.',
      de: 'Klopfen Sie sanft und rhythmisch mit zwei Fingern auf die Mitte der Stirn.',
      fr: 'Tapotez doucement et en rythme le centre du front avec deux doigts.',
      es: 'Dé toques suaves y rítmicos en el centro de la frente con dos dedos.',
      it: 'Picchietta delicatamente e a ritmo al centro della fronte con due dita.',
      pl: 'Stukaj delikatnie i rytmicznie dwoma palcami w środek czoła.',
    },
  },
  {
    id: 'temples',
    order: 2,
    cx: 81,
    cy: 93,
    mirrorX: 159,
    label: {
      tr: 'Şakaklar',
      en: 'Temples',
      de: 'Schläfen',
      fr: 'Tempes',
      es: 'Sienes',
      it: 'Tempie',
      pl: 'Skronie',
    },
    tip: {
      tr: 'Her iki elin parmak uçlarıyla şakaklara aynı anda hafifçe dokunun.',
      en: 'Gently tap both temples at the same time using your fingertips.',
      de: 'Klopfen Sie gleichzeitig mit den Fingerspitzen sanft auf beide Schläfen.',
      fr: 'Tapotez simultanément les deux tempes du bout des doigts.',
      es: 'Toque suavemente ambas sienes al mismo tiempo con las yemas de los dedos.',
      it: 'Picchietta entrambe le tempie contemporaneamente con la punta delle dita.',
      pl: 'Jednocześnie i delikatnie opukuj obie skronie opuszkami palców.',
    },
  },
  {
    id: 'chin',
    order: 3,
    cx: 120,
    cy: 146,
    label: {
      tr: 'Çene',
      en: 'Chin',
      de: 'Kinn',
      fr: 'Menton',
      es: 'Barbilla',
      it: 'Mento',
      pl: 'Broda',
    },
    tip: {
      tr: 'Alt dudağın hemen altına, çene çukuruna sakin bir ritimle dokunun.',
      en: 'Tap calmly on the center point just below the lower lip on the chin.',
      de: 'Klopfen Sie ruhig auf die Mitte des Kinns direkt unter der Unterlippe.',
      fr: 'Tapotez calmement le creux du menton juste sous la lèvre inférieure.',
      es: 'Dé toques tranquilos en el centro de la barbilla, bajo el labio inferior.',
      it: 'Picchietta con calma al centro del mento, sotto il labbro inferiore.',
      pl: 'Stukaj spokojnie w środek brody tuż pod dolną wargą.',
    },
  },
  {
    id: 'chest',
    order: 4,
    cx: 120,
    cy: 214,
    label: {
      tr: 'Göğüs',
      en: 'Chest',
      de: 'Brust',
      fr: 'Poitrine',
      es: 'Pecho',
      it: 'Petto',
      pl: 'Klatka piersiowa',
    },
    tip: {
      tr: 'Derin bir nefes eşliğinde göğüs kemiğinin üst kısmına hafif ritimle dokunun.',
      en: 'While breathing deeply, tap lightly along the upper center of the chest.',
      de: 'Atmen Sie tief durch und klopfen Sie sanft auf den oberen Brustbereich.',
      fr: 'En respirant profondément, tapotez légèrement le haut de la poitrine.',
      es: 'Mientras respira profundo, toque suavemente la parte superior del pecho.',
      it: 'Respirando profondamente, picchietta leggermente la parte alta del petto.',
      pl: 'Oddychając głęboko, delikatnie opukuj górną środkową część klatki piersiowej.',
    },
  },
];

const UI_COPY: Record<
  LanguageCode,
  { heading: string; sub: string; start: string; pause: string }
> = {
  tr: {
    heading: '4 Noktalı Tapping Gösterimi',
    sub: 'Sırayla alın, şakaklar, çene ve göğüs noktalarına tıklayarak temel ritim uygulamasını inceleyebilirsiniz.',
    start: 'Sıralı Gösterimi Başlat',
    pause: 'Durdur',
  },
  en: {
    heading: '4-Point Tapping Guide',
    sub: 'Click forehead, temples, chin, and chest in sequence to explore the core rhythmic practice.',
    start: 'Play Sequence',
    pause: 'Pause',
  },
  de: {
    heading: '4-Punkte-Tapping-Übersicht',
    sub: 'Wählen Sie Stirn, Schläfen, Kinn und Brust, um die Grundübung Schritt für Schritt zu sehen.',
    start: 'Abfolge starten',
    pause: 'Stopp',
  },
  fr: {
    heading: 'Guide de tapping en 4 points',
    sub: 'Sélectionnez le front, les tempes, le menton et la poitrine pour découvrir la séquence.',
    start: 'Lancer la séquence',
    pause: 'Pause',
  },
  es: {
    heading: 'Guía de tapping en 4 puntos',
    sub: 'Pulse frente, sienes, barbilla y pecho para recorrer la práctica rítmica básica.',
    start: 'Iniciar secuencia',
    pause: 'Pausar',
  },
  it: {
    heading: 'Guida al tapping in 4 punti',
    sub: 'Seleziona fronte, tempie, mento e petto per esplorare la sequenza ritmica di base.',
    start: 'Avvia sequenza',
    pause: 'Pausa',
  },
  pl: {
    heading: '4-punktowy pokaz tappingu',
    sub: 'Kliknij czoło, skronie, brodę i klatkę piersiową, aby poznać podstawową sekwencję.',
    start: 'Uruchom sekwencję',
    pause: 'Zatrzymaj',
  },
};

export function TappingDemo({ lang }: { lang: LanguageCode }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing) return;
    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setPlaying(false);
      return;
    }
    const id = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % TAPPING_POINTS.length);
    }, 2400);
    return () => window.clearInterval(id);
  }, [playing]);

  const active = TAPPING_POINTS[activeIndex];
  const ui = UI_COPY[lang];

  return (
    <div className="surface-cobalt rounded-xl p-6 sm:p-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Minimalist geometric SVG silhouette with strictly 4 tapping points */}
        <div className="lg:col-span-5 flex flex-col items-center">
          <div className="relative w-full max-w-[260px] aspect-[240/270] rounded-xl bg-[#03050C]/85 border border-white/12 p-3">
            <svg
              viewBox="0 0 240 270"
              className="w-full h-full"
              role="img"
              aria-label={ui.heading}
            >
              {/* Crisp minimal head & shoulders outline */}
              <path
                d="M120 34 C88 34, 68 62, 68 96 C68 128, 88 158, 120 158 C152 158, 172 128, 172 96 C172 62, 152 34, 120 34 Z"
                fill="rgba(0, 51, 153, 0.22)"
                stroke="rgba(148, 163, 184, 0.5)"
                strokeWidth="1.8"
              />
              {/* Neck */}
              <path
                d="M103 155 L101 182 M137 155 L139 182"
                stroke="rgba(148, 163, 184, 0.45)"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              {/* Shoulders & upper chest */}
              <path
                d="M36 254 C44 206, 70 184, 101 182 L139 182 C170 184, 196 206, 204 254"
                fill="rgba(0, 51, 153, 0.16)"
                stroke="rgba(148, 163, 184, 0.5)"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              {/* Soft minimalist brow / eyes / mouth guides */}
              <line x1="94" y1="95" x2="106" y2="95" stroke="rgba(148, 163, 184, 0.28)" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="134" y1="95" x2="146" y2="95" stroke="rgba(148, 163, 184, 0.28)" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M109 130 Q120 135 131 130" fill="none" stroke="rgba(148, 163, 184, 0.28)" strokeWidth="1.4" strokeLinecap="round" />

              {/* Strictly 4 interactive tapping nodes: Forehead, Temples, Chin, Chest */}
              {TAPPING_POINTS.map((pt, idx) => {
                const isActive = idx === activeIndex;
                const coords = pt.mirrorX
                  ? [
                      { x: pt.cx, y: pt.cy },
                      { x: pt.mirrorX, y: pt.cy },
                    ]
                  : [{ x: pt.cx, y: pt.cy }];

                return (
                  <g
                    key={pt.id}
                    onClick={() => {
                      setActiveIndex(idx);
                      setPlaying(false);
                    }}
                    className="cursor-pointer"
                  >
                    {coords.map((c, k) => (
                      <g key={k}>
                        {isActive && (
                          <circle
                            cx={c.x}
                            cy={c.y}
                            r="18"
                            fill="rgba(255, 204, 0, 0.16)"
                            stroke="#FFCC00"
                            strokeWidth="1.4"
                            className="animate-ping"
                            style={{ transformOrigin: `${c.x}px ${c.y}px`, animationDuration: '1.6s' }}
                          />
                        )}
                        <circle
                          cx={c.x}
                          cy={c.y}
                          r={isActive ? 8.5 : 6}
                          fill={isActive ? '#FFCC00' : '#0055FF'}
                          stroke="#FFFFFF"
                          strokeWidth={isActive ? 2 : 1.2}
                        />
                      </g>
                    ))}
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* Interactive Step List & Instructions */}
        <div className="lg:col-span-7 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-display text-2xl font-bold text-white mb-1">
                {ui.heading}
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed max-w-xl">
                {ui.sub}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setPlaying((v) => !v)}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold text-[#03050C] bg-[#FFCC00] hover:bg-[#FFD942] rounded-md transition-colors shrink-0 cursor-pointer"
            >
              {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
              <span>{playing ? ui.pause : ui.start}</span>
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {TAPPING_POINTS.map((pt, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={pt.id}
                  type="button"
                  onClick={() => {
                    setActiveIndex(idx);
                    setPlaying(false);
                  }}
                  className={`px-3 py-3 rounded-lg border text-left transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#003399] border-[#FFCC00] text-white'
                      : 'bg-[#03050C]/70 border-white/12 text-slate-300 hover:border-white/30 hover:text-white'
                  }`}
                >
                  <span className="block text-[11px] font-bold text-[#FFCC00] tabular-nums mb-0.5">
                    0{pt.order}
                  </span>
                  <span className="block text-sm font-bold truncate">
                    {pt.label[lang]}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="bg-[#03050C]/75 border border-white/12 rounded-lg p-4">
            <p className="text-xs font-bold text-sky-300 uppercase tracking-wider mb-1 tabular-nums">
              {active.order} / 4 · {active.label[lang]}
            </p>
            <p className="text-sm text-slate-200 leading-relaxed">
              {active.tip[lang]}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
