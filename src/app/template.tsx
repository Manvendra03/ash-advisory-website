import type { ReactNode } from "react";

/** Re-mounts on every navigation, giving each page the same soft fade-in. */
export default function Template({ children }: Readonly<{ children: ReactNode }>) {
  return <div className="animate-page-in motion-reduce:animate-none">{children}</div>;
}
