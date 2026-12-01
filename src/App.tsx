/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Navbar, PageId } from './components/Navbar';
import { Footer } from './components/EnquiryAndFooter';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { OriginPage } from './pages/OriginPage';
import { ServicesPage } from './pages/ServicesPage';
import { OperatingPartnersPage } from './pages/OperatingPartnersPage';
import { MembershipPage } from './pages/MembershipPage';
import { CompliancePage } from './pages/CompliancePage';
import { ContactPage } from './pages/ContactPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [enquiryNote, setEnquiryNote] = useState('');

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
        'membership',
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
      'membership',
      'compliance',
      'contact',
    ];
    if (validPages.includes(pageId as PageId)) {
      setCurrentPage(pageId as PageId);
      window.location.hash = pageId;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleEnquireWithNote = (note: string) => {
    setEnquiryNote(note);
    navigateTo('contact');
  };

  return (
    <div className="min-h-screen bg-white text-[#111215] flex flex-col justify-between">
      <Navbar currentPage={currentPage} onNavigate={navigateTo} />

      <main id="main" className="flex-grow">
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
        {currentPage === 'membership' && (
          <MembershipPage onNavigate={navigateTo} onEnquireWithNote={handleEnquireWithNote} />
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
