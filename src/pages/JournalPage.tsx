import React from 'react';
import { JournalSection } from '../components/sections/Journal';
import { ContactCTA } from '../components/sections/ContactCTA';
import { Footer } from '../components/sections/Footer';

interface JournalPageProps {
  onNavigate: (page: string) => void;
}

export const JournalPage: React.FC<JournalPageProps> = ({ onNavigate }) => {
  return (
    <div className="pt-24 bg-[#09090b] min-h-screen">
      <JournalSection />
      <ContactCTA />
      <Footer onNavigate={onNavigate} />
    </div>
  );
};
