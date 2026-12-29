/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useLayoutEffect, Suspense } from 'react';
import { SubPageReveal } from './components/SubPageReveal';
import { Navbar } from './components/Navbar';
import { navigate, useAppLocation, type PageId } from './router';
import { LAB_DOSSIERS } from './data/labDossiers';
import { SHORT_CODE, standardBySlug } from './data/complianceContent';
import { Footer } from './components/EnquiryAndFooter';
import { ScrollWaveformIndicator } from './components/ScrollWaveformIndicator';
import { PageErrorBoundary } from './components/PageErrorBoundary';
import { HomePage } from './pages/HomePage';
import { AboutPage, CompliancePage, ContactPage, EmcEmiDatasheetPage, OperatingPartnersPage, ServicesPage, preloadAllPages } from './pages/lazyPages';
import { EnquiryTray } from './components/EnquiryTray';
import { jumpWhenReady, resetScrollInstant, refreshScroll } from './engine/scroll';

const SITE_ORIGIN = 'https://mecf.in';

/** Creates the head tag if it is missing, then sets its value. */
function setHeadTag(selector: string, create: () => HTMLElement, attribute: string, value: string): void {
  const tag = document.querySelector(selector) ?? document.head.appendChild(create());
  tag.setAttribute(attribute, value);
}

function metaTag(key: 'name' | 'property', id: string): () => HTMLElement {
  return () => {
    const meta = document.createElement('meta');
    meta.setAttribute(key, id);
    return meta;
  };
}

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
  services: `Capabilities | ${SITE_TITLE}`,
  'operating-partners': `Partners | ${SITE_TITLE}`,
  compliance: `Compliance | ${SITE_TITLE}`,
  contact: `Book a test slot | ${SITE_TITLE}`,
  'emc-emi-environment': `EMC/EMI & Environmental Testing | ${SITE_TITLE}`,
};

export default function App() {
  const { page: currentPage, slug, hash } = useAppLocation();
  const [enquiryNote, setEnquiryNote] = useState('');
  // A lab page is its own view; a /standards/<slug> page is not, as it only opens a row.
  const viewKey = currentPage === 'services' && slug ? `services/${slug}` : currentPage;

  // Per-page title and description; a /standards/<slug> page names its standard.
  useEffect(() => {
    const standard = currentPage === 'compliance' && slug ? standardBySlug(slug) : undefined;
    const lab = currentPage === 'services' ? LAB_DOSSIERS.find((d) => d.slug === slug) : undefined;
    const title = lab
      ? `${lab.lab} | ${SITE_TITLE}`
      : standard
      ? `${SHORT_CODE[standard.code] ?? standard.code} | Compliance | ${SITE_TITLE}`
      : PAGE_TITLES[currentPage];
    const description = lab
      ? `${lab.lab} at MECF Pune, ${lab.floor}, operated by ${lab.operator}: equipment, specifications and test standards.`
      : standard
      ? `${standard.code}: ${standard.scope}. See which MECF lab it maps to.`
      : PAGE_DESCRIPTIONS[currentPage];
    const url = `${SITE_ORIGIN}${window.location.pathname}`;

    document.title = title;
    setHeadTag('meta[name="description"]', metaTag('name', 'description'), 'content', description);
    setHeadTag('link[rel="canonical"]', () => Object.assign(document.createElement('link'), { rel: 'canonical' }), 'href', url);
    setHeadTag('meta[property="og:url"]', metaTag('property', 'og:url'), 'content', url);
    for (const [key, id, value] of [
      ['property', 'og:title', title],
      ['property', 'og:description', description],
      ['name', 'twitter:title', title],
      ['name', 'twitter:description', description],
    ] as const) {
      setHeadTag(`meta[${key}="${id}"]`, metaTag(key, id), 'content', value);
    }
  }, [currentPage, slug]);

  // A link such as /about#origin scrolls to its anchor once the page has mounted.
  useEffect(() => {
    if (hash) jumpWhenReady(hash);
  }, [currentPage, hash]);

  const navigateTo = (target: string) => navigate(target);

  // A note carried to the enquiry form is used once; it must not override a later hand-off.
  useEffect(() => {
    if (currentPage !== 'contact') setEnquiryNote('');
  }, [currentPage]);

  // Once the first page is up, fetch the rest so later navigation never shows an empty frame.
  useEffect(() => {
    const timer = window.setTimeout(preloadAllPages, 1500);
    return () => window.clearTimeout(timer);
  }, []);

  // A new page starts at the top, before it is painted.
  useLayoutEffect(() => {
    resetScrollInstant();
    const frame = requestAnimationFrame(refreshScroll);
    return () => cancelAnimationFrame(frame);
  }, [viewKey]);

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
          <div key={viewKey}>
            <PageErrorBoundary resetKey={viewKey}>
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
                <SubPageReveal>
                  <EmcEmiDatasheetPage onEnquire={handleEnquireWithNote} />
                </SubPageReveal>
              )}
            </Suspense>
            </PageErrorBoundary>

          </div>
      </main>

      {currentPage !== 'contact' && <EnquiryTray />}

      <Footer onNavigate={navigateTo} />

      <ScrollWaveformIndicator />
    </div>
  );
}
