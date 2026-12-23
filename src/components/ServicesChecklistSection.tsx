import { KeyboardEvent, useRef, useState } from 'react';
import {
  ArrowUp,
  BadgeCheck,
  ClipboardCheck,
  Gavel,
  Landmark,
  ReceiptText,
} from 'lucide-react';
import {
  CHECKLISTS,
  ChecklistKey,
  SERVICE_CATEGORIES,
  ServiceCategory,
  ServiceCategoryId,
} from '../data/consultancyData';

interface ServicesChecklistSectionProps {
  onEnquireService: (serviceValue: string, prefillNote?: string) => void;
}

function CategoryIcon({ icon }: { icon: ServiceCategory['icon'] }) {
  switch (icon) {
    case 'gavel':
      return <Gavel className="w-4 h-4 shrink-0" aria-hidden="true" />;
    case 'receipt':
      return <ReceiptText className="w-4 h-4 shrink-0" aria-hidden="true" />;
    case 'badge':
      return <BadgeCheck className="w-4 h-4 shrink-0" aria-hidden="true" />;
    case 'landmark':
      return <Landmark className="w-4 h-4 shrink-0" aria-hidden="true" />;
  }
}

export function ServicesChecklistSection({
  onEnquireService,
}: ServicesChecklistSectionProps) {
  const [activeTab, setActiveTab] = useState<ServiceCategoryId>('property');
  const [activeChecklistKey, setActiveChecklistKey] =
    useState<ChecklistKey>('deeds');
  const [checkedItemsByKey, setCheckedItemsByKey] = useState<
    Record<string, boolean[]>
  >({});

  const checklistAsideRef = useRef<HTMLElement | null>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const currentCategory =
    SERVICE_CATEGORIES.find((c) => c.id === activeTab) ?? SERVICE_CATEGORIES[0];
  const currentChecklist = CHECKLISTS[activeChecklistKey];
  const currentChecks =
    checkedItemsByKey[activeChecklistKey] ??
    currentChecklist.items.map(() => false);
  const readyCount = currentChecks.filter(Boolean).length;

  const handleToggleItem = (index: number) => {
    setCheckedItemsByKey((prev) => {
      const existing =
        prev[activeChecklistKey] ?? currentChecklist.items.map(() => false);
      const updated = existing.map((checked, idx) =>
        idx === index ? !checked : checked
      );
      return { ...prev, [activeChecklistKey]: updated };
    });
  };

  const handleSelectChecklist = (key: ChecklistKey) => {
    setActiveChecklistKey(key);
    if (window.innerWidth < 1024 && checklistAsideRef.current) {
      checklistAsideRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
      });
    }
  };

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    const delta = event.key === 'ArrowRight' ? 1 : -1;
    const nextIndex =
      (index + delta + SERVICE_CATEGORIES.length) % SERVICE_CATEGORIES.length;
    const nextCategory = SERVICE_CATEGORIES[nextIndex];
    setActiveTab(nextCategory.id);
    tabRefs.current[nextCategory.id]?.focus();
  };

  const handleAskAboutMissing = () => {
    const missingItems = currentChecklist.items.filter(
      (_, idx) => !currentChecks[idx]
    );
    const note =
      missingItems.length > 0 && missingItems.length < currentChecklist.items.length
        ? `Need guidance on missing documents for ${currentChecklist.title}: ${missingItems.join('; ')}`
        : undefined;
    onEnquireService(currentChecklist.serviceValue, note);
  };

  return (
    <section id="services" className="py-12 bg-light-surface scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6 flex flex-col gap-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h2 className="font-headline text-[24px] leading-[30px] sm:text-[32px] sm:leading-[38px] tracking-[-0.4px] font-bold text-light-on-surface">
              Services &amp; Document Checklists
            </h2>
            <p className="font-body text-[16px] leading-[24px] text-light-on-surface-variant max-w-prose text-balance">
              Select a category to inspect services, check what papers to bring,
              or pre-fill your enquiry in one click.
            </p>
          </div>
          <span className="font-label text-[12px] leading-[16px] tracking-[0.2px] font-semibold text-light-on-surface-variant">
            Confirm exact scope &amp; fees directly with our office
          </span>
        </div>

        <div className="flex flex-col gap-6">
          {/* Category Tabs */}
          <div
            role="tablist"
            aria-label="Service categories"
            className="flex flex-wrap items-center gap-2 border-b border-light-outline-variant pb-2"
          >
            {SERVICE_CATEGORIES.map((category, index) => {
              const isSelected = category.id === activeTab;
              return (
                <button
                  key={category.id}
                  ref={(el) => {
                    tabRefs.current[category.id] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`tab-${category.id}`}
                  aria-selected={isSelected}
                  aria-controls={`panel-${category.id}`}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setActiveTab(category.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, index)}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-[4px] transition-colors duration-100 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                    isSelected
                      ? 'bg-light-primary text-light-on-primary'
                      : 'bg-light-surface-container-low text-light-on-surface-variant hover:bg-light-surface-container'
                  }`}
                >
                  <CategoryIcon icon={category.icon} />
                  <span className="font-label text-[14px] leading-[18px] tracking-[0.1px] font-semibold">
                    {category.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Grid + Checklist Drawer Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-8">
              <div
                role="tabpanel"
                id={`panel-${currentCategory.id}`}
                aria-labelledby={`tab-${currentCategory.id}`}
                tabIndex={0}
                className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch"
              >
                {currentCategory.services.map((service) => {
                  const isChecklistActive =
                    activeChecklistKey === service.checklistKey;
                  return (
                    <article
                      key={service.id}
                      className={`bg-light-surface-container-lowest border rounded-[4px] p-6 flex flex-col justify-between gap-4 h-full transition-colors duration-100 ${
                        isChecklistActive
                          ? 'border-light-primary'
                          : 'border-light-outline-variant'
                      }`}
                    >
                      <div className="flex flex-col gap-1.5">
                        <h3 className="font-title text-[18px] leading-[24px] font-semibold text-light-on-surface">
                          {service.title}
                        </h3>
                        <p className="font-body text-[14px] leading-[21px] text-light-on-surface-variant">
                          {service.description}
                        </p>
                      </div>
                      <footer className="flex flex-wrap items-center gap-2 pt-2 border-t border-light-outline-variant">
                        <button
                          type="button"
                          onClick={() =>
                            onEnquireService(service.enquireValue)
                          }
                          className="bg-light-primary text-light-on-primary rounded-[4px] px-4 py-1.5 font-label text-[12px] leading-[16px] tracking-[0.2px] font-semibold hover:bg-light-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-100 cursor-pointer whitespace-nowrap"
                        >
                          Enquire Now
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            handleSelectChecklist(service.checklistKey)
                          }
                          aria-pressed={isChecklistActive}
                          className={`border rounded-[4px] px-4 py-1.5 font-label text-[12px] leading-[16px] tracking-[0.2px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-100 cursor-pointer whitespace-nowrap ${
                            isChecklistActive
                              ? 'bg-light-secondary-container text-light-on-secondary-container border-light-primary'
                              : 'bg-light-surface-container-low text-light-primary border-light-outline-variant hover:bg-light-surface-container'
                          }`}
                        >
                          Checklist
                        </button>
                      </footer>
                    </article>
                  );
                })}
              </div>
            </div>

            {/* Right: Interactive Document Checklist Drawer */}
            <aside
              ref={checklistAsideRef}
              className="lg:col-span-4 lg:sticky lg:top-24 bg-light-surface-container-low border border-light-outline-variant rounded-[4px] p-6 flex flex-col gap-4"
            >
              <div className="flex items-start justify-between gap-2 border-b border-light-outline-variant pb-2">
                <div>
                  <span className="font-label text-[12px] leading-[16px] tracking-[0.2px] font-semibold text-light-primary">
                    Document Readiness ·{' '}
                    <span className="font-mono tabular-nums">
                      {readyCount}/{currentChecklist.items.length}
                    </span>{' '}
                    ready
                  </span>
                  <h3 className="font-headline text-[18px] leading-[24px] font-semibold text-light-on-surface mt-0.5">
                    {currentChecklist.title}
                  </h3>
                </div>
                <ClipboardCheck
                  className="w-5 h-5 text-light-primary shrink-0 mt-0.5"
                  aria-hidden="true"
                />
              </div>

              <p className="font-body text-[14px] leading-[21px] text-light-on-surface-variant">
                Tick off items you already have before visiting our Tar Bund
                office:
              </p>

              <ul className="flex flex-col gap-2.5">
                {currentChecklist.items.map((item, idx) => {
                  const isChecked = currentChecks[idx] ?? false;
                  return (
                    <li key={`${activeChecklistKey}-${idx}`}>
                      <label className="flex items-start gap-2.5 cursor-pointer group">
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => handleToggleItem(idx)}
                          className="mt-1 w-4 h-4 rounded-[4px] border-light-outline-variant accent-light-primary focus:ring-light-primary shrink-0 cursor-pointer"
                        />
                        <span
                          className={`font-body text-[14px] leading-[21px] transition-colors duration-100 ${
                            isChecked
                              ? 'text-light-on-surface-variant line-through'
                              : 'text-light-on-surface group-hover:text-light-primary'
                          }`}
                        >
                          {item}
                        </span>
                      </label>
                    </li>
                  );
                })}
              </ul>

              <button
                type="button"
                onClick={handleAskAboutMissing}
                className="mt-1 inline-flex items-center justify-center gap-1.5 bg-light-surface-container-lowest text-light-primary border border-light-outline-variant rounded-[4px] px-4 py-2 font-label text-[12px] leading-[16px] tracking-[0.2px] font-semibold hover:bg-light-surface-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-100 cursor-pointer"
              >
                <span>Ask about missing documents</span>
                <ArrowUp className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
