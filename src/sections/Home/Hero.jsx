import { motion } from 'framer-motion';
import { ArrowRight, Mail } from 'lucide-react';
import Button from '@/components/ui/Button.jsx';
import SocialLinks from '@/components/common/SocialLinks.jsx';
import OrbitSystem from '@/components/orbital/OrbitSystem.jsx';
import MagneticButton from '@/components/interactions/MagneticButton.jsx';
import { siteConfig } from '@/data/site.js';
import DropletText from '@/components/effects/DropletText.jsx';
import { transitions, easings } from '@/animations/transitions.js';

/**
 * Hero entrance choreography — cinematic name reveal.
 *
 * The name uses DropletText for character-by-character reveal. The first
 * 3 letters receive a special treatment (blur-to-sharp + glow + upward lift)
 * while the remaining letters stagger in with a subtle fade-up.
 *
 * Name color: solid white with a soft cyan glow (drop-shadow) — reliably
 * visible. The previous bg-clip-text gradient broke when text became
 * per-character spans inside DropletText (gradient can't clip through
 * child spans → text-transparent won → invisible name).
 */

const heroStages = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const stage = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: transitions.base },
};

const scrollToId = (id) => (event) => {
  const target = document.getElementById(id);
  if (!target) return;
  event.preventDefault();
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  history.replaceState(null, '', `#${id}`);
};

export default function Hero() {
  const name = siteConfig.name.toUpperCase();

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative overflow-hidden pb-16 pt-28 sm:pt-32 md:pb-24 md:pt-36"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-5 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        {/* LEFT — text */}
        <motion.div variants={heroStages} initial="hidden" animate="visible">
          <motion.p
            variants={stage}
            className="font-mono text-xs uppercase tracking-[0.25em] text-zinc-400"
          >
            Hello, I&apos;m
          </motion.p>

          {/* HERO NAME — solid white + cyan glow (fixes invisible text bug) */}
          <h1 className="relative mt-3 font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            <span className="text-white drop-shadow-[0_0_24px_rgba(6,182,212,0.35)]">
              <DropletText
                text={name}
                trigger="mount"
                stagger={0.04}
                duration={0.7}
                showRipple
                className="relative"
              />
            </span>
          </h1>

          <motion.p
            variants={stage}
            className="mt-4 font-display text-lg font-medium text-zinc-50 sm:text-xl"
          >
            Aspiring AI &amp; Data Scientist · Software Engineer · Robotics Enthusiast
          </motion.p>

          <motion.p
            variants={stage}
            className="mt-5 max-w-xl text-base leading-relaxed text-zinc-400"
          >
            Computer Science student passionate about Artificial Intelligence,
            Machine Learning, Robotics, Data Science and building practical
            software solutions.
          </motion.p>

          <motion.p
            variants={stage}
            className="mt-3 max-w-xl text-sm italic text-zinc-400"
          >
            &ldquo;Exploring the intersection of intelligent systems, data,
            software engineering and physical computing.&rdquo;
          </motion.p>

          <motion.div
            variants={stage}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <MagneticButton>
              <Button
                as="a"
                href="#projects"
                onClick={scrollToId('projects')}
                className="group"
              >
                Explore My Work
                <ArrowRight
                  size={16}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </Button>
            </MagneticButton>
            <MagneticButton>
              <Button
                as="a"
                href="#contact"
                onClick={scrollToId('contact')}
                variant="secondary"
              >
                <Mail size={16} aria-hidden="true" />
                Contact Me
              </Button>
            </MagneticButton>
          </motion.div>

          <motion.div variants={stage} className="mt-8">
            <SocialLinks />
          </motion.div>
        </motion.div>

        {/* RIGHT — orbital system */}
        <motion.div
          className="relative flex items-center justify-center"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: easings.easeOut, delay: 0.9 }}
        >
          <OrbitSystem />
        </motion.div>
      </div>
    </section>
  );
}