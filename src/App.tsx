import React, { useState, useEffect } from 'react';
import { CursorProvider } from './context/CursorContext';
import { CustomCursor } from './components/cursor/CustomCursor';
import { Preloader } from './components/preloader/Preloader';
import { Navbar } from './components/navigation/Navbar';

import { Home } from './pages/Home';
import { WorkPage } from './pages/WorkPage';
import { StudioPage } from './pages/StudioPage';
import { IdentityPage } from './pages/IdentityPage';
import { JournalPage } from './pages/JournalPage';

export function App() {
  const [loading, setLoading] = useState(true);
  const [activePage, setActivePage] = useState<string>('home');

  // Register GSAP plugins on global window if available
  useEffect(() => {
    if (window.gsap && window.ScrollTrigger) {
      window.gsap.registerPlugin(window.ScrollTrigger);
    }
  }, []);

  const handleNavigate = (page: string) => {
    if (page === 'contact') {
      setActivePage('home');
      setTimeout(() => {
        const ctaEl = document.getElementById('contact-section');
        if (ctaEl) {
          ctaEl.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
        }
      }, 100);
      return;
    }
    setActivePage(page);
  };

  return (
    <CursorProvider>
      <div className="relative min-h-screen bg-[#09090b] text-[#f4f4f5] font-sans overflow-x-hidden selection:bg-[#ff3b00] selection:text-black">
        {/* Preloader Sequence */}
        {loading && <Preloader onComplete={() => setLoading(false)} />}

        {/* Custom Trailing Interactive Cursor */}
        <CustomCursor />

        {/* Floating Navigation */}
        <Navbar activePage={activePage} onNavigate={handleNavigate} />

        {/* Render View Pages */}
        <main className="w-full">
          {activePage === 'home' && <Home onNavigate={handleNavigate} />}
          {activePage === 'work' && <WorkPage onNavigate={handleNavigate} />}
          {activePage === 'studio' && <StudioPage onNavigate={handleNavigate} />}
          {activePage === 'identity' && <IdentityPage onNavigate={handleNavigate} />}
          {activePage === 'journal' && <JournalPage onNavigate={handleNavigate} />}
        </main>
      </div>
    </CursorProvider>
  );
}

export default App;
