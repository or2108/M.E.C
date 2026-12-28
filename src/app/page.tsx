import { Hero } from '@/components/sections/Hero';
import { Marquee } from '@/components/Marquee';
import { Manifesto } from '@/components/Manifesto';
import { Treatments } from '@/components/Treatments';
import { Protocol } from '@/components/Protocol';
import { Products } from '@/components/Products';
import { PortalShowcase } from '@/components/stage/PortalShowcase';
import { Reviews } from '@/components/Reviews';
import { Visit } from '@/components/Visit';
import { CTA } from '@/components/CTA';
import { Footer } from '@/components/Footer';
import { PortalTrack } from '@/components/sections/PortalTrack';
import { BizGallery } from '@/components/BizGallery';

export default function Home() {
  return (
    <>
      <main id="main" className="stage-main relative z-20 w-full overflow-x-clip">
        {/* Section 1 · Hero — bottle LEFT, text RIGHT */}
        <Hero />
        <PortalTrack />
        <Marquee />
        {/* Section 2 · Brand Philosophy — bottle RIGHT, text LEFT */}
        <Manifesto className="text-left" />
        {/* Pinned horizontal-scroll business gallery — aqua-teal background */}
        <BizGallery />
        {/* Section 3 · 3-Step Process — bottle LEFT, text RIGHT */}
        <Protocol />
        <Products />
        <PortalShowcase />
        <Reviews />
        <Visit />
        <CTA />
        <Footer />
      </main>
    </>
  );
}
