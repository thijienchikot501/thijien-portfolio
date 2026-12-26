import Hero from '@/sections/Home/Hero.jsx';
import FeaturedProjects from '@/sections/Home/FeaturedProjects.jsx';
import TechnicalArsenal from '@/components/common/TechnicalArsenal.jsx';
import Philosophy from '@/sections/Philosophy/Philosophy.jsx';
import AboutPreview from '@/sections/Home/AboutPreview.jsx';
import ContactCTA from '@/sections/Home/ContactCTA.jsx';

/**
 * The homepage — a focused professional overview.
 *
 * Sections:
 *   Hero                → Identity + intro + CTAs
 *   Featured Projects   → 3 selected projects (card click → /projects/:id)
 *   Technical Arsenal   → Branded skill categories
 *   Engineering Philosophy → How I approach building
 *   About Preview       → 2-paragraph teaser → /about
 *   Contact CTA         → Link to /contact
 */
export default function HomePage() {
  return (
    <main id="top">
      <Hero />
      <FeaturedProjects />
      <TechnicalArsenal />
      <Philosophy />
      <AboutPreview />
      <ContactCTA />
    </main>
  );
}