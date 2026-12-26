import About from '@/sections/About/About.jsx';
import Education from '@/sections/Education/Education.jsx';

/**
 * Dedicated About page.
 * Pulls in the existing About section (which contains highlights + interests)
 * plus the Education section.
 */
export default function AboutPage() {
  return (
    <main id="top" className="pt-16">
      <About />
      <Education />
    </main>
  );
}