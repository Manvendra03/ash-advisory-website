"use client";

import { useEffect, useState } from "react";

import { MOTION } from "@/constants/ui";
import { prefersReducedMotion } from "@/lib/motion";

/** Counts from 0 to `target` with a cubic ease-out once `shouldStart` is true. */
export function useCountUp(target: number, shouldStart: boolean) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!shouldStart) return;

    const duration = prefersReducedMotion() ? 0 : MOTION.countUpDurationMs;
    const startedAt = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const progress = duration ? Math.min(Math.max(now - startedAt, 0) / duration, 1) : 1;
      setCount(Math.floor(target * (1 - (1 - progress) ** 3)));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, shouldStart]);

  return count;
}
