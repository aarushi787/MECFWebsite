// Path-based routing on the History API, with a legacy #hash fallback.
// Clean URLs: /services, /services/<lab>, /standards, /standards/<slug>, /partners, /about, /contact, /emc-emi-environment.
// Legacy links keep working: #services, #compliance?lab=design, /#origin, /origin, /facilities/emc-emi-environment.
import { useMemo, useSyncExternalStore } from 'react';

export type PageId =
  | 'home'
  | 'about'
  | 'services'
  | 'operating-partners'
  | 'compliance'
  | 'contact'
  | 'emc-emi-environment';

export const PAGE_PATH: Readonly<Record<PageId, string>> = {
  home: '/',
  about: '/about',
  services: '/services',
  'operating-partners': '/partners',
  compliance: '/standards',
  contact: '/contact',
  'emc-emi-environment': '/emc-emi-environment',
};

const PAGE_IDS = Object.keys(PAGE_PATH) as PageId[];

/** Each lab's own page. The slugs match LabDossier['slug'] in data/labDossiers. */
export const labPath = (slug: string): string => `${PAGE_PATH.services}/${slug}`;
const LAB_ROUTE = /^\/services\/(design|diagnostics|environmental|emi-emc)$/;

/** Old page ids and paths that now live elsewhere. */
const REDIRECTS: Readonly<Record<string, string>> = {
  origin: '/about#origin',
  '/origin': '/about#origin',
  '/facilities/emc-emi-environment': '/emc-emi-environment',
  '/operating-partners': '/partners',
  '/compliance': '/standards',
};

const LOCATION_EVENT = 'mecf:locationchange';

export function isPageId(value: string): value is PageId {
  return (PAGE_IDS as readonly string[]).includes(value);
}

/** The page and optional /standards/<slug> or /services/<lab> a pathname belongs to, or undefined for an unknown path. */
export function resolvePath(pathname: string): { page: PageId; slug: string } | undefined {
  const clean = pathname.replace(/\/+$/, '') || '/';
  const standard = /^\/standards\/([a-z0-9-]+)$/.exec(clean);
  if (standard) return { page: 'compliance', slug: standard[1] };
  const lab = LAB_ROUTE.exec(clean);
  if (lab) return { page: 'services', slug: lab[1] };
  const page = PAGE_IDS.find((id) => PAGE_PATH[id] === clean);
  return page ? { page, slug: '' } : undefined;
}

/**
 * Turns a navigation target into a URL. Accepts a page id with optional query and anchor
 * ('compliance?lab=design', 'about#origin'), a legacy id ('origin'), or an absolute path ('/standards/cispr-25').
 */
export function hrefFor(target: string): string | undefined {
  if (REDIRECTS[target]) return REDIRECTS[target];
  const anchorAt = target.indexOf('#');
  const anchor = anchorAt >= 0 ? target.slice(anchorAt) : '';
  const beforeAnchor = anchorAt >= 0 ? target.slice(0, anchorAt) : target;
  const queryAt = beforeAnchor.indexOf('?');
  const query = queryAt >= 0 ? beforeAnchor.slice(queryAt) : '';
  const base = queryAt >= 0 ? beforeAnchor.slice(0, queryAt) : beforeAnchor;

  if (base.startsWith('/')) {
    const redirected = REDIRECTS[base];
    if (redirected) return `${redirected}${query}`;
    return resolvePath(base) ? `${base}${query}${anchor}` : undefined;
  }
  if (REDIRECTS[base]) return `${REDIRECTS[base]}${query}`;
  return isPageId(base) ? `${PAGE_PATH[base]}${query}${anchor}` : undefined;
}

/** A click the app should handle itself; anything else (new tab, new window) belongs to the browser. */
export function isPlainClick(event: { button: number; metaKey: boolean; ctrlKey: boolean; shiftKey: boolean; altKey: boolean }): boolean {
  return event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
}

function notify(): void {
  window.dispatchEvent(new Event(LOCATION_EVENT));
}

/**
 * Rewrites legacy URLs in place: hash routes at the site root (/#services, /#compliance?lab=design, /#origin)
 * and retired paths. Anchors inside a real page (/about#origin) are left alone.
 */
export function normalizeLegacyUrl(): void {
  const { pathname, hash } = window.location;
  const redirected = REDIRECTS[pathname.replace(/\/+$/, '')];
  if (redirected) {
    window.history.replaceState(null, '', redirected);
    return;
  }
  if (pathname !== '/' || !hash) return;
  const target = hrefFor(hash.slice(1));
  if (target) window.history.replaceState(null, '', target);
}

export function navigate(target: string, options: { replace?: boolean } = {}): void {
  const href = hrefFor(target);
  if (!href) return;
  const current = `${window.location.pathname}${window.location.search}${window.location.hash}`;
  if (href === current) return;
  if (options.replace) window.history.replaceState(null, '', href);
  else window.history.pushState(null, '', href);
  notify();
}

function subscribe(onChange: () => void): () => void {
  const onHash = () => {
    normalizeLegacyUrl();
    onChange();
  };
  window.addEventListener('popstate', onChange);
  window.addEventListener('hashchange', onHash);
  window.addEventListener(LOCATION_EVENT, onChange);
  return () => {
    window.removeEventListener('popstate', onChange);
    window.removeEventListener('hashchange', onHash);
    window.removeEventListener(LOCATION_EVENT, onChange);
  };
}

const snapshot = (): string => `${window.location.pathname}${window.location.search}${window.location.hash}`;

export interface AppLocation {
  readonly page: PageId;
  /** Standard slug on /standards/<slug> or lab slug on /services/<lab>, else empty. */
  readonly slug: string;
  readonly search: URLSearchParams;
  /** Anchor without the '#', else empty. */
  readonly hash: string;
}

/** Current location as page, standard slug, query and anchor. Unknown paths fall back to home. */
export function useAppLocation(): AppLocation {
  const key = useSyncExternalStore(subscribe, snapshot, () => '/');
  return useMemo(() => {
    const url = new URL(key, 'http://local');
    const resolved = resolvePath(url.pathname) ?? { page: 'home' as const, slug: '' };
    return { page: resolved.page, slug: resolved.slug, search: url.searchParams, hash: url.hash.replace('#', '') };
  }, [key]);
}
