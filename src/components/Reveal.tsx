import type { ReactNode } from "react";

type Props = { children: ReactNode; delay?: number; className?: string; y?: number };

/** Layout wrapper for section content. Scroll animation is added later. */
export function Reveal({ children, className }: Props) {
  return <div className={className}>{children}</div>;
}
