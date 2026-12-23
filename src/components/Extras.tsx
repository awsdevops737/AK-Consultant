import { useState } from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import { OFFICE_INFO } from '../data/consultancyData';

export const WHATSAPP = 'https://wa.me/919010742685';

export function OwnerProfile() {
  const [missing, setMissing] = useState(false);
  return (
    <section id="owner" className="py-14 bg-light-secondary-container scroll-mt-20">
      <div className="max-w-4xl mx-auto px-6 flex flex-col sm:flex-row items-center gap-8">
        <div className="w-44 h-44 shrink-0 rounded-full overflow-hidden border-4 border-white shadow-lg bg-light-primary text-white grid place-items-center text-4xl font-display">
          {missing ? 'MW' : <img src="/owner.jpg" alt={OFFICE_INFO.proprietor} className="w-full h-full object-cover" onError={() => setMissing(true)} />}
        </div>
        <div className="text-center sm:text-left">
          <h2 className="font-display text-3xl font-bold">{OFFICE_INFO.proprietor}</h2>
          <p className="font-semibold text-light-primary">Proprietor, serving since {OFFICE_INFO.established}</p>
          <p className="mt-3">Visit us or call to discuss your documents. We confirm what you need before filing.</p>
          <a href={WHATSAPP} target="_blank" rel="noreferrer" className="inline-block mt-4 rounded-full bg-light-primary text-white px-6 py-2.5 font-semibold">Chat on WhatsApp</a>
        </div>
      </div>
    </section>
  );
}

const STEPS = [
  ['Tell us what you need', 'Send the enquiry form, call or message us.'],
  ['Collect your documents', 'Use the checklist for your service.'],
  ['We draft and review', 'Check names, dates and property details with us.'],
  ['Filing and collection', 'We guide you through filing and follow-up.'],
];
const FAQS = [
  ['Where is your office?', OFFICE_INFO.addressFull],
  ['What are your timings?', OFFICE_INFO.hours],
  ['What documents should I bring?', 'Open your service in the checklist section above.'],
  ['How much does it cost?', 'It depends on the document. Send an enquiry and we will tell you before starting.'],
];

export function StepsAndFaq() {
  return (
    <section className="py-14 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12">
      <div>
        <h2 className="font-display text-3xl font-bold mb-6">How it works</h2>
        <ol className="space-y-5">
          {STEPS.map(([t, d], i) => (
            <li key={t} className="flex gap-4">
              <span className="w-10 h-10 shrink-0 rounded-full bg-light-primary text-white grid place-items-center font-bold">{i + 1}</span>
              <div><h3 className="font-semibold text-lg">{t}</h3><p>{d}</p></div>
            </li>
          ))}
        </ol>
      </div>
      <div>
        <h2 className="font-display text-3xl font-bold mb-6">Common questions</h2>
        {FAQS.map(([q, a]) => (
          <details key={q} className="border-b border-light-outline-variant py-4">
            <summary className="cursor-pointer font-semibold">{q}</summary>
            <p className="mt-2">{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function FloatingButtons() {
  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col gap-3">
      <a href={WHATSAPP} target="_blank" rel="noreferrer" aria-label="WhatsApp us" className="p-4 rounded-full bg-[#146c2e] text-white shadow-lg"><MessageCircle /></a>
      <a href={OFFICE_INFO.primaryPhoneHref} aria-label="Call us" className="p-4 rounded-full bg-light-primary text-white shadow-lg"><Phone /></a>
    </div>
  );
}
