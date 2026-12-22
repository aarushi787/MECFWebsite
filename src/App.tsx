/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, Suspense, lazy } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SubPageReveal } from './components/SubPageReveal';
import { Navbar } from './components/Navbar';
import { navigate, useAppLocation, type PageId } from './router';
import { SHORT_CODE, standardBySlug } from './data/complianceContent';
import { Footer } from './components/EnquiryAndFooter';
import { ScrollWaveformIndicator } from './components/ScrollWaveformIndicator';
import { PageErrorBoundary } from './components/PageErrorBoundary';
import { HomePage } from './pages/HomePage';
import { FADE } from './motion/tokens';
import { jumpWhenReady, resetScrollInstant, refreshScroll } from './engine/scroll';
import { ClosingBand } from './components/ClosingBand';

const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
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

const PAGE_DESCRIPTIONS: Record<PageId, string> = {
  home: 'MECF, the MCCIA Electronic Cluster Foundation at MIDC Bhosari, Pune: a 10 m semi-anechoic chamber, environmental and vibration labs and ISO/IEC 17025 testing, open to every industry.',
  about: 'About MECF: how MCCIA and the Government of India built the Common Facility Centre at MIDC Bhosari, Pune, and the board, committee and team that run it.',
  services: 'The four MECF labs at MIDC Bhosari, Pune: Design Centre, Test & Measurement Lab, Environmental Labs and the EMI/EMC Chamber, with key equipment and standards covered.',
  'operating-partners': 'The MECF consortium: TÜV Rheinland India, Cyronics Instruments, 3D Engineering Automation, MCCIA, and MeitY with the Government of Maharashtra.',
  compliance: 'Search the standards MECF supports, from CISPR and IEC to MIL-STD, and see which MECF lab each one maps to.',
  contact: 'Book a test slot at MECF Pune. Phone +91 99756 06686, email gm@mecf.in. J/P-8, MIDC Bhosari, Telco Road, Pune 411026.',
  'emc-emi-environment': 'MECF EMC/EMI laboratory: emissions and immunity testing in semi-anechoic chambers, with facility specifications and supported standards.',
};

const PAGE_TITLES: Record<PageId, string> = {
  home: `${SITE_TITLE} — Pune, MIDC Bhosari`,
  about: `About MECF | ${SITE_TITLE}`,
  services: `Services | ${SITE_TITLE}`,
  'operating-partners': `Partners | ${SITE_TITLE}`,
  compliance: `Standards | ${SITE_TITLE}`,
  contact: `Book a test slot | ${SITE_TITLE}`,
  'emc-emi-environment': `EMC/EMI & Environmental Testing | ${SITE_TITLE}`,
};

export default function App() {
  const { page: currentPage, slug, hash } = useAppLocation();
  const [enquiryNote, setEnquiryNote] = useState('');

  // Per-page title and description; a /standards/<slug> page names its standard.
  useEffect(() => {
    const standard = slug ? standardBySlug(slug) : undefined;
    document.title = standard
      ? `${SHORT_CODE[standard.code] ?? standard.code} | Standards | ${SITE_TITLE}`
      : PAGE_TITLES[currentPage];
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', standard ? `${standard.code}: ${standard.scope}. See which MECF lab it maps to.` : PAGE_DESCRIPTIONS[currentPage]);
  }, [currentPage, slug]);

  // A link such as /about#origin scrolls to its anchor once the page has mounted.
  useEffect(() => {
    if (hash) jumpWhenReady(hash);
  }, [currentPage, hash]);

  const navigateTo = (target: string) => navigate(target);

  // The outgoing page has finished fading: start the incoming one at the top.
  const handleExitComplete = () => {
    resetScrollInstant();
    requestAnimationFrame(refreshScroll);
  };

  const handleEnquireWithNote = (note: string) => {
    setEnquiryNote(note);
    navigateTo('contact');
  };

  return (
    <div className="min-h-screen bg-[var(--canvas)] text-[var(--ink-primary)] flex flex-col justify-between">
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
                <HomePage onNavigate={navigateTo} />
              )}
              {currentPage === 'about' && (
                <SubPageReveal>
                  <AboutPage onNavigate={navigateTo} onEnquireWithNote={handleEnquireWithNote} />
                </SubPageReveal>
              )}
              {currentPage === 'services' && (
                <SubPageReveal>
                  <ServicesPage onNavigate={navigateTo} onEnquireWithNote={handleEnquireWithNote} />
                </SubPageReveal>
              )}
              {currentPage === 'operating-partners' && (
                <SubPageReveal>
                  <OperatingPartnersPage onNavigate={navigateTo} onEnquireWithNote={handleEnquireWithNote} />
                </SubPageReveal>
              )}
              {currentPage === 'compliance' && (
                <SubPageReveal>
                  <CompliancePage onNavigate={navigateTo} onEnquireWithNote={handleEnquireWithNote} />
                </SubPageReveal>
              )}
              {currentPage === 'contact' && (
                <SubPageReveal>
                  <ContactPage onNavigate={navigateTo} preselectedNote={enquiryNote} />
                </SubPageReveal>
              )}
              {currentPage === 'emc-emi-environment' && (
                <EmcEmiDatasheetPage onEnquire={handleEnquireWithNote} />
              )}
            </Suspense>
            </PageErrorBoundary>

          </motion.div>
        </AnimatePresence>
      </main>

      {currentPage !== 'contact' && currentPage !== 'home' && <ClosingBand onBook={() => navigateTo('contact')} />}

      <Footer onNavigate={navigateTo} />

      <ScrollWaveformIndicator />

      {currentPage !== 'home' && <div className="fixed inset-x-0 bottom-0 z-[60] border-t border-[var(--border-hairline)] bg-[var(--canvas)] p-2 sm:hidden">
        <button type="button" onClick={() => navigateTo('contact')} className="btn-primary w-full">
          Book a test slot <span aria-hidden="true">&rarr;</span>
        </button>
      </div>}
    </div>
  );
}
