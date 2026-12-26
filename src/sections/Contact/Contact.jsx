import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import Container from '@/components/common/Container.jsx';
import Section from '@/components/layout/Section.jsx';
import SectionHeading from '@/components/ui/SectionHeading.jsx';
import ContactCard from '@/sections/Contact/ContactCard.jsx';
import ContactForm from '@/sections/Contact/ContactForm.jsx';
import CVButton from '@/components/CVButton.jsx';
import SectionGlow from '@/components/background/SectionGlow.jsx';
import { availability, contactCards, contactContent } from '@/data/contact.js';
import { durations, easings } from '@/lib/motion.js';
import '@/sections/Contact/Contact.css';

const cardsContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const scrollToForm = () => {
  document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

export default function Contact() {
  return (
    <Section id="contact" aria-label="Contact" className="relative">
      <SectionGlow variant="corners" />

      <Container>
        <SectionHeading
          eyebrow={contactContent.eyebrow}
          title={contactContent.title}
          subtitle={contactContent.description}
        />

        {availability.label && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: durations.base, ease: easings.easeOut }}
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-accent-cyan/30 bg-accent-cyan/10 px-4 py-1.5 text-xs font-medium text-accent-cyan backdrop-blur-md"
          >
            <span
              aria-hidden="true"
              className="contact-availability-dot h-2 w-2 rounded-full bg-accent-cyan shadow-[0_0_8px_rgba(6,182,212,0.9)]"
            />
            {availability.label}
          </motion.div>
        )}

        <div className="mt-12 grid gap-8 lg:grid-cols-5">
          <motion.div
            variants={cardsContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="space-y-4 lg:col-span-2"
          >
            {contactCards.map((cardData) => (
              <ContactCard key={cardData.id} cardData={cardData} />
            ))}

            <div className="pt-2">
              <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-text-secondary/70">
                Resume
              </p>
              <CVButton />
            </div>
          </motion.div>

          <div className="lg:col-span-3">
            <div id="contact-form">
              <ContactForm />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: durations.base, ease: easings.easeOut }}
              className="mt-10 text-center"
            >
              <p className="font-display text-lg font-semibold text-text-primary sm:text-xl">
                {contactContent.ctaStatement}
              </p>
              <button
                type="button"
                onClick={scrollToForm}
                className="mt-4 inline-flex items-center gap-2 rounded-button border border-border-subtle bg-bg-surface/50 px-4 py-2 text-sm font-medium text-text-secondary transition-colors hover:border-accent-cyan/50 hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-bg-base"
              >
                Send a message
                <ArrowDown size={14} aria-hidden="true" />
              </button>
            </motion.div>
          </div>
        </div>
      </Container>
    </Section>
  );
}