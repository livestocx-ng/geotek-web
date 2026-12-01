"use client";

import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { useMotionAllowed } from "./useMotionAllowed";

/**
 * The page's <main>. Each route change mounts a fresh element that fades in.
 * The first load does not animate, so server HTML is visible straight away.
 */
export function PageEnter({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const allowed = useMotionAllowed();

  return (
    <motion.main
      key={pathname}
      id="content"
      tabIndex={-1}
      initial={allowed ? { opacity: 0, y: 14 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.21, 0.6, 0.25, 1] }}
    >
      {children}
    </motion.main>
  );
}
