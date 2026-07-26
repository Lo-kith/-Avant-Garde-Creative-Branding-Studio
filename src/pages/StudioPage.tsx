import React from 'react';
import { StudioAbout } from '../components/sections/StudioAbout';
import { BrandPhilosophy } from '../components/sections/BrandPhilosophy';
import { ContactCTA } from '../components/sections/ContactCTA';
import { Footer } from '../components/sections/Footer';

interface StudioPageProps {
  onNavigate: (page: string) => void;
}

export const StudioPage: React.FC<StudioPageProps> = ({ onNavigate }) => {
  return (
    <div className="pt-24 bg-[#09090b] min-h-screen">
      <StudioAbout />
      <BrandPhilosophy />
      <ContactCTA />
      <Footer onNavigate={onNavigate} />
    </div>
  );
};
