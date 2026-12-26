import Container from '@/components/common/Container.jsx';
import Section from '@/components/layout/Section.jsx';
import SectionHeading from '@/components/ui/SectionHeading.jsx';
import EducationCard from '@/sections/Education/EducationCard.jsx';
import { education } from '@/data/education.js';

export default function Education() {
  return (
    <Section id="education" aria-label="Education">
      <Container>
        <SectionHeading eyebrow={education.heading} title={education.title} />

        <div className="mt-10">
          <EducationCard entry={education.entry} />
        </div>
      </Container>
    </Section>
  );
}