import {useEffect, useState} from 'react';
import {Globe} from 'lucide-react';
import {BookEdition, CONTENT, EXTERNAL_LINKS, Language} from './data/content';
import {MonographHero} from './components/MonographHero';
import {BookSection} from './components/BookSection';
import {ScienceSection} from './components/ScienceSection';
import {GenerativeArtSection} from './components/GenerativeArtSection';
import {PatronageSection} from './components/PatronageSection';
import {DomainAcquisitionSection} from './components/DomainAcquisitionSection';

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'en';
  try {
    const saved = window.localStorage.getItem('mescaline_si_lang');
    if (saved === 'en' || saved === 'es') return saved;
    if (window.navigator.language.toLowerCase().startsWith('es')) return 'es';
  } catch {
    // Ignore storage access errors
  }
  return 'en';
}

export default function App() {
  const [lang, setLang] = useState<Language>(getInitialLanguage);
  const [selectedEdition, setSelectedEdition] = useState<BookEdition>(getInitialLanguage);
  const [showToc, setShowToc] = useState(false);

  const copy = CONTENT[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem('mescaline_si_lang', lang);
    } catch {
      // Ignore storage access errors
    }
  }, [lang]);

  const handleLanguageChange = (nextLang: Language) => {
    setLang(nextLang);
    setSelectedEdition(nextLang);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#090c0a] text-[#e7ece8]">
      {/* 3-Zone Top Bar */}
      <header className="w-full border-b border-[#161f1a] bg-[#090c0a]/95 backdrop-blur-sm sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-element Wordmark */}
          <a
            href="#monograph"
            className="font-serif text-lg sm:text-xl text-[#f2f6f3] tracking-tight whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
          >
            mescaline.si
          </a>

          {/* Zone 2: Concise Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-xs sm:text-sm text-neutral-300"
          >
            <a
              href="#monograph"
              className="hover:text-emerald-300 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {copy.nav.monograph}
            </a>
            <a
              href="#science"
              className="hover:text-emerald-300 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {copy.nav.science}
            </a>
            <a
              href="#generative-art"
              className="hover:text-emerald-300 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {copy.nav.art}
            </a>
            <a
              href="#domain"
              className="hover:text-emerald-300 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {copy.nav.domain}
            </a>
          </nav>

          {/* Zone 3: Language Selector (EN / ES) */}
          <div className="flex items-center gap-2 shrink-0">
            <Globe className="w-3.5 h-3.5 text-emerald-400/80 hidden sm:block shrink-0" aria-hidden="true" />
            <div
              role="group"
              aria-label="Language selector"
              className="inline-flex items-center p-0.5 bg-[#101512] border border-[#1d2721]"
            >
              <button
                type="button"
                onClick={() => handleLanguageChange('en')}
                aria-pressed={lang === 'en'}
                className={`px-2.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
                  lang === 'en'
                    ? 'bg-emerald-400 text-[#05140d]'
                    : 'text-neutral-300 hover:text-white'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => handleLanguageChange('es')}
                aria-pressed={lang === 'es'}
                className={`px-2.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
                  lang === 'es'
                    ? 'bg-emerald-400 text-[#05140d]'
                    : 'text-neutral-300 hover:text-white'
                }`}
              >
                ES
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Editorial Content */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-5 sm:px-8">
        <MonographHero
          copy={copy.hero}
          metrics={copy.metrics}
          selectedEdition={selectedEdition}
          onSelectEdition={setSelectedEdition}
          showToc={showToc}
          onToggleToc={() => setShowToc((prev) => !prev)}
        />

        <BookSection lang={lang} />

        <ScienceSection copy={copy.science} />

        <GenerativeArtSection copy={copy.generativeArt} />

        <PatronageSection copy={copy.patronage} />

        <DomainAcquisitionSection copy={copy.domain} />
      </main>

      {/* Editorial Footer */}
      <footer className="w-full border-t border-[#161f1a] mt-8">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-neutral-400">
          <p>
            <span aria-hidden="true" className="mr-1.5">
              🌵
            </span>
            {copy.footer.rightsPrefix}
            <a
              href={EXTERNAL_LINKS.vaStudio}
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-200 hover:text-emerald-300 underline underline-offset-4 transition-colors"
            >
              {copy.footer.studioLabel}
            </a>
            {copy.footer.rightsSuffix}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
            <a
              href={EXTERNAL_LINKS.vaStudio}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-emerald-300 transition-colors whitespace-nowrap"
            >
              {copy.footer.studioLink}
            </a>
            <span aria-hidden="true" className="text-neutral-700">
              ·
            </span>
            <a
              href={EXTERNAL_LINKS.generativeArt}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-emerald-300 transition-colors whitespace-nowrap"
            >
              {copy.footer.artLink}
            </a>
            <span aria-hidden="true" className="text-neutral-700">
              ·
            </span>
            <a
              href={EXTERNAL_LINKS.spaceshipDomain}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-amber-300 transition-colors whitespace-nowrap"
            >
              {copy.footer.domainLink}
            </a>
            <span aria-hidden="true" className="text-neutral-700">
              ·
            </span>
            <a
              href={`mailto:${EXTERNAL_LINKS.email}`}
              className="hover:text-emerald-300 transition-colors whitespace-nowrap"
            >
              {EXTERNAL_LINKS.email}
            </a>
            <span aria-hidden="true" className="text-neutral-700">
              ·
            </span>
            <a href="/sitemap.xml" className="hover:text-emerald-300 transition-colors whitespace-nowrap">
              {copy.footer.sitemap}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
