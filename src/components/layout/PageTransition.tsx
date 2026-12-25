'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { usePathname } from 'next/navigation';
import { type ReactNode } from 'react';

export type PageTransitionProps = {
  children: ReactNode;
};

/**
 * Short fade + lift when a new route appears. Keyed on pathname so each
 * page mounts fresh.
 *
 * There is deliberately no exit animation: the App Router swaps the old page
 * out immediately, and AnimatePresence mode="wait" could hang on a looping
 * child animation and leave the new page invisible.
 */
export function PageTransition({ children }: PageTransitionProps): JSX.Element {
  const pathname = usePathname();
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <>{children}</>;
  }

  return (
    <motion.div
      key={pathname}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
