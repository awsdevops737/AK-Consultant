import { useRef, useState } from 'react';
import { Carousel } from './components/Carousel';
import { FloatingButtons, OwnerProfile, StepsAndFaq } from './components/Extras';
import { HeroEnquirySection } from './components/HeroEnquirySection';
import { OfficeDetailsAndFooter } from './components/OfficeDetailsAndFooter';
import { ServicesChecklistSection } from './components/ServicesChecklistSection';
import { TopBarAndHeader } from './components/TopBarAndHeader';
import { SERVICE_OPTIONS } from './data/consultancyData';

export default function App() {
  const [selectedService, setSelectedService] = useState(
    SERVICE_OPTIONS[0].value
  );
  const [notes, setNotes] = useState('');
  const [formFocusTrigger, setFormFocusTrigger] = useState(0);
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  const handleEnquireService = (serviceValue: string, prefillNote?: string) => {
    setSelectedService(serviceValue);
    if (prefillNote !== undefined) {
      setNotes(prefillNote);
    }
    setFormFocusTrigger((prev) => prev + 1);
    const enquirySection = document.getElementById('enquiry-form');
    if (enquirySection) {
      enquirySection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body antialiased">
      <TopBarAndHeader />

      <main id="top" className="flex-1">
        <Carousel />
        <HeroEnquirySection
          selectedService={selectedService}
          onServiceChange={setSelectedService}
          notes={notes}
          onNotesChange={setNotes}
          nameInputRef={nameInputRef}
          formFocusTrigger={formFocusTrigger}
        />

        <ServicesChecklistSection onEnquireService={handleEnquireService} />

        <StepsAndFaq />
        <OwnerProfile />
        <OfficeDetailsAndFooter />
        <FloatingButtons />
      </main>
    </div>
  );
}