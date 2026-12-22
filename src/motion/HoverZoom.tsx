import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { EASE } from './tokens';

const ZOOM_VARIANTS = { rest: { scale: 1 }, hover: { scale: 1.03 } } as const;

interface HoverZoomProps {
  children: ReactNode;
  className?: string;
}

/** Clips its child to the frame and zooms it by 1.03 on hover. Transform only. */
export function HoverZoom({ children, className = '' }: HoverZoomProps) {
  return (
    <motion.div initial="rest" whileHover="hover" className={`overflow-hidden ${className}`}>
      <motion.div variants={ZOOM_VARIANTS} className="h-full" transition={{ duration: 0.5, ease: EASE }}>
        {children}
      </motion.div>
    </motion.div>
  );
}
