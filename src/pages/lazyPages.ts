import { lazyPage } from '../lazyPage';
import type { PageId } from '../router';

export const AboutPage = lazyPage(() => import('./AboutPage').then((m) => m.AboutPage));
export const ServicesPage = lazyPage(() => import('./ServicesPage').then((m) => m.ServicesPage));
export const OperatingPartnersPage = lazyPage(() => import('./OperatingPartnersPage').then((m) => m.OperatingPartnersPage));
export const CompliancePage = lazyPage(() => import('./CompliancePage').then((m) => m.CompliancePage));
export const ContactPage = lazyPage(() => import('./ContactPage').then((m) => m.ContactPage));
export const EmcEmiDatasheetPage = lazyPage(() => import('./EmcEmiDatasheetPage').then((m) => m.EmcEmiDatasheetPage));

const PAGES: Partial<Record<PageId, { preload: () => Promise<unknown> }>> = {
  about: AboutPage,
  services: ServicesPage,
  'operating-partners': OperatingPartnersPage,
  compliance: CompliancePage,
  contact: ContactPage,
  'emc-emi-environment': EmcEmiDatasheetPage,
};

/** Fetches one page's code. A failed fetch is left for the page's error boundary to report. */
export const preloadPage = (page: PageId): Promise<unknown> => PAGES[page]?.preload().catch(() => undefined) ?? Promise.resolve();

export const preloadAllPages = (): void => {
  (Object.keys(PAGES) as PageId[]).forEach((page) => void preloadPage(page));
};
