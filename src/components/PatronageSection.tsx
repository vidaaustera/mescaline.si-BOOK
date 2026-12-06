import {useState} from 'react';
import {Check, Copy} from 'lucide-react';
import {EXTERNAL_LINKS, LocaleContent} from '../data/content';
import {ResilientImage} from './ResilientImage';

interface PatronageSectionProps {
  copy: LocaleContent['patronage'];
}

export function PatronageSection({copy}: PatronageSectionProps) {
  const [copiedKey, setCopiedKey] = useState<'btc' | 'evm' | null>(null);

  const handleCopy = async (value: string, key: 'btc' | 'evm') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
      }, 2400);
    } catch {
      // Clipboard fallback ignored gracefully
    }
  };

  return (
    <section id="patronage" className="py-16 border-t border-[#1d2721] space-y-14">
      {/* P2P Collector's Edition */}
      <div className="bg-[#101512] border border-[#1d2721] p-6 sm:p-10">
        <div className="max-w-2xl mb-8">
          <p className="text-xs uppercase tracking-[0.18em] text-emerald-400 mb-3">
            {copy.kicker}
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl text-[#f2f6f3] font-normal mb-4 text-balance">
            {copy.title}
          </h2>
          <p className="text-neutral-300 text-sm sm:text-base leading-relaxed font-light mb-2">
            {copy.subtitle}
          </p>
          <p className="text-neutral-400 text-sm leading-relaxed font-light">
            {copy.description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-6 border-t border-[#1d2721]">
          {copy.steps.map((item) => (
            <div key={item.step} className="space-y-2">
              <span className="font-mono text-xs text-emerald-400 tabular-nums block">
                {item.step}
              </span>
              <h3 className="text-sm font-medium text-[#f2f6f3]">{item.title}</h3>
              <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed font-light">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Direct Patronage Wallets */}
      <div>
        <div className="mb-8">
          <h3 className="font-serif text-2xl text-[#f2f6f3] font-normal mb-2">
            {copy.walletsTitle}
          </h3>
          <p className="text-sm text-neutral-400 font-light">{copy.walletsSubtitle}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Bitcoin Taproot */}
          <div className="bg-[#101512] border border-[#1d2721] p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center gap-5">
            <div className="w-24 h-24 bg-white p-2 shrink-0">
              <ResilientImage
                src={EXTERNAL_LINKS.btcQrImage}
                alt="Bitcoin Taproot QR Code"
                fallbackTitle="BTC QR"
                className="w-full h-full object-contain"
              />
            </div>

            <div className="flex-1 min-w-0 w-full">
              <span className="text-xs font-mono text-amber-300 uppercase tracking-wider block mb-2">
                {copy.btcLabel}
              </span>
              <p className="text-xs font-mono text-neutral-300 break-all select-all bg-[#090c0a] p-3 border border-[#1d2721] mb-3">
                {EXTERNAL_LINKS.btcAddress}
              </p>
              <button
                type="button"
                onClick={() => handleCopy(EXTERNAL_LINKS.btcAddress, 'btc')}
                className={`inline-flex items-center gap-2 text-xs font-medium py-2.5 px-4 border whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
                  copiedKey === 'btc'
                    ? 'bg-emerald-950/90 text-emerald-300 border-emerald-700'
                    : 'bg-[#090c0a] hover:bg-[#141c17] text-neutral-200 border-[#1d2721]'
                }`}
              >
                {copiedKey === 'btc' ? (
                  <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                ) : (
                  <Copy className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                )}
                <span>{copiedKey === 'btc' ? copy.btcCopied : copy.btcCopy}</span>
              </button>
            </div>
          </div>

          {/* Ethereum & L2 */}
          <div className="bg-[#101512] border border-[#1d2721] p-5 sm:p-6 flex flex-col justify-between">
            <div>
              <span className="text-xs font-mono text-emerald-400 uppercase tracking-wider block mb-1">
                {copy.evmLabel}
              </span>
              <span className="text-xs font-mono text-neutral-400 block mb-3">
                {copy.evmNetworks}
              </span>
              <p className="text-xs font-mono text-neutral-300 break-all select-all bg-[#090c0a] p-3 border border-[#1d2721] mb-3">
                {EXTERNAL_LINKS.evmAddress}
              </p>
            </div>

            <div>
              <button
                type="button"
                onClick={() => handleCopy(EXTERNAL_LINKS.evmAddress, 'evm')}
                className={`inline-flex items-center gap-2 text-xs font-medium py-2.5 px-4 border whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
                  copiedKey === 'evm'
                    ? 'bg-emerald-950/90 text-emerald-300 border-emerald-700'
                    : 'bg-[#090c0a] hover:bg-[#141c17] text-neutral-200 border-[#1d2721]'
                }`}
              >
                {copiedKey === 'evm' ? (
                  <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                ) : (
                  <Copy className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                )}
                <span>{copiedKey === 'evm' ? copy.evmCopied : copy.evmCopy}</span>
              </button>
            </div>
          </div>
        </div>

        <p className="text-neutral-400 text-xs sm:text-sm italic font-serif mt-8 max-w-2xl">
          {copy.closingNote}
        </p>
      </div>
    </section>
  );
}
