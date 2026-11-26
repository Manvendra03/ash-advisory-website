"use client";

import { MOTION } from "@/constants/ui";
import { useCountUp } from "@/hooks/useCountUp";
import { useInView } from "@/hooks/useInView";

export function Counter({ value }: { value: number }) {
  const { ref, isInView } = useInView<HTMLSpanElement>({ threshold: MOTION.countUpVisibility });
  const count = useCountUp(value, isInView);

  return (
    <span ref={ref}>
      <span aria-hidden="true">{count}</span>
      <span className="sr-only">{value}</span>
    </span>
  );
}
