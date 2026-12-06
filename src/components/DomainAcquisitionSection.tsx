import {useState} from 'react';
import {ArrowUpRight, Check, Copy, Mail} from 'lucide-react';
import {EXTERNAL_LINKS, LocaleContent} from '../data/content';

interface DomainAcquisitionSectionProps {
  copy: LocaleContent['domain'];
}

export function DomainAcquisitionSection({copy}: DomainAcquisitionSectionProps) {
  const [emailCopied, setEmailCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EXTERNAL_LINKS.email);
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2400);
    } catch {
      // Clipboard fallback ignored gracefully
    }
  };

  return (
    <section id="domain" className="py-16 border-t border-[#1d2721]">
      <div className="bg-[#101512] border border-emerald-900/50 p-6 sm:p-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Domain Proposition */}
          <div className="lg:col-span-7">
            <p className="text-xs uppercase tracking-[0.18em] text-emerald-400 mb-3">
              {copy.kicker}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#f2f6f3] font-normal mb-5 text-balance">
              {copy.title}
            </h2>
            <p className="text-neutral-300 text-base leading-relaxed font-light mb-8 max-w-2xl">
              {copy.description}
            </p>

            <div className="space-y-4 border-t border-[#1d2721] pt-6">
              {copy.features.map((feat) => (
                <div key={feat.label} className="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4">
                  <dt className="sm:col-span-4 text-sm font-medium text-[#f2f6f3]">
                    {feat.label}
                  </dt>
                  <dd className="sm:col-span-8 text-sm text-neutral-400 font-light leading-relaxed">
                    {feat.detail}
                  </dd>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Spaceship Lease-to-Own & Direct Offer Module */}
          <div className="lg:col-span-5 bg-[#090c0a] border border-[#1d2721] p-6 space-y-6">
            <div className="pb-4 border-b border-[#1d2721]">
              <p className="font-mono text-xs text-amber-300 uppercase tracking-wider mb-2">
                mescaline.si · Spaceship
              </p>
              <h3 className="font-serif text-xl text-[#f2f6f3] mb-2">
                {copy.leaseHighlightTitle}
              </h3>
              <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed font-light">
                {copy.leaseHighlightBody}
              </p>
            </div>

            <div className="space-y-3">
              <a
                href={EXTERNAL_LINKS.spaceshipDomain}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-emerald-400 hover:bg-emerald-300 text-[#05140d] font-semibold text-xs sm:text-sm py-3.5 px-5 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
              >
                <span className="truncate">{copy.buyLeaseCta}</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href={`mailto:${EXTERNAL_LINKS.email}?subject=mescaline.si%20Acquisition%20%2F%20Collaboration`}
                className="w-full inline-flex items-center justify-center gap-2 bg-[#101512] hover:bg-[#161e19] border border-[#2a3830] text-[#f1f5f2] font-medium text-xs sm:text-sm py-3 px-5 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
              >
                <Mail className="w-4 h-4 text-amber-400 shrink-0" aria-hidden="true" />
                <span>{copy.makeOfferCta}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="w-full inline-flex items-center justify-center gap-2 text-xs text-neutral-400 hover:text-neutral-200 py-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
              >
                {emailCopied ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" aria-hidden="true" />
                ) : (
                  <Copy className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                )}
                <span>{emailCopied ? copy.copiedEmailCta : copy.copyEmailCta}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
