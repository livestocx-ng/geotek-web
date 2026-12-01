"use client";

import { useEffect, useState, type RefObject } from "react";
import { useInView } from "framer-motion";

export function useSceneActive(ref: RefObject<HTMLElement | null>) {
  const inView = useInView(ref, { amount: 0.08 });
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const onChange = () => setVisible(document.visibilityState === "visible");
    onChange();
    document.addEventListener("visibilitychange", onChange);
    return () => document.removeEventListener("visibilitychange", onChange);
  }, []);

  return inView && visible;
}
