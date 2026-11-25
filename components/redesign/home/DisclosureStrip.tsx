import { Info } from 'lucide-react-redesign';
import { complianceNotice } from '@/lib/redesign/data/site';

/**
 * Consultancy disclaimer directly below the homepage hero, in English and Hindi, as a slow
 * scrolling line. It pauses on hover and keyboard focus; with reduced motion it is static,
 * wrapped text. The full disclaimer stays in the footer, the FAQ and the Important Notice.
 */
export function DisclosureStrip() {
  const { en, hi } = complianceNotice.homeTicker;
  // Two identical groups make the loop seamless; screen readers get the first one only
  const group = (copy: boolean) => (
    <div className="ps-ticker-group flex shrink-0 items-center" aria-hidden={copy || undefined}>
      <p className="px-6 sm:px-8">{en}</p>
      <span aria-hidden className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500" />
      <p lang="hi" className="px-6 sm:px-8">
        {hi}
      </p>
      <span aria-hidden className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500" />
    </div>
  );

  return (
    <aside aria-label="Disclaimer" tabIndex={0} className="ps-ticker border-b border-navy-100 bg-navy-50/70 outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-navy-500">
      <div className="flex items-center">
        <span className="relative z-10 flex shrink-0 items-center self-stretch bg-navy-50 py-3 pl-4 pr-3 shadow-[8px_0_12px_-6px_rgb(232_240_248)] sm:pl-6">
          <span aria-hidden className="grid h-6 w-6 place-items-center rounded-full bg-white text-navy-700 ring-1 ring-inset ring-navy-100">
            <Info className="h-3.5 w-3.5" strokeWidth={2.25} />
          </span>
        </span>
        <div className="ps-ticker-viewport min-w-0 flex-1 overflow-hidden py-3">
          <div className="ps-ticker-track flex w-max text-[0.8125rem] font-medium leading-snug text-navy-800 sm:text-[0.875rem]">
            {group(false)}
            {group(true)}
          </div>
        </div>
      </div>
    </aside>
  );
}
