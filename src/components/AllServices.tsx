import { useState } from 'react';

const GROUPS: [string, string[]][] = [
  ['Revenue certificates', ['Caste Certificate (SC/ST/BC)', 'Income Certificate', 'Integrated Certificate (Caste, Nativity & DOB)', 'Residence Certificate', 'Nativity Certificate', 'EWS Certificate', 'EBC Certificate', 'OBC Certificate', 'Creamy Layer Certificate', 'Non-Creamy Layer Certificate', 'Minority Certificate', 'No Earning Member Certificate', 'No Property Certificate', 'Family Member Certificate', 'Local Candidate Certificate', 'Agricultural Income Certificate', 'Gap Certificate']],
  ['Birth and death', ['Birth Certificate', 'Birth Certificate Corrections', 'Late Birth Registration', 'Death Certificate', 'Death Certificate Corrections', 'Late Death Registration']],
  ['Other citizen services', ['Missing / Lost Document Application', 'Certified Copies of Documents', 'Change of Name Application', 'Residence Certificate for Passport']],
  ['Marriage and registration', ['Hindu Marriage Certificate', 'Special Marriage Registration', 'Firm Registration', 'Society Registration', 'Encumbrance Certificate (EC)', 'Certified Registration Document', 'Registration Slot Booking']],
  ['Business and commercial', ['Trade License', 'GST Registration Assistance', 'FSSAI License', 'Labour License', 'MSME Registration', 'Firm Registration', 'Money Lending License', 'Pawn Broker License']],
];

export function AllServices({ onEnquire }: { onEnquire: (service: string, note: string) => void }) {
  const [active, setActive] = useState(0);
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();
  const items = q
    ? [...new Set(GROUPS.flatMap(([, list]) => list))].filter((s) => s.toLowerCase().includes(q))
    : GROUPS[active][1];

  return (
    <section id="all-services" className="py-14 bg-light-surface-container-low scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="font-display text-3xl font-bold">Our services</h2>
        <p className="mt-2">Find your service and send us an enquiry for help with it.</p>
        <input type="search" value={query} onChange={(e) => setQuery(e.target.value)}
          aria-label="Search services" placeholder="Search, for example income or birth"
          className="mt-5 w-full max-w-md rounded-full border border-light-outline-variant bg-white px-5 py-3" />
        {!q && (
          <div className="mt-4 flex flex-wrap gap-2">
            {GROUPS.map(([name], i) => (
              <button key={name} onClick={() => setActive(i)} aria-pressed={i === active}
                className={`rounded-full px-4 py-2 font-semibold ${i === active ? 'bg-light-primary text-white' : 'bg-white'}`}>
                {name}
              </button>
            ))}
          </div>
        )}
        <ul className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {items.map((s) => (
            <li key={s} className="flex items-center justify-between gap-3 bg-white rounded-lg border border-light-outline-variant p-4">
              <span>{s}</span>
              <button onClick={() => onEnquire('Other Service', `Service: ${s}`)}
                aria-label={`Enquire about ${s}`} className="shrink-0 font-semibold text-light-primary">
                Enquire
              </button>
            </li>
          ))}
        </ul>
        {items.length === 0 && <p className="mt-4">No match. Send an enquiry and tell us what you need.</p>}
      </div>
    </section>
  );
}
