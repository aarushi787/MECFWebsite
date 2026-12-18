import { useEffect, useRef } from 'react';
import { animate, useInView, useReducedMotion } from 'framer-motion';
import { DURATION, EASE, VIEWPORT } from './tokens';

interface CountUpProps {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}

/**
 * Counts from 0 to `value` once, when first scrolled into view. Tabular numerals keep the
 * width steady while digits change. Reduced-motion users, and anyone before the element is
 * seen, get the final value; assistive tech always reads the final value.
 */
export function CountUp({ value, decimals = 0, prefix = '', suffix = '', className = '' }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, VIEWPORT);
  const prefersReduced = useReducedMotion();

  const format = (n: number): string =>
    `${prefix}${n.toLocaleString('en-IN', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}${suffix}`;
  const finalText = format(value);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReduced) return;
    if (!isInView) {
      el.textContent = format(0);
      return;
    }
    const controls = animate(0, value, {
      duration: DURATION.slow,
      ease: EASE,
      onUpdate: (n) => {
        el.textContent = format(n);
      },
      onComplete: () => {
        el.textContent = finalText;
      },
    });
    return () => controls.stop();
    // format is derived from the props listed here
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isInView, prefersReduced, value, decimals, prefix, suffix]);

  return (
    <>
      <span className="sr-only">{finalText}</span>
      <span ref={ref} aria-hidden="true" className={`tabular-nums ${className}`}>
        {finalText}
      </span>
    </>
  );
}
