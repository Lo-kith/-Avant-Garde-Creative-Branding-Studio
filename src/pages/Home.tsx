import React from 'react';
import { Hero } from '../components/sections/Hero';
import { BrandStatement } from '../components/sections/BrandStatement';
import { ServicesSection } from '../components/sections/Services';
import { DesignSystemSection } from '../components/sections/DesignSystem';
import { SelectedWork } from '../components/sections/SelectedWork';
import { InteractiveExperiments } from '../components/sections/InteractiveExperiments';
import { BrandPhilosophy } from '../components/sections/BrandPhilosophy';
import { JournalSection } from '../components/sections/Journal';
import { StudioAbout } from '../components/sections/StudioAbout';
import { ContactCTA } from '../components/sections/ContactCTA';
import { Footer } from '../components/sections/Footer';

interface HomeProps {
  onNavigate: (page: string) => void;
}

export const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  const scrollToServices = () => {
    const el = document.getElementById('services-start');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="w-full">
      <Hero onExploreClick={scrollToServices} onNavigate={onNavigate} />
      <BrandStatement />
      <div id="services-start">
        <ServicesSection />
      </div>
      <DesignSystemSection />
      <SelectedWork onNavigate={onNavigate} />
      <InteractiveExperiments />
      <BrandPhilosophy />
      <JournalSection />
      <StudioAbout />
      <ContactCTA />
      <Footer onNavigate={onNavigate} />
    </div>
  );
};
