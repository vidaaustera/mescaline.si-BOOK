import {LocaleContent} from '../data/content';

interface ScienceSectionProps {
  copy: LocaleContent['science'];
}

export function ScienceSection({copy}: ScienceSectionProps) {
  return (
    <section id="science" className="py-16 border-t border-[#1d2721]">
      <div className="max-w-2xl mb-12">
        <p className="text-xs uppercase tracking-[0.18em] text-emerald-400 mb-3">
          {copy.kicker}
        </p>
        <h2 className="font-serif text-3xl sm:text-4xl text-[#f2f6f3] font-normal mb-5 text-balance">
          {copy.title}
        </h2>
        <p className="text-neutral-300 text-base leading-relaxed font-light">
          {copy.intro}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
        {copy.pillars.map((pillar) => (
          <article
            key={pillar.index}
            className="pt-6 border-t border-[#1d2721] flex flex-col"
          >
            <span className="font-mono text-xs text-emerald-400 tabular-nums mb-3">
              {pillar.index}
            </span>
            <h3 className="text-base font-medium text-[#f2f6f3] mb-3">
              {pillar.title}
            </h3>
            <p className="text-sm text-neutral-400 leading-relaxed font-light">
              {pillar.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
