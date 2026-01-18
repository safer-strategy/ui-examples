import { Hero } from './sections/Hero';
import { Projects } from './sections/Projects';
import { Contact } from './sections/Contact';

export default function DeveloperPortfolio() {
  return (
    <div className="min-h-screen">
      <Hero />
      <Projects />
      <Contact />
    </div>
  );
}
