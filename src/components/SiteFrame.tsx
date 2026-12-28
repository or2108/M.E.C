import type { ReactNode } from 'react';
import { Footer } from '@/components/Footer';

export function SiteFrame({ children }: { children: ReactNode }) {
  return (
    <>
      <main id="main" className="stage-frame-main relative z-10 w-full overflow-x-hidden">
        {children}
      </main>
      <Footer />
    </>
  );
}