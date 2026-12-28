'use client';
import { useEffect, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';

export function RouteIndicator({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  useEffect(() => {
    document.body.setAttribute('data-route', pathname);
  }, [pathname]);
  return <>{children}</>;
}
