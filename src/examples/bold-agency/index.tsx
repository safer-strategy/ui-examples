import { Hero } from './sections/Hero';
import { Features } from './sections/Features';
import { Testimonials } from './sections/Testimonials';
import { CTA } from './sections/CTA';

export default function BoldAgency() {
  return (
    <div className="min-h-screen">
      <Hero />
      <Features />
      <Testimonials />
      <CTA />
    </div>
  );
}
