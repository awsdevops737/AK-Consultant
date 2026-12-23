import { useEffect, useState } from 'react';
import { BadgeCheck, Building2, ChevronLeft, ChevronRight, FileSignature, Pause, Play, ReceiptText } from 'lucide-react';

const SLIDES = [
  { title: 'Sale, gift and rental deeds, drafted and filed', text: 'Right opposite the Sub Registration Office, Tar Bund.', bg: 'from-[#06235c] to-[#0d47a1]', Icon: FileSignature },
  { title: 'GHMC mutation and building permissions', text: 'Cantonment assessment, layout and planning paperwork.', bg: 'from-[#0c3b2e] to-[#17755a]', Icon: Building2 },
  { title: 'GST, FSSAI, trade and MSME registrations', text: 'Start your business with the right papers.', bg: 'from-[#4a1d07] to-[#9e4313]', Icon: ReceiptText },
  { title: 'Certificates, affidavits and notary', text: 'Birth, death, caste, income, RTI and translations.', bg: 'from-[#2c1250] to-[#5b2d91]', Icon: BadgeCheck },
];

export function Carousel() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [hover, setHover] = useState(false);
  const go = (n: number) => setIndex((n + SLIDES.length) % SLIDES.length);

  useEffect(() => {
    if (!playing || hover) return;
    const t = window.setTimeout(() => go(index + 1), 4500);
    return () => window.clearTimeout(t);
  }, [index, playing, hover]);

  const btn = 'p-2 rounded-full bg-white/15 text-white';
  return (
    <section aria-label="Our services" aria-roledescription="carousel" className="relative overflow-hidden text-white"
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
      <div className="flex transition-transform duration-700" style={{ transform: `translateX(-${index * 100}%)` }}>
        {SLIDES.map(({ title, text, bg, Icon }, i) => (
          <div key={title} inert={i !== index} className={`w-full shrink-0 bg-gradient-to-br ${bg}`}>
            <div className="max-w-7xl mx-auto px-6 pt-12 pb-20 min-h-[340px] flex items-center justify-between gap-8">
              <div className="max-w-2xl">
                <h2 className="font-display text-3xl sm:text-5xl font-bold">{title}</h2>
                <p className="mt-3 text-lg text-white/85">{text}</p>
                <a href="#enquiry-form" className="inline-block mt-6 bg-white text-[#06235c] font-semibold rounded-full px-6 py-3">Send an enquiry</a>
              </div>
              <Icon className="hidden md:block w-48 h-48 text-white/25 shrink-0" strokeWidth={1} aria-hidden="true" />
            </div>
          </div>
        ))}
      </div>
      <div className="absolute bottom-4 inset-x-0 flex justify-center items-center gap-3">
        <button className={btn} onClick={() => go(index - 1)} aria-label="Previous slide"><ChevronLeft size={18} /></button>
        {SLIDES.map((s, i) => (
          <button key={s.title} onClick={() => go(i)} aria-label={`Slide ${i + 1}`} aria-current={i === index}
            className={`h-2.5 rounded-full ${i === index ? 'w-8 bg-white' : 'w-2.5 bg-white/50'}`} />
        ))}
        <button className={btn} onClick={() => go(index + 1)} aria-label="Next slide"><ChevronRight size={18} /></button>
        <button className={btn} onClick={() => setPlaying(!playing)} aria-label={playing ? 'Pause slides' : 'Play slides'}>
          {playing ? <Pause size={18} /> : <Play size={18} />}
        </button>
      </div>
    </section>
  );
}
