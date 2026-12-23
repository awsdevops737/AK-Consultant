import { Clock, Phone, Store } from 'lucide-react';
import { OFFICE_INFO } from '../data/consultancyData';

export function OfficeDetailsAndFooter() {
  return (
    <>
      {/* Office Location, Hours & Directory Info */}
      <section
        id="office-details"
        className="py-12 bg-light-surface-container-low border-t border-light-outline-variant scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-[4px] p-6 flex flex-col gap-2 h-full">
            <div className="flex items-center gap-2 text-light-primary">
              <Store className="w-5 h-5 shrink-0" aria-hidden="true" />
              <h3 className="font-headline text-[18px] leading-[24px] font-semibold text-light-on-surface">
                Office Address
              </h3>
            </div>
            <p className="font-body text-[14px] leading-[21px] text-light-on-surface">
              {OFFICE_INFO.addressFull}
            </p>
            <p className="font-label text-[12px] leading-[16px] tracking-[0.2px] font-semibold text-light-on-surface-variant">
              Proprietor: {OFFICE_INFO.proprietor} · Secunderabad /{' '}
              {OFFICE_INFO.jurisdiction}
            </p>
          </article>

          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-[4px] p-6 flex flex-col gap-2 h-full">
            <div className="flex items-center gap-2 text-light-primary">
              <Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
              <h3 className="font-headline text-[18px] leading-[24px] font-semibold text-light-on-surface">
                Direct Contact
              </h3>
            </div>
            <div className="flex flex-col gap-1.5">
              <a
                href={OFFICE_INFO.primaryPhoneHref}
                className="font-mono text-[13px] leading-[18px] font-medium text-light-primary hover:underline tabular-nums w-fit focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded-[4px]"
              >
                {OFFICE_INFO.primaryPhone}
              </a>
              <a
                href={OFFICE_INFO.emailHref}
                className="font-body text-[14px] leading-[21px] text-light-on-surface-variant hover:text-light-primary hover:underline w-fit focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded-[4px]"
              >
                {OFFICE_INFO.email}
              </a>
            </div>
          </article>

          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-[4px] p-6 flex flex-col gap-2 h-full">
            <div className="flex items-center gap-2 text-light-primary">
              <Clock className="w-5 h-5 shrink-0" aria-hidden="true" />
              <h3 className="font-headline text-[18px] leading-[24px] font-semibold text-light-on-surface">
                Hours &amp; Listings
              </h3>
            </div>
            <p className="font-mono text-[13px] leading-[18px] font-medium text-light-on-surface tabular-nums">
              {OFFICE_INFO.hours}
            </p>
            <p className="font-body text-[14px] leading-[21px] text-light-on-surface-variant">
              Some directories note 7:00 AM openings — please call to confirm
              before visiting. Listed on Justdial, Magicpin, and GetLaw.
            </p>
          </article>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-light-surface-container-lowest border-t border-light-outline-variant py-6">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap items-center justify-between gap-4">
          <span className="font-body text-[14px] leading-[21px] text-light-on-surface-variant">
            {OFFICE_INFO.footerName} · Est. {OFFICE_INFO.established} · Tar Bund,
            Hyderabad – 500009
          </span>
          <span className="font-label text-[12px] leading-[16px] tracking-[0.2px] font-semibold text-light-on-surface-variant">
            Confirm exact scope and fees directly with our office.
          </span>
        </div>
      </footer>
    </>
  );
}
