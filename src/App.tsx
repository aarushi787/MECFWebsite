/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { Navbar, PageId } from './components/Navbar';
import { Footer } from './components/EnquiryAndFooter';
import { ScrollWaveformIndicator } from './components/ScrollWaveformIndicator';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { OriginPage } from './pages/OriginPage';
import { ServicesPage } from './pages/ServicesPage';
import { OperatingPartnersPage } from './pages/OperatingPartnersPage';
import { CompliancePage } from './pages/CompliancePage';
import { ContactPage } from './pages/ContactPage';
import { EmcEmiDatasheetPage } from './pages/EmcEmiDatasheetPage';
import { playLeave, playEnter } from './engine/transition';
import { resetScroll, refreshScroll } from './engine/scroll';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [enquiryNote, setEnquiryNote] = useState('');
  const isTransitioning = useRef(false);

  // Synchronize initial page with URL hash and listen for browser back/forward navigation
  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.pathname === '/facilities/emc-emi-environment') {
        setCurrentPage('emc-emi-environment');
        return;
      }
      const hash = window.location.hash.replace('#', '') as PageId;
      const validPages: PageId[] = [
        'home',
        'about',
        'origin',
        'services',
        'operating-partners',
        'compliance',
        'contact',
        'emc-emi-environment',
      ];
      if (validPages.includes(hash)) {
        setCurrentPage(hash);
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (pageId: string) => {
      const validPages: PageId[] = [
      'home',
      'about',
      'origin',
      'services',
      'operating-partners',
      'compliance',
      'contact',
      'emc-emi-environment',
    ];
    if (!validPages.includes(pageId as PageId) || pageId === currentPage || isTransitioning.current) {
      return;
    }
    isTransitioning.current = true;
    void (async () => {
      await playLeave();
      setCurrentPage(pageId as PageId);
      window.location.hash = pageId;
      resetScroll();
      requestAnimationFrame(refreshScroll);
      await playEnter();
      isTransitioning.current = false;
    })();
  };

  const handleEnquireWithNote = (note: string) => {
    setEnquiryNote(note);
    navigateTo('contact');
  };

  return (
    <div className="min-h-screen bg-white text-[#111215] flex flex-col justify-between">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div id="curtain" aria-hidden="true" className="curtain">
        <div className="curtain__panel" />
      </div>

      <Navbar currentPage={currentPage} onNavigate={navigateTo} />

      <main id="main" tabIndex={-1} className="flex-grow outline-none">
        {currentPage === 'home' && (
          <HomePage onNavigate={navigateTo} onEnquireWithNote={handleEnquireWithNote} />
        )}
        {currentPage === 'about' && <AboutPage onNavigate={navigateTo} />}
        {currentPage === 'origin' && <OriginPage onNavigate={navigateTo} />}
        {currentPage === 'services' && (
          <ServicesPage onNavigate={navigateTo} onEnquireWithNote={handleEnquireWithNote} />
        )}
        {currentPage === 'operating-partners' && (
          <OperatingPartnersPage onNavigate={navigateTo} onEnquireWithNote={handleEnquireWithNote} />
        )}
        {currentPage === 'compliance' && (
          <CompliancePage onNavigate={navigateTo} onEnquireWithNote={handleEnquireWithNote} />
        )}
        {currentPage === 'contact' && (
          <ContactPage onNavigate={navigateTo} preselectedNote={enquiryNote} />
        )}
        {currentPage === 'emc-emi-environment' && (
          <EmcEmiDatasheetPage onEnquire={handleEnquireWithNote} />
        )}
      </main>

      <Footer onNavigate={navigateTo} />

      <ScrollWaveformIndicator />

      <div className="fixed bottom-0 inset-x-0 z-[60] grid grid-cols-2 border-t border-[#263241]/15 bg-white p-2 sm:hidden">
        <button
          type="button"
          onClick={() => navigateTo('compliance')}
          className="min-h-[44px] border-r border-[#D9DFDA] text-sm font-semibold text-[#263241]"
        >
          Search Standards
        </button>
        <button
          type="button"
          onClick={() => navigateTo('contact')}
          className="min-h-[44px] ml-2 rounded-md bg-[#263241] text-sm font-semibold text-white"
        >
          Request a Quote
        </button>
      </div>
    </div>
  );
}
