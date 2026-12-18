import { useState, useRef, useEffect } from 'react';
import { ChevronDown, Menu, ShieldCheck, X } from 'lucide-react';
import type { LanguageCode } from '../types/portal';
import { LANGUAGES, type TranslationPack } from '../data/translations';
import { ErasmusWordmark, EuFundedLockup, LanguageFlag } from './FlagsAndEmblems';

interface NavbarProps {
  lang: LanguageCode;
  onChangeLang: (lang: LanguageCode) => void;
  t: TranslationPack;
  onOpenAdmin: () => void;
}

export function Navbar({ lang, onChangeLang, t, onOpenAdmin }: NavbarProps) {
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const langDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (langDropdownRef.current && !langDropdownRef.current.contains(e.target as Node)) {
        setLangMenuOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLangMenuOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  const navItems = [
    { href: '#home', label: t.nav.home },
    { href: '#capacity', label: t.nav.capacity },
    { href: '#projects', label: t.nav.projects },
    { href: '#media', label: t.nav.media },
    { href: '#announcements', label: t.nav.announcements },
    { href: '#contact', label: t.nav.contact },
  ];

  const currentLang = LANGUAGES.find((l) => l.code === lang) || LANGUAGES[0];

  return (
    <header className="sticky top-0 z-40 bg-[#03050C]/92 backdrop-blur-xl border-b border-white/12">
      {/* Subtle authentic EU blue-to-gold hairline rule */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-[linear-gradient(90deg,transparent_0%,#0055FF_28%,#38BDF8_55%,#FFCC00_82%,transparent_100%)] opacity-80"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-[74px] flex items-center justify-between gap-4">
        {/* Authentic EU Co-Funded Flag + Erasmus+ Wordmark */}
        <a
          href="#home"
          className="flex items-center gap-3 min-w-0 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFCC00] rounded-sm"
        >
          <div className="hidden sm:flex items-center gap-3">
            <EuFundedLockup lang={lang} compact />
            <span aria-hidden="true" className="h-7 w-px bg-white/18" />
          </div>
          <div className="flex flex-col leading-none min-w-0">
            <ErasmusWordmark compact />
            <span className="text-[10.5px] font-medium text-sky-300/90 mt-0.5 whitespace-nowrap truncate max-w-[180px] sm:max-w-[210px]">
              {t.schoolShort}
            </span>
          </div>
        </a>

        {/* Clean Single-Line Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden xl:flex items-center gap-5 text-[13.5px] font-medium text-slate-300"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:text-white hover:border-[#FFCC00] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Controls: Flag Language Selector + Admin */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="relative" ref={langDropdownRef}>
            <button
              type="button"
              onClick={() => setLangMenuOpen((v) => !v)}
              aria-expanded={langMenuOpen}
              aria-haspopup="listbox"
              aria-label="Language selector"
              className="inline-flex items-center gap-2 px-2.5 sm:px-3 py-2 text-xs font-semibold text-white bg-white/[0.06] hover:bg-white/[0.12] border border-white/16 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <LanguageFlag code={currentLang.code} />
              <span>{currentLang.shortLabel}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-150 ${
                  langMenuOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {langMenuOpen && (
              <div
                role="listbox"
                aria-label="Select portal language"
                className="absolute right-0 mt-2 w-44 bg-[#070C1A] border border-white/18 rounded-lg shadow-2xl py-1.5 z-50"
              >
                {LANGUAGES.map((item) => {
                  const active = item.code === lang;
                  return (
                    <button
                      key={item.code}
                      type="button"
                      role="option"
                      aria-selected={active}
                      onClick={() => {
                        onChangeLang(item.code);
                        setLangMenuOpen(false);
                      }}
                      className={`w-full flex items-center justify-between px-3.5 py-2 text-sm transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#003399] text-white font-semibold'
                          : 'text-slate-300 hover:bg-white/[0.08] hover:text-white'
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <LanguageFlag code={item.code} />
                        <span>{item.nativeName}</span>
                      </span>
                      <span className="text-[11px] font-medium text-slate-400">
                        {item.shortLabel}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={onOpenAdmin}
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-[#03050C] bg-[#FFCC00] hover:bg-[#FFD942] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>{t.nav.admin}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-white/16 text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="xl:hidden border-t border-white/12 bg-[#03050C]">
          <nav className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1">
            <div className="sm:hidden pb-3 mb-2 border-b border-white/10">
              <EuFundedLockup lang={lang} compact />
            </div>
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2.5 text-sm font-medium text-slate-200 hover:text-white hover:bg-white/[0.08] rounded-md transition-colors"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenAdmin();
              }}
              className="mt-2 sm:hidden inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-bold text-[#03050C] bg-[#FFCC00] rounded-md cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>{t.nav.admin}</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
