import {ArrowUpRight, BookOpen, ChevronDown, ChevronUp, Sparkles} from 'lucide-react';
import {BookEdition, EXTERNAL_LINKS, LocaleContent} from '../data/content';
import {ResilientImage} from './ResilientImage';

interface MonographHeroProps {
  copy: LocaleContent['hero'];
  metrics: LocaleContent['metrics'];
  selectedEdition: BookEdition;
  onSelectEdition: (edition: BookEdition) => void;
  showToc: boolean;
  onToggleToc: () => void;
}

export function MonographHero({
  copy,
  metrics,
  selectedEdition,
  onSelectEdition,
  showToc,
  onToggleToc,
}: MonographHeroProps) {
  const primaryHref =
    selectedEdition === 'en' ? EXTERNAL_LINKS.amazonEn : EXTERNAL_LINKS.amazonEs;
  const primaryLabel = selectedEdition === 'en' ? copy.buyPrimaryEn : copy.buyPrimaryEs;
  const secondaryHref =
    selectedEdition === 'en' ? EXTERNAL_LINKS.amazonEs : EXTERNAL_LINKS.amazonEn;
  const secondaryLabel = selectedEdition === 'en' ? copy.buyOtherEs : copy.buyOtherEn;

  return (
    <section id="monograph" className="pt-10 md:pt-16 pb-14">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Left Column: Full Unclipped Book Cover Plate */}
        <div className="lg:col-span-5 flex flex-col items-center lg:items-start">
          <div className="w-full max-w-[390px] bg-[#101512] border border-[#1d2721] p-3 sm:p-4">
            <div className="bg-[#090c0a]">
              <ResilientImage
                src={EXTERNAL_LINKS.coverImage}
                alt={copy.title}
                fallbackTitle={copy.title}
                fallbackSubtitle="VA Studio · Monograph No. 01"
                className="w-full h-auto block object-contain"
              />
            </div>
            <div className="pt-3 flex items-center justify-between text-xs text-neutral-400">
              <span>{copy.coverCaption}</span>
              <span className="font-mono text-amber-400/90 tabular-nums">No. 01</span>
            </div>
          </div>
        </div>

        {/* Right Column: Editorial Copy & Dual-Edition Amazon Purchase Module */}
        <div className="lg:col-span-7 flex flex-col">
          <p className="text-xs tracking-[0.18em] uppercase text-emerald-400 mb-3">
            <a
              href={EXTERNAL_LINKS.vaStudio}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-emerald-300 underline underline-offset-4 transition-colors"
            >
              {copy.studioName}
            </a>
            <span aria-hidden="true" className="text-neutral-600 mx-2">
              ·
            </span>
            <span className="text-neutral-400">{copy.kicker}</span>
          </p>

          <h1 className="font-serif text-4xl sm:text-5xl text-[#f2f6f3] font-normal leading-[1.12] tracking-tight text-balance mb-5">
            {copy.title}
          </h1>

          <p className="text-neutral-300 text-base leading-relaxed font-light max-w-2xl mb-6">
            {copy.subtitle}
          </p>

          <div className="border-y border-[#1d2721] py-4 mb-8 max-w-2xl">
            <p className="text-[#f1f5f2] text-sm sm:text-base font-normal leading-relaxed">
              {copy.leadQuote}
            </p>
            <p className="text-emerald-300 text-sm font-medium mt-1.5">
              {copy.leadHighlight}
            </p>
          </div>

          {/* Contiguous Dual-Edition Purchase Module */}
          <div className="bg-[#101512] border border-[#1d2721] p-5 sm:p-6 max-w-2xl">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
              <span className="text-xs uppercase tracking-[0.16em] text-neutral-400 font-medium">
                {copy.editionSelectorLabel}
              </span>

              {/* Interactive Segmented Edition Switcher */}
              <div
                role="tablist"
                aria-label={copy.editionSelectorLabel}
                className="inline-flex items-center p-1 bg-[#090c0a] border border-[#1d2721] self-start sm:self-auto"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={selectedEdition === 'en'}
                  onClick={() => onSelectEdition('en')}
                  className={`px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
                    selectedEdition === 'en'
                      ? 'bg-emerald-400 text-[#05140d]'
                      : 'text-neutral-300 hover:text-white'
                  }`}
                >
                  {copy.englishEditionTab}
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={selectedEdition === 'es'}
                  onClick={() => onSelectEdition('es')}
                  className={`px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
                    selectedEdition === 'es'
                      ? 'bg-emerald-400 text-[#05140d]'
                      : 'text-neutral-300 hover:text-white'
                  }`}
                >
                  {copy.spanishEditionTab}
                </button>
              </div>
            </div>

            <p className="text-xs text-neutral-400 mb-5">
              {selectedEdition === 'en' ? copy.englishEditionNote : copy.spanishEditionNote}
            </p>

            {/* Primary Action Row: Active Amazon Edition + Direct Generative Art Portal */}
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={primaryHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2.5 bg-emerald-400 hover:bg-emerald-300 text-[#05140d] font-semibold text-xs sm:text-sm py-3.5 px-6 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
              >
                <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{primaryLabel}</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href={EXTERNAL_LINKS.generativeArt}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#161e19] hover:bg-[#1d2821] border border-[#2a3830] text-[#f1f5f2] font-medium text-xs sm:text-sm py-3.5 px-5 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
              >
                <Sparkles className="w-4 h-4 text-amber-400 shrink-0" aria-hidden="true" />
                <span>{copy.artPortalButton}</span>
                <ArrowUpRight className="w-4 h-4 text-neutral-400 shrink-0" aria-hidden="true" />
              </a>
            </div>

            {/* Direct Quick-Link to the Other Language Edition + TOC Toggle */}
            <div className="mt-5 pt-4 border-t border-[#1d2721] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-neutral-400">
                <span>{copy.buySecondaryLabel}</span>
                <a
                  href={secondaryHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-amber-300 hover:text-amber-200 underline underline-offset-4 inline-flex items-center gap-1 whitespace-nowrap"
                >
                  <span>{secondaryLabel}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>

              <button
                type="button"
                onClick={onToggleToc}
                aria-expanded={showToc}
                className="inline-flex items-center gap-1.5 text-neutral-300 hover:text-white transition-colors self-start sm:self-auto whitespace-nowrap shrink-0 cursor-pointer py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
              >
                <span>{showToc ? copy.tocToggleClose : copy.tocToggleOpen}</span>
                {showToc ? (
                  <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                )}
              </button>
            </div>

            {/* Expandable Monograph Index */}
            {showToc ? (
              <div className="mt-4 pt-4 border-t border-[#1d2721] grid grid-cols-1 sm:grid-cols-2 gap-4">
                {copy.chapters.map((chapter) => (
                  <div key={chapter.number} className="space-y-1">
                    <div className="flex items-baseline gap-2">
                      <span className="font-mono text-xs text-emerald-400 tabular-nums">
                        {chapter.number}
                      </span>
                      <h3 className="text-sm font-medium text-[#f1f5f2]">{chapter.title}</h3>
                    </div>
                    <p className="text-xs text-neutral-400 leading-relaxed">{chapter.summary}</p>
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      </div>

      {/* Full-Width 4-Column Archival Metric Strip */}
      <div className="mt-14 grid grid-cols-2 md:grid-cols-4 border-y border-[#1d2721] divide-y md:divide-y-0 md:divide-x divide-[#1d2721]">
        <div className="py-5 px-4 sm:px-6">
          <div className="font-serif text-2xl sm:text-3xl text-[#f2f6f3] tabular-nums">
            {metrics.yearsValue}
          </div>
          <div className="text-xs text-neutral-400 mt-1">{metrics.yearsLabel}</div>
        </div>
        <div className="py-5 px-4 sm:px-6">
          <div className="font-serif text-2xl sm:text-3xl text-[#f2f6f3] tabular-nums">
            {metrics.editionsValue}
          </div>
          <div className="text-xs text-neutral-400 mt-1">{metrics.editionsLabel}</div>
        </div>
        <div className="py-5 px-4 sm:px-6">
          <div className="font-serif text-2xl sm:text-3xl text-emerald-400 tabular-nums">
            {metrics.narcoticValue}
          </div>
          <div className="text-xs text-neutral-400 mt-1">{metrics.narcoticLabel}</div>
        </div>
        <div className="py-5 px-4 sm:px-6">
          <div className="font-serif text-2xl sm:text-3xl text-amber-300 tabular-nums">
            {metrics.sleepValue}
          </div>
          <div className="text-xs text-neutral-400 mt-1">{metrics.sleepLabel}</div>
        </div>
      </div>
    </section>
  );
}
