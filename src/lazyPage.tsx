import { lazy, useState, type ComponentType } from 'react';

/**
 * A code-split page that can be fetched ahead of rendering. Once its code has arrived it renders
 * straight away, with no empty fallback frame.
 */
export function lazyPage<P extends object>(load: () => Promise<ComponentType<P>>) {
  let Loaded: ComponentType<P> | undefined;
  const preload = () =>
    load().then((component) => {
      Loaded = component;
      return component;
    });
  const Lazy = lazy(() => preload().then((component) => ({ default: component })));

  function Page(props: P) {
    // Decided once per mount, so the page is never swapped out underneath the visitor.
    const [Component] = useState<ComponentType<P>>(() => Loaded ?? (Lazy as unknown as ComponentType<P>));
    return <Component {...props} />;
  }
  return Object.assign(Page, { preload });
}
