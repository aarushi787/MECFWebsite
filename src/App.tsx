/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { Navbar, PageId } from './components/Navbar';
import { Footer } from './components/EnquiryAndFooter';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { OriginPage } from './pages/OriginPage';
import { ServicesPage } from './pages/ServicesPage';
import { OperatingPartnersPage } from './pages/OperatingPartnersPage';
import { CompliancePage } from './pages/CompliancePage';
import { ContactPage } from './pages/ContactPage';
import { playLeave, playEnter } from './engine/transition';
import { resetScroll, refreshScroll } from './engine/scroll';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [enquiryNote, setEnquiryNote] = useState('');
  const isTransitioning = useRef(false);

  // Synchronize initial page with URL hash and listen for browser back/forward navigation
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '') as PageId;
      const validPages: PageId[] = [
        'home',
        'about',
        'origin',
        'services',
        'operating-partners',
        'compliance',
        'contact',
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
      </main>

      <Footer onNavigate={navigateTo} />
    </div>
  );
}
