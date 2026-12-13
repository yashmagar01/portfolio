import { AnimatePresence, motion } from 'motion/react';
import { useRouterState } from '@tanstack/react-router';
import type { ReactNode } from 'react';

export function EditorPane({ isMobile, children }: { isMobile?: boolean; children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <div className="relative min-h-0 flex-1 overflow-hidden bg-editor">
      <AnimatePresence mode="wait">
        <motion.div
          key={pathname}
          initial={isMobile ? { opacity: 0 } : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={isMobile ? { opacity: 0 } : { opacity: 0, y: -6 }}
          transition={
            isMobile
              ? { duration: 0.08 }
              : { type: 'spring', stiffness: 450, damping: 30, mass: 0.8 }
          }
          className="ide-scrollbar absolute inset-0 overflow-y-auto"
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
