import { Clock, MapPin, Phone } from 'lucide-react';
import { OFFICE_INFO } from '../data/consultancyData';

export function TopBarAndHeader() {
  return (
    <>
      {/* Top Utility Bar */}
      <div className="bg-light-primary text-light-on-primary border-b border-light-primary-container">
        <div className="max-w-7xl mx-auto px-6 py-2 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="font-label text-[12px] leading-[16px] tracking-[0.2px] font-semibold">
              {OFFICE_INFO.addressShort}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <div className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="font-mono text-[13px] leading-[18px] font-medium tabular-nums whitespace-nowrap">
                {OFFICE_INFO.hours}
              </span>
            </div>
            <a
              href={OFFICE_INFO.primaryPhoneHref}
              className="flex items-center gap-1.5 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white rounded-[4px] whitespace-nowrap"
            >
              <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="font-mono text-[13px] leading-[18px] font-medium tabular-nums">
                {OFFICE_INFO.primaryPhone}
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* Site Header */}
      <header className="sticky top-0 z-30 bg-light-surface-container-lowest border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-6">
          <a
            href="#top"
            className="flex items-center gap-4 min-w-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded-[4px]"
          >
            <div className="w-10 h-10 bg-light-primary text-light-on-primary rounded-[4px] flex items-center justify-center shrink-0">
              <span className="font-headline text-[18px] leading-[24px] font-semibold tracking-tight">
                AK
              </span>
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-headline text-[18px] leading-[24px] font-semibold text-light-on-surface truncate">
                {OFFICE_INFO.name}
              </span>
              <span className="font-label text-[12px] leading-[16px] tracking-[0.2px] font-semibold text-light-on-surface-variant truncate">
                Est. {OFFICE_INFO.established} · Proprietor: {OFFICE_INFO.proprietor} ·{' '}
                {OFFICE_INFO.jurisdiction}
              </span>
            </div>
          </a>

          <nav
            aria-label="Primary navigation"
            className="flex items-center gap-6 shrink-0"
          >
            <a
              href="#services"
              className="hidden md:inline-block font-label text-[14px] leading-[18px] tracking-[0.1px] font-semibold text-light-on-surface-variant hover:text-light-primary transition-colors duration-100 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded-[4px]"
            >
              Services &amp; Checklists
            </a>
            <a href="#owner" className="hidden md:inline-block text-[14px] font-semibold">
              Our Proprietor
            </a>
            <a
              href="#office-details"
              className="hidden md:inline-block font-label text-[14px] leading-[18px] tracking-[0.1px] font-semibold text-light-on-surface-variant hover:text-light-primary transition-colors duration-100 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded-[4px]"
            >
              Office &amp; Hours
            </a>
            <a
              href="#enquiry-form"
              className="shrink-0 inline-flex items-center justify-center gap-2 bg-light-primary text-light-on-primary border border-light-primary rounded-[4px] px-6 py-2.5 hover:bg-light-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-100 whitespace-nowrap"
            >
              <span className="font-label text-[14px] leading-[18px] tracking-[0.1px] font-semibold">
                Submit Enquiry
              </span>
            </a>
          </nav>
        </div>
      </header>
    </>
  );
}
