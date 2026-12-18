import { Component, type ErrorInfo, type ReactNode } from 'react';

interface PageErrorBoundaryProps {
  /** Changing this value (the current page id) clears a previous error. */
  resetKey: string;
  children: ReactNode;
}

interface PageErrorBoundaryState {
  hasError: boolean;
  resetKey: string;
}

/**
 * Keeps one page's render error from blanking the whole site: the header and
 * footer stay up, and navigating to another page recovers automatically.
 */
export class PageErrorBoundary extends Component<PageErrorBoundaryProps, PageErrorBoundaryState> {
  state: PageErrorBoundaryState = { hasError: false, resetKey: this.props.resetKey };

  static getDerivedStateFromError(): Partial<PageErrorBoundaryState> {
    return { hasError: true };
  }

  static getDerivedStateFromProps(
    props: PageErrorBoundaryProps,
    state: PageErrorBoundaryState
  ): Partial<PageErrorBoundaryState> | null {
    return props.resetKey === state.resetKey ? null : { hasError: false, resetKey: props.resetKey };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('Page failed to render', error, info.componentStack);
  }

  render(): ReactNode {
    if (!this.state.hasError) return this.props.children;
    return (
      <section className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-start justify-center gap-4 px-6 py-24">
        <h1 className="font-display text-3xl font-extrabold text-[var(--mecf-ink)]">This page could not load</h1>
        <p className="text-base text-[var(--mecf-muted)]">
          Something went wrong while showing this page. Reload to try again, or use the menu to open another page.
        </p>
        <a
          href="/"
          className="rounded-md bg-[var(--mecf-ink)] px-5 py-2.5 text-sm font-semibold text-white hover:opacity-90"
        >
          Back to home
        </a>
      </section>
    );
  }
}
