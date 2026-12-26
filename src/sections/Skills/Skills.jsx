import { motion } from 'framer-motion';
import Container from '@/components/common/Container.jsx';
import Section from '@/components/layout/Section.jsx';
import SectionHeading from '@/components/ui/SectionHeading.jsx';
import SectionGlow from '@/components/background/SectionGlow.jsx';
import SkillCategory from '@/sections/Skills/SkillCategory.jsx';
import { skillCategories } from '@/data/skills.js';

const grid = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

export default function Skills() {
  return (
    <Section id="skills" aria-label="Technical skills" className="relative">
      <SectionGlow variant="corners" />

      <Container>
        <SectionHeading
          eyebrow="WHAT I WORK WITH"
          title="Technical Skills & Expertise"
          subtitle="My technical interests span programming, data science, artificial intelligence and software development. I continuously explore technologies and develop practical solutions while expanding my knowledge."
        />

        <motion.div
          variants={grid}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          {skillCategories.map((category) => (
            <SkillCategory key={category.id} category={category} />
          ))}
        </motion.div>
      </Container>
    </Section>
  );
}