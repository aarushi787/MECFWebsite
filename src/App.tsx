/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, Suspense, lazy } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Navbar, PageId } from './components/Navbar';
import { Footer } from './components/EnquiryAndFooter';
import { ScrollWaveformIndicator } from './components/ScrollWaveformIndicator';
import { PageErrorBoundary } from './components/PageErrorBoundary';
import { HomePage } from './pages/HomePage';
import { FADE } from './motion/tokens';
import { resetScroll, refreshScroll } from './engine/scroll';

const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const OriginPage = lazy(() => import('./pages/OriginPage').then((m) => ({ default: m.OriginPage })));
const ServicesPage = lazy(() => import('./pages/ServicesPage').then((m) => ({ default: m.ServicesPage })));
const OperatingPartnersPage = lazy(() =>
  import('./pages/OperatingPartnersPage').then((m) => ({ default: m.OperatingPartnersPage }))
);
const CompliancePage = lazy(() => import('./pages/CompliancePage').then((m) => ({ default: m.CompliancePage })));
const ContactPage = lazy(() => import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })));
const EmcEmiDatasheetPage = lazy(() =>
  import('./pages/EmcEmiDatasheetPage').then((m) => ({ default: m.EmcEmiDatasheetPage }))
);

const SITE_TITLE = 'MECF | MCCIA Electronic Cluster Foundation';

const PAGE_TITLES: Record<PageId, string> = {
  home: `${SITE_TITLE} — Pune, MIDC Bhosari`,
  about: `About MECF | ${SITE_TITLE}`,
  origin: `Origin | ${SITE_TITLE}`,
  services: `Services | ${SITE_TITLE}`,
  'operating-partners': `Operating Partners | ${SITE_TITLE}`,
  compliance: `Compliance & Standards | ${SITE_TITLE}`,
  contact: `Contact & Booking | ${SITE_TITLE}`,
  'emc-emi-environment': `EMC/EMI & Environmental Testing | ${SITE_TITLE}`,
};

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [enquiryNote, setEnquiryNote] = useState('');

  useEffect(() => {
    document.title = PAGE_TITLES[currentPage];
  }, [currentPage]);

  // Synchronize initial page with URL hash and listen for browser back/forward navigation
  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.pathname === '/facilities/emc-emi-environment') {
        setCurrentPage('emc-emi-environment');
        return;
      }
      // A hash may carry a query, e.g. #compliance?lab=design. Only the page part routes.
      const hash = window.location.hash.replace('#', '').split('?')[0] as PageId;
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
    const [basePage] = pageId.split('?');
    if (!validPages.includes(basePage as PageId)) {
      return;
    }
    if (basePage === currentPage) {
      if (window.location.hash !== `#${pageId}`) window.location.hash = pageId;
      return;
    }
    setCurrentPage(basePage as PageId);
    window.location.hash = pageId;
  };

  // The outgoing page has finished fading: start the incoming one at the top.
  const handleExitComplete = () => {
    resetScroll();
    requestAnimationFrame(refreshScroll);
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
      <Navbar currentPage={currentPage} onNavigate={navigateTo} />

      <main id="main" tabIndex={-1} className="flex-grow">
        <AnimatePresence mode="wait" onExitComplete={handleExitComplete}>
          <motion.div
            key={currentPage}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={FADE}
          >
            <PageErrorBoundary resetKey={currentPage}>
            <Suspense fallback={<div className="min-h-screen" aria-hidden="true" />}>
              {currentPage === 'home' && (
                <HomePage onNavigate={navigateTo} onEnquireWithNote={handleEnquireWithNote} />
              )}
              {currentPage === 'about' && (
                <AboutPage onNavigate={navigateTo} onEnquireWithNote={handleEnquireWithNote} />
              )}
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
            </Suspense>
            </PageErrorBoundary>

          </motion.div>
        </AnimatePresence>
      </main>

      <Footer onNavigate={navigateTo} />

      <ScrollWaveformIndicator />

      <div className="fixed bottom-0 inset-x-0 z-[60] grid grid-cols-2 border-t border-[var(--mecf-ink)]/15 bg-white p-2 sm:hidden">
        <button
          type="button"
          onClick={() => navigateTo('compliance')}
          className="min-h-[44px] border-r border-[var(--mecf-blueprint-border)] text-sm font-semibold text-[var(--mecf-ink)]"
        >
          Search standards
        </button>
        <button
          type="button"
          onClick={() => navigateTo('contact')}
          className="min-h-[44px] ml-2 rounded-md bg-[var(--mecf-amber)] text-sm font-semibold text-[var(--mecf-ink)]"
        >
          Quick quote
        </button>
      </div>
    </div>
  );
}
