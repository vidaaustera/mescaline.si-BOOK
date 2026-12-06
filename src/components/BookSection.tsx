import {ArrowUpRight, BookOpen} from 'lucide-react';
import type {Language} from '../data/content';

const BOOK = {
  cover: 'https://m.media-amazon.com/images/I/71ubPKmezWL._SL1500_.jpg',
  url: 'https://a.co/d/02z4mk56',
  copy: {
    en: {
      kicker: 'Publication',
      title: 'Mescaline',
      description:
        'A journey through generative art: systems, botanical geometry and algorithms that draw themselves. Available as a digital edition for instant reading and in print on demand.',
      cta: 'View on Amazon',
      note: 'Digital and print editions available',
      coverAlt: 'Mescaline book cover',
    },
    es: {
      kicker: 'Publicación',
      title: 'Mescaline',
      description:
        'Un recorrido por el arte generativo: sistemas, geometría botánica y algoritmos que dibujan solos. Disponible en edición digital para lectura inmediata y en impresión bajo demanda.',
      cta: 'Ver en Amazon',
      note: 'Ediciones digital e impresa disponibles',
      coverAlt: 'Portada del libro Mescaline',
    },
  },
};

interface BookSectionProps {
  lang: Language;
}

export function BookSection({lang}: BookSectionProps) {
  const t = BOOK.copy[lang];

  return (
    <section id="book" className="py-16 border-t border-[#1d2721]">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <div className="lg:col-span-5 flex justify-center lg:justify-start">
          <a
            href={BOOK.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group block w-full max-w-[260px] sm:max-w-[300px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            aria-label={`${t.cta} — ${t.title}`}
          >
            <div className="border border-[#1d2721] bg-[#101512] p-3 transition-colors duration-150 group-hover:border-emerald-400/40">
              <img
                src={BOOK.cover}
                alt={t.coverAlt}
                loading="lazy"
                decoding="async"
                className="w-full h-auto block"
              />
            </div>
          </a>
        </div>

        <div className="lg:col-span-7 flex flex-col">
          <p className="text-xs uppercase tracking-[0.18em] text-emerald-400 mb-3">
            {t.kicker}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#f2f6f3] font-normal mb-5 text-balance">
            {t.title}
          </h2>
          <p className="text-neutral-300 text-base leading-relaxed font-light mb-8 max-w-xl">
            {t.description}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href={BOOK.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 bg-emerald-400 hover:bg-emerald-300 text-[#05140d] font-semibold text-xs sm:text-sm py-3.5 px-6 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{t.cta}</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          </div>

          <p className="mt-4 text-xs font-mono text-amber-300/90">{t.note}</p>
        </div>
      </div>
    </section>
  );
}
