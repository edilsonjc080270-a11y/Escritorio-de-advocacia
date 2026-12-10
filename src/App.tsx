import { useState } from 'react';
import { BlogSection } from './components/BlogSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { PracticeAreasSection } from './components/PracticeAreasSection';
import { TeamSection } from './components/TeamSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import type { PracticeAreaKey } from './data/firmData';

export default function App() {
  const [selectedArea, setSelectedArea] = useState<PracticeAreaKey | null>(null);

  const navigateToContact = (area?: PracticeAreaKey) => {
    if (area) {
      setSelectedArea(area);
    }
    const contactEl = document.getElementById('contato');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-[#0B1320]">
      <Header onSelectConsultation={() => navigateToContact()} />

      <main>
        <HeroSection onPrimaryCta={() => navigateToContact()} />
        <PracticeAreasSection onSelectArea={(area) => navigateToContact(area)} />
        <TeamSection onConsultPartner={(area) => navigateToContact(area)} />
        <TestimonialsSection />
        <BlogSection onConsultTopic={(area) => navigateToContact(area)} />
        <ContactSection preselectedArea={selectedArea} />
      </main>

      <Footer />
    </div>
  );
}
