import { Hero } from './sections/Hero';
import { Features } from './sections/Features';
import { Pricing } from './sections/Pricing';
import { FooterCTA } from './sections/FooterCTA';

export default function MinimalSaas() {
  return (
    <div className="min-h-screen">
      <Hero />
      <Features />
      <Pricing />
      <FooterCTA />
    </div>
  );
}
