"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

export function ClientOnly({ children }: { children: React.ReactNode }) {
  // false during prerender and hydration, true once running in the browser
  const mounted = useSyncExternalStore(subscribe, () => true, () => false);
  if (!mounted) return null;
  return <>{children}</>;
}
