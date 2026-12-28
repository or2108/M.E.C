import type { Metadata } from 'next';
import { ReactNode } from 'react';
import dynamic from 'next/dynamic';
import { Heebo, Frank_Ruhl_Libre, Cormorant_Garamond, Alex_Brush } from 'next/font/google';
import './globals.css';
import './stage.css';
import { Providers } from '@/components/Providers';
import { QualityProvider } from '@/components/providers/QualityProvider';
import { StageProvider } from '@/components/providers/StageProvider';
import { DrawerProvider } from '@/components/providers/DrawerProvider';
import { PortalProvider } from '@/components/providers/PortalProvider';
import { Header } from '@/components/Header';
import { RouteIndicator } from '@/components/RouteIndicator';
import { Drawer } from '@/components/Drawer';
import { A11yFab } from '@/components/A11yFab';
import { MagneticCursor } from '@/components/stage/MagneticCursor';
import { PortalOverlay } from '@/components/stage/PortalOverlay';

// Self-hosted at build time by next/font (no runtime request to Google).
const heebo = Heebo({
  subsets: ['hebrew', 'latin'],
  weight: ['300', '400', '500', '700'],
  variable: '--ff-body',
  display: 'swap',
});

const frankRuhl = Frank_Ruhl_Libre({
  subsets: ['hebrew', 'latin'],
  weight: ['400', '500', '700'],
  variable: '--ff-display',
  display: 'swap',
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--ff-latin',
  display: 'swap',
});

const alexBrush = Alex_Brush({
  subsets: ['latin'],
  weight: '400',
  variable: '--ff-script',
  display: 'swap',
});

// Client components that use browser-only APIs (WebGL Canvas, GSAP ScrollTrigger)
// must be rendered client-side only.
const GlobalStage = dynamic(() => import('@/components/three/GlobalStage').then((mod) => mod.GlobalStage), {
  ssr: false,
});
const siteTitle = 'שירלי ימין | Shirley Yamin · קוסמטיקה רפואית בכפר יונה';
const siteDescription =
  'הקליניקה של שירלי ימין בכפר יונה: טיפולי פנים בהתאמה אישית, ציפורניים, פדיקור וטיפוח כף הרגל, איפור קבוע והסרת שיער בשעווה — באבחון מדויק וטיפול אחד-על-אחד.';

export const metadata: Metadata = {
  title: siteTitle,
  description: siteDescription,
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    siteName: 'שירלי ימין | Shirley Yamin',
    locale: 'he_IL',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: siteTitle,
    description: siteDescription,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const fontVars = `${heebo.variable} ${frankRuhl.variable} ${cormorant.variable} ${alexBrush.variable}`;

  return (
    <html lang="he" dir="rtl" className={fontVars} suppressHydrationWarning>
      <body dir="rtl" className="rtl">
        <Providers>
          <QualityProvider>
            <StageProvider>
              <DrawerProvider>
                <PortalProvider>
                  <Header />
                  <GlobalStage />
                  <PortalOverlay />
                  <RouteIndicator>{children}</RouteIndicator>
                  <Drawer />
                  <MagneticCursor />
                  <A11yFab />
                </PortalProvider>
              </DrawerProvider>
            </StageProvider>
          </QualityProvider>
        </Providers>
      </body>
    </html>
  );
}