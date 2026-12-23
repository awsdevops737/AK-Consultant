import { FormEvent, RefObject, useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  FileCheck2,
  FilePenLine,
  Phone,
} from 'lucide-react';
import {
  FOLLOW_UP_OPTIONS,
  OFFICE_INFO,
  SERVICE_OPTIONS,
} from '../data/consultancyData';

export interface SubmittedEnquiry {
  refNumber: string;
  name: string;
  phone: string;
  service: string;
  preference: string;
  notes: string;
  submittedAt: string;
}

interface HeroEnquirySectionProps {
  selectedService: string;
  onServiceChange: (service: string) => void;
  notes: string;
  onNotesChange: (notes: string) => void;
  nameInputRef: RefObject<HTMLInputElement | null>;
  formFocusTrigger: number;
}

const STORAGE_COUNT_KEY = 'ak_enquiry_seq_2026';

function getNextReferenceNumber(): string {
  try {
    const raw = window.localStorage.getItem(STORAGE_COUNT_KEY);
    const current = raw ? parseInt(raw, 10) : 103;
    const next = Number.isFinite(current) ? current + 1 : 104;
    window.localStorage.setItem(STORAGE_COUNT_KEY, String(next));
    return `AK-2026-${next}`;
  } catch {
    return 'AK-2026-104';
  }
}

export function HeroEnquirySection({
  selectedService,
  onServiceChange,
  notes,
  onNotesChange,
  nameInputRef,
  formFocusTrigger,
}: HeroEnquirySectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [preference, setPreference] = useState(FOLLOW_UP_OPTIONS[0]);
  const [errorMessage, setErrorMessage] = useState('');
  const [submittedEnquiry, setSubmittedEnquiry] =
    useState<SubmittedEnquiry | null>(null);

  useEffect(() => {
    if (formFocusTrigger > 0) {
      setSubmittedEnquiry(null);
      setErrorMessage('');
      const timer = window.setTimeout(() => {
        nameInputRef.current?.focus();
      }, 150);
      return () => window.clearTimeout(timer);
    }
  }, [formFocusTrigger, nameInputRef]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const digitsOnly = trimmedPhone.replace(/\D/g, '');

    if (!trimmedName || digitsOnly.length < 10) {
      setErrorMessage('Please enter your name and a valid mobile number.');
      return;
    }

    setErrorMessage('');
    const record: SubmittedEnquiry = {
      refNumber: getNextReferenceNumber(),
      name: trimmedName,
      phone: trimmedPhone,
      service: selectedService,
      preference,
      notes: notes.trim(),
      submittedAt: new Date().toLocaleTimeString('en-IN', {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    try {
      const existingRaw = window.localStorage.getItem('ak_recent_enquiries');
      const existing = existingRaw ? JSON.parse(existingRaw) : [];
      const updated = Array.isArray(existing)
        ? [record, ...existing].slice(0, 10)
        : [record];
      window.localStorage.setItem(
        'ak_recent_enquiries',
        JSON.stringify(updated)
      );
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }

    setSubmittedEnquiry(record);
  };

  const handleReset = () => {
    setName('');
    setPhone('');
    setPreference(FOLLOW_UP_OPTIONS[0]);
    onNotesChange('');
    setErrorMessage('');
    setSubmittedEnquiry(null);
  };

  return (
    <section className="bg-light-surface-container-low border-b border-light-outline-variant py-12">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Value Proposition & Trust Strip */}
        <div className="lg:col-span-7 flex flex-col gap-6 pt-2">
          <div className="inline-flex items-center gap-2 self-start bg-light-surface-container-lowest border border-light-outline-variant rounded-[4px] px-4 py-1.5">
            <FileCheck2
              className="w-4 h-4 text-accent shrink-0"
              aria-hidden="true"
            />
            <span className="font-label text-[12px] leading-[16px] tracking-[0.2px] font-semibold text-light-on-surface">
              Secunderabad &amp; Hyderabad Documentation Desk
            </span>
          </div>

          <div className="flex flex-col gap-4">
            <h1 className="font-display text-[32px] leading-[38px] sm:text-[44px] sm:leading-[50px] tracking-[-0.75px] font-bold text-light-on-surface text-balance">
              Your Property, Our Legal Expertise
            </h1>
            <p className="font-body text-[16px] leading-[24px] font-normal text-light-on-surface-variant max-w-prose text-pretty">
              Trusted since 2017 for property deeds, GHMC &amp; Cantonment
              permissions, GST and business licences, and government
              certificates. Located right opposite the Sub Registration Office
              at Tar Bund.
            </p>
          </div>

          {/* Action Row */}
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={OFFICE_INFO.primaryPhoneHref}
              className="inline-flex items-center justify-center gap-2 bg-light-primary text-light-on-primary border border-light-primary rounded-[4px] px-6 py-2.5 hover:bg-light-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-100 whitespace-nowrap"
            >
              <Phone className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
              <span className="font-label text-[14px] leading-[18px] tracking-[0.1px] font-semibold tabular-nums">
                Call {OFFICE_INFO.primaryPhone}
              </span>
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center gap-2 bg-light-surface-container-lowest text-light-primary border border-light-outline-variant rounded-[4px] px-6 py-2.5 hover:bg-light-surface-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-100 whitespace-nowrap"
            >
              <span className="font-label text-[14px] leading-[18px] tracking-[0.1px] font-semibold">
                View Required Documents
              </span>
            </a>
          </div>

          {/* 3 Trust Ledger Cells */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-[4px] p-4 flex flex-col gap-1">
              <span className="font-label text-[12px] leading-[16px] tracking-[0.2px] font-semibold text-light-on-surface-variant">
                Established
              </span>
              <span className="font-headline text-[18px] leading-[24px] font-semibold text-light-on-surface tabular-nums">
                Since 2017
              </span>
              <span className="font-body text-[14px] leading-[21px] text-light-on-surface-variant">
                9+ years in Tar Bund
              </span>
            </div>
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-[4px] p-4 flex flex-col gap-1">
              <span className="font-label text-[12px] leading-[16px] tracking-[0.2px] font-semibold text-light-on-surface-variant">
                Jurisdiction
              </span>
              <span className="font-headline text-[18px] leading-[24px] font-semibold text-light-on-surface">
                Total Telangana
              </span>
              <span className="font-body text-[14px] leading-[21px] text-light-on-surface-variant">
                GHMC &amp; Cantonments
              </span>
            </div>
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-[4px] p-4 flex flex-col gap-1">
              <span className="font-label text-[12px] leading-[16px] tracking-[0.2px] font-semibold text-light-on-surface-variant">
                Listed On
              </span>
              <span className="font-headline text-[18px] leading-[24px] font-semibold text-light-on-surface">
                Justdial · GetLaw
              </span>
              <span className="font-body text-[14px] leading-[21px] text-light-on-surface-variant">
                &amp; Magicpin verified
              </span>
            </div>
          </div>
        </div>

        {/* Right: On-Page Enquiry Card */}
        <div id="enquiry-form" className="lg:col-span-5 scroll-mt-24">
          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-[4px] p-6 flex flex-col gap-4">
            <header className="flex items-start justify-between gap-2 border-b border-light-outline-variant pb-4">
              <div>
                <h2 className="font-headline text-[22px] leading-[28px] tracking-[-0.2px] font-semibold text-light-on-surface">
                  Submit an Enquiry
                </h2>
                <p className="font-body text-[14px] leading-[21px] text-light-on-surface-variant text-balance mt-0.5">
                  Get scope, document list, and fee guidance directly from our
                  desk.
                </p>
              </div>
              <FilePenLine
                className="w-6 h-6 text-light-primary shrink-0"
                aria-hidden="true"
              />
            </header>

            {submittedEnquiry ? (
              <div
                className="bg-light-secondary-container border border-light-primary rounded-[4px] p-4 flex flex-col gap-2"
                role="status"
                aria-live="polite"
              >
                <div className="flex items-center gap-2 text-light-primary">
                  <CheckCircle2
                    className="w-[18px] h-[18px] shrink-0"
                    aria-hidden="true"
                  />
                  <span className="font-title text-[16px] leading-[22px] font-semibold">
                    One more step (
                    <span className="font-mono tabular-nums">
                      {submittedEnquiry.refNumber}
                    </span>
                    )
                  </span>
                </div>
                <p className="font-body text-[14px] leading-[21px] text-light-on-secondary-container">
                  Thank you, {submittedEnquiry.name}. Tap below to send your enquiry to our desk on WhatsApp.
                </p>
                <a
                  href={`https://wa.me/919010742685?text=${encodeURIComponent(`Enquiry ${submittedEnquiry.refNumber}
Name: ${submittedEnquiry.name}
Mobile: ${submittedEnquiry.phone}
Service: ${submittedEnquiry.service}
Follow-up: ${submittedEnquiry.preference}
${submittedEnquiry.notes}`)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="self-start rounded-full bg-[#146c2e] text-white px-5 py-2.5 font-semibold"
                >
                  Send on WhatsApp
                </a>
                {submittedEnquiry.notes && (
                  <p className="font-body text-[13px] leading-[19px] text-light-on-secondary-container border-t border-light-primary/20 pt-2">
                    Note recorded: {submittedEnquiry.notes}
                  </p>
                )}
                <button
                  type="button"
                  onClick={handleReset}
                  className="self-start font-label text-[12px] leading-[16px] tracking-[0.2px] font-semibold text-light-primary underline mt-1 hover:text-light-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded-[4px] cursor-pointer"
                >
                  Submit another enquiry
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-4"
                noValidate
              >
                <label className="flex flex-col gap-1">
                  <span className="font-label text-[12px] leading-[16px] tracking-[0.2px] font-semibold text-light-on-surface">
                    Full name *
                  </span>
                  <input
                    ref={nameInputRef}
                    id="client-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errorMessage) setErrorMessage('');
                    }}
                    placeholder="e.g., Srinivas Rao"
                    className="w-full bg-light-surface-container-lowest text-light-on-surface placeholder:text-light-on-surface-variant border border-light-outline-variant rounded-[4px] px-4 py-2 font-body text-[14px] leading-[21px] focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="font-label text-[12px] leading-[16px] tracking-[0.2px] font-semibold text-light-on-surface">
                    Mobile number *
                  </span>
                  <div className="relative flex items-center">
                    <Phone
                      aria-hidden="true"
                      className="w-4 h-4 absolute left-4 text-light-on-surface-variant pointer-events-none"
                    />
                    <input
                      id="client-phone"
                      type="tel"
                      required
                      inputMode="tel"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (errorMessage) setErrorMessage('');
                      }}
                      placeholder="+91 98480 12345"
                      className="w-full bg-light-surface-container-lowest text-light-on-surface placeholder:text-light-on-surface-variant border border-light-outline-variant rounded-[4px] pl-10 pr-4 py-2 font-mono text-[13px] leading-[18px] font-medium focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                    />
                  </div>
                </label>

                <label className="flex flex-col gap-1">
                  <span className="font-label text-[12px] leading-[16px] tracking-[0.2px] font-semibold text-light-on-surface">
                    Service needed
                  </span>
                  <select
                    id="client-service"
                    value={selectedService}
                    onChange={(e) => onServiceChange(e.target.value)}
                    className="w-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant rounded-[4px] px-4 py-2 font-body text-[14px] leading-[21px] focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                  >
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="flex flex-col gap-1">
                  <span className="font-label text-[12px] leading-[16px] tracking-[0.2px] font-semibold text-light-on-surface">
                    Preferred follow-up
                  </span>
                  <select
                    id="client-preference"
                    value={preference}
                    onChange={(e) => setPreference(e.target.value)}
                    className="w-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant rounded-[4px] px-4 py-2 font-body text-[14px] leading-[21px] focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                  >
                    {FOLLOW_UP_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="flex flex-col gap-1">
                  <span className="font-label text-[12px] leading-[16px] tracking-[0.2px] font-semibold text-light-on-surface">
                    Brief requirement (optional)
                  </span>
                  <textarea
                    id="client-notes"
                    rows={2}
                    value={notes}
                    onChange={(e) => onNotesChange(e.target.value)}
                    placeholder="Mention property area, certificate type, or any deadline..."
                    className="w-full bg-light-surface-container-lowest text-light-on-surface placeholder:text-light-on-surface-variant border border-light-outline-variant rounded-[4px] px-4 py-2 font-body text-[14px] leading-[21px] focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                  />
                </label>

                {errorMessage && (
                  <p
                    className="font-label text-[12px] leading-[16px] tracking-[0.2px] font-semibold text-light-error"
                    role="alert"
                  >
                    {errorMessage}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 bg-light-primary text-light-on-primary border border-light-primary rounded-[4px] px-6 py-2.5 hover:bg-light-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-100 cursor-pointer"
                >
                  <span className="font-label text-[14px] leading-[18px] tracking-[0.1px] font-semibold">
                    Submit Enquiry
                  </span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              </form>
            )}
          </article>
        </div>
      </div>
    </section>
  );
}
