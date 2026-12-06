import {useState} from 'react';
import {ArrowUpRight, RefreshCw} from 'lucide-react';
import {EXTERNAL_LINKS, LocaleContent} from '../data/content';
import {GenerativeArtCanvas, GenerativeMode} from './GenerativeArtCanvas';

interface GenerativeArtSectionProps {
  copy: LocaleContent['generativeArt'];
}

export function GenerativeArtSection({copy}: GenerativeArtSectionProps) {
  const [mode, setMode] = useState<GenerativeMode>('phyllotaxis');
  const [seed, setSeed] = useState<number>(1375);

  const modes: {id: GenerativeMode; label: string}[] = [
    {id: 'phyllotaxis', label: copy.modes.phyllotaxis},
    {id: 'sleepWave', label: copy.modes.sleepWave},
    {id: 'ribLattice', label: copy.modes.ribLattice},
  ];

  const handleRegenerate = () => {
    setSeed((prev) => (prev * 73 + 19) % 99991);
  };

  return (
    <section id="generative-art" className="py-16 border-t border-[#1d2721]">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left: Editorial Context & CTA */}
        <div className="lg:col-span-5 flex flex-col">
          <p className="text-xs uppercase tracking-[0.18em] text-emerald-400 mb-3">
            {copy.kicker}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#f2f6f3] font-normal mb-5 text-balance">
            {copy.title}
          </h2>
          <p className="text-neutral-300 text-base leading-relaxed font-light mb-8 max-w-xl">
            {copy.description}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href={EXTERNAL_LINKS.generativeArt}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 bg-emerald-400 hover:bg-emerald-300 text-[#05140d] font-semibold text-xs sm:text-sm py-3.5 px-6 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              <span>{copy.cta}</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>

            <span className="text-xs font-mono text-amber-300/90">
              {copy.domainBadge}
            </span>
          </div>
        </div>

        {/* Right: Interactive Live Algorithmic Canvas Preview */}
        <div className="lg:col-span-7 bg-[#101512] border border-[#1d2721] p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#1d2721] mb-4">
            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label={copy.modeLabel}>
              {modes.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setMode(item.id)}
                  className={`px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
                    mode === item.id
                      ? 'bg-emerald-400 text-[#05140d]'
                      : 'bg-[#090c0a] text-neutral-300 hover:text-white border border-[#1d2721]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handleRegenerate}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#090c0a] hover:bg-[#141c17] text-neutral-200 border border-[#1d2721] whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              <RefreshCw className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
              <span>{copy.regenerateLabel}</span>
            </button>
          </div>

          <div className="border border-[#1d2721] overflow-hidden">
            <GenerativeArtCanvas mode={mode} seed={seed} />
          </div>

          <div className="pt-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-neutral-400">
            <span className="font-serif italic">{copy.canvasCaption}</span>
            <span className="font-mono text-amber-300/80 tabular-nums shrink-0">
              SEED #{seed}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
