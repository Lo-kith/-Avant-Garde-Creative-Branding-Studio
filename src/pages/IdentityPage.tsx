import React from 'react';
import { DesignSystemSection } from '../components/sections/DesignSystem';
import { ServicesSection } from '../components/sections/Services';
import { ContactCTA } from '../components/sections/ContactCTA';
import { Footer } from '../components/sections/Footer';

interface IdentityPageProps {
  onNavigate: (page: string) => void;
}

export const IdentityPage: React.FC<IdentityPageProps> = ({ onNavigate }) => {
  return (
    <div className="pt-24 bg-[#09090b] min-h-screen">
      <DesignSystemSection />
      <ServicesSection />
      <ContactCTA />
      <Footer onNavigate={onNavigate} />
    </div>
  );
};
