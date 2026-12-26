import { useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { Cpu, LayoutGrid, Orbit } from 'lucide-react';
import Container from '@/components/common/Container.jsx';
import Section from '@/components/layout/Section.jsx';
import SectionHeading from '@/components/ui/SectionHeading.jsx';
import SectionGlow from '@/components/background/SectionGlow.jsx';
import TechIcon from '@/components/icons/TechIcon.jsx';
import { arsenalCategories } from '@/data/arsenal.js';
import { useReducedMotion } from '@/hooks/useReducedMotion.js';
import { useMediaQuery } from '@/hooks/useMediaQuery.js';
import { easings } from '@/lib/motion.js';
import { cn } from '@/utils/cn.js';
import '@/components/common/TechnicalArsenal.css';

const RING_CONFIG = [
  { radiusScale: 0.28, duration: 60, delay: 0.0, direction: 1 },
  { radiusScale: 0.42, duration: 80, delay: 0.3, direction: -1 },
  { radiusScale: 0.55, duration: 70, delay: 0.6, direction: 1 },
  { radiusScale: 0.68, duration: 90, delay: 0.9, direction: -1 },
  { radiusScale: 0.80, duration: 65, delay: 1.2, direction: 1 },
  { radiusScale: 0.92, duration: 110, delay: 1.5, direction: -1 },
];

export default function TechnicalArsenal() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.1 });
  const reduced = useReducedMotion();
  const isMobile = useMediaQuery('(max-width: 767px)');
  const isTablet = useMediaQuery('(min-width: 768px) and (max-width: 1023px)');

  const [viewMode, setViewMode] = useState('orbit'); // 'orbit' | 'grid'
  const [activeCategoryId, setActiveCategoryId] = useState(null);

  const stageSize = isMobile ? 320 : isTablet ? 560 : 760;
  const iconSize = isMobile ? 28 : isTablet ? 34 : 38;

  const activeCategory = arsenalCategories.find((c) => c.id === activeCategoryId);

  return (
    <Section id="arsenal" aria-label="Technical arsenal" className="relative">
      <SectionGlow variant="corners" />

      <Container>
        <SectionHeading
          eyebrow="TECHNICAL ARSENAL"
          title="The Engineering Toolkit"
          subtitle="A planetary view of the languages, frameworks, tools, AI systems and robotics disciplines I build with — each category in its own orbit."
        />

        {/* Controls: Interactive legend + Orbit/Grid view toggle */}
        <div className="mt-6 flex flex-col items-center gap-4">
          <div className="flex flex-wrap justify-center gap-2">
            <button
              type="button"
              onClick={() => setActiveCategoryId(null)}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-medium transition-colors',
                activeCategoryId === null
                  ? 'border-accent-cyan/60 bg-accent-cyan/10 text-text-primary'
                  : 'border-border-subtle bg-bg-surface/50 text-text-secondary hover:border-border-subtle/80 hover:text-text-primary'
              )}
            >
              All Rings
            </button>

            {arsenalCategories.map((cat) => {
              const isSelected = activeCategoryId === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() =>
                    setActiveCategoryId(isSelected ? null : cat.id)
                  }
                  className={cn(
                    'inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-medium transition-colors',
                    isSelected
                      ? 'border-accent-cyan bg-accent-cyan/15 text-text-primary'
                      : 'border-border-subtle bg-bg-surface/50 text-text-secondary hover:text-text-primary'
                  )}
                >
                  <span aria-hidden="true" className="font-mono text-accent-cyan">
                    {String(cat.page).padStart(2, '0')}
                  </span>
                  {cat.title}
                </button>
              );
            })}
          </div>

          <div className="inline-flex rounded-xl border border-border-subtle bg-bg-surface/70 p-1">
            {[
              { id: 'orbit', label: 'Orbit', Icon: Orbit },
              { id: 'grid', label: 'Grid', Icon: LayoutGrid },
            ].map(({ id, label, Icon }) => {
              const isActive = viewMode === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setViewMode(id)}
                  className={cn(
                    'relative inline-flex items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-medium transition-colors',
                    isActive ? 'text-bg-base' : 'text-text-secondary hover:text-text-primary'
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="arsenalViewToggle"
                      transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                      className="absolute inset-0 rounded-lg bg-accent-cyan"
                    />
                  )}
                  <Icon size={13} className="relative z-10" aria-hidden="true" />
                  <span className="relative z-10">{label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main stage — morphs cleanly between Orbit and Grid */}
        <div ref={sectionRef} className="mt-10">
          <AnimatePresence mode="wait">
            {viewMode === 'orbit' ? (
              <motion.div
                key="orbit-view"
                className="orbital-stage relative mx-auto flex aspect-square w-full items-center justify-center"
                style={{ maxWidth: stageSize }}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease: easings.easeOut }}
              >
                {/* Decorative concentric ring outlines */}
                <svg
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                  viewBox="0 0 100 100"
                  preserveAspectRatio="xMidYMid meet"
                >
                  {RING_CONFIG.map((cfg, i) => {
                    const cat = arsenalCategories[i];
                    const isHighlighted = !activeCategoryId || activeCategoryId === cat?.id;
                    return (
                      <circle
                        key={i}
                        cx="50"
                        cy="50"
                        r={cfg.radiusScale * 50}
                        fill="none"
                        stroke={
                          activeCategoryId && isHighlighted
                            ? 'rgba(6,182,212,0.45)'
                            : 'rgba(6,182,212,0.1)'
                        }
                        strokeWidth={activeCategoryId && isHighlighted ? '0.28' : '0.15'}
                        strokeDasharray="1 1.5"
                        className="transition-all duration-300"
                      />
                    );
                  })}
                </svg>

                {/* Central hub */}
                <motion.div
                  className="relative z-20 flex items-center justify-center rounded-full border border-border-subtle bg-bg-surface/85 backdrop-blur-xl"
                  style={{
                    width: isMobile ? 72 : 104,
                    height: isMobile ? 72 : 104,
                    boxShadow:
                      'inset 0 1px 0 rgba(248,250,252,0.08), 0 0 40px rgba(6,182,212,0.35), 0 0 24px rgba(139,92,246,0.25)',
                  }}
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={inView ? { scale: 1, opacity: 1 } : { scale: 0.6, opacity: 0 }}
                  transition={{ duration: 0.6, ease: easings.easeOut }}
                >
                  <div className="px-2 text-center">
                    <Cpu
                      size={isMobile ? 18 : 22}
                      className="mx-auto text-accent-cyan"
                      aria-hidden="true"
                    />
                    <span className="mt-1 block font-mono text-[9px] uppercase tracking-widest text-text-secondary">
                      {activeCategory ? String(activeCategory.page).padStart(2, '0') : 'TC'}
                    </span>
                  </div>
                </motion.div>

                {/* Orbital rings */}
                {arsenalCategories.map((category, ringIndex) => {
                  const cfg = RING_CONFIG[ringIndex] ?? RING_CONFIG[RING_CONFIG.length - 1];
                  const radius = (stageSize / 2) * cfg.radiusScale;
                  const dimmed = Boolean(activeCategoryId && activeCategoryId !== category.id);

                  return (
                    <OrbitalRing
                      key={category.id}
                      category={category}
                      radius={radius}
                      duration={cfg.duration}
                      delay={cfg.delay}
                      direction={cfg.direction}
                      iconSize={iconSize}
                      inView={inView}
                      reduced={reduced}
                      dimmed={dimmed}
                    />
                  );
                })}
              </motion.div>
            ) : (
              <motion.div
                key="grid-view"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3, ease: easings.easeOut }}
                className="mx-auto grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
              >
                {arsenalCategories
                  .filter((cat) => !activeCategoryId || cat.id === activeCategoryId)
                  .map((cat) => (
                    <div
                      key={cat.id}
                      className="rounded-2xl border border-border-subtle bg-bg-surface/60 p-4 backdrop-blur-md"
                    >
                      <div className="mb-3 flex items-center gap-2">
                        <span className="font-mono text-xs text-accent-cyan">
                          {String(cat.page).padStart(2, '0')}
                        </span>
                        <h3 className="text-sm font-medium text-text-primary">{cat.title}</h3>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {cat.items.map((item) => (
                          <span
                            key={item.name}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-border-subtle bg-bg-surface px-2.5 py-1.5 text-xs text-text-secondary"
                          >
                            <TechIcon tech={item.tech} size={14} className="text-accent-cyan" />
                            {item.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Accessible screen-reader list */}
        <ul className="sr-only">
          {arsenalCategories.map((cat) => (
            <li key={cat.id}>
              <h3>{cat.title}</h3>
              <ul>
                {cat.items.map((item) => (
                  <li key={item.name}>{item.name}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}

function OrbitalRing({
  category,
  radius,
  duration,
  delay,
  direction,
  iconSize,
  inView,
  reduced,
  dimmed,
}) {
  const angleStep = 360 / category.items.length;

  const icons = useMemo(
    () =>
      category.items.map((item, i) => ({
        ...item,
        angle: i * angleStep,
      })),
    [category.items, angleStep]
  );

  const ringStyle = {
    '--orbit-duration': `${duration}s`,
    '--orbit-delay': `${delay}s`,
    '--orbit-direction': direction === 1 ? 'normal' : 'reverse',
  };

  if (reduced) {
    return (
      <div
        className={cn(
          'orbital-ring-static absolute inset-0 flex items-center justify-center transition-opacity duration-300',
          dimmed ? 'opacity-20' : 'opacity-100'
        )}
      >
        {icons.map((item) => (
          <StaticIcon key={item.name} item={item} radius={radius} iconSize={iconSize} />
        ))}
      </div>
    );
  }

  return (
    <motion.div
      className={cn(
        'orbital-ring pointer-events-none absolute inset-0 flex items-center justify-center transition-opacity duration-300',
        dimmed ? 'opacity-20' : 'opacity-100'
      )}
      style={ringStyle}
      initial={{ opacity: 0, scale: 0.92 }}
      animate={inView ? { opacity: dimmed ? 0.2 : 1, scale: 1 } : { opacity: 0, scale: 0.92 }}
      transition={{ duration: 0.6, ease: easings.easeOut, delay }}
    >
      <div className="orbital-spin absolute inset-0 flex items-center justify-center">
        {icons.map((item) => (
          <OrbitalIcon key={item.name} item={item} radius={radius} iconSize={iconSize} />
        ))}
      </div>
    </motion.div>
  );
}

function OrbitalIcon({ item, radius, iconSize }) {
  return (
    <div
      className="orbital-slot pointer-events-auto absolute left-1/2 top-1/2"
      style={{
        transform: `translate(-50%, -50%) rotate(${item.angle}deg) translateY(-${radius}px) rotate(${-item.angle}deg)`,
      }}
    >
      {/* Continuous counter-spin keeps the icon and tooltip upright */}
      <div className="orbital-counter-spin">
        <button
          type="button"
          aria-label={item.name}
          className="orbital-icon-chip group relative flex flex-col items-center"
          style={{ width: iconSize }}
        >
          <span
            className="flex items-center justify-center rounded-full border border-border-subtle bg-bg-surface/90 text-accent-cyan backdrop-blur-md transition-all duration-200 group-hover:scale-115 group-hover:border-accent-cyan/70 group-hover:shadow-[0_0_18px_rgba(6,182,212,0.55)]"
            style={{ width: iconSize, height: iconSize }}
          >
            <TechIcon tech={item.tech} size={iconSize * 0.52} />
          </span>

          {/* Tooltip revealed on hover/focus */}
          <span className="pointer-events-none absolute top-full mt-1.5 whitespace-nowrap rounded-md border border-border-subtle bg-bg-surface/95 px-2 py-0.5 text-[10px] font-medium text-text-primary opacity-0 shadow-lg transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100">
            {item.name}
          </span>
        </button>
      </div>
    </div>
  );
}

function StaticIcon({ item, radius, iconSize }) {
  return (
    <div
      className="absolute left-1/2 top-1/2"
      style={{
        transform: `translate(-50%, -50%) rotate(${item.angle}deg) translateY(-${radius}px) rotate(${-item.angle}deg)`,
      }}
    >
      <span
        title={item.name}
        className="flex items-center justify-center rounded-full border border-border-subtle bg-bg-surface/80 text-accent-cyan backdrop-blur-md"
        style={{ width: iconSize, height: iconSize }}
      >
        <TechIcon tech={item.tech} size={iconSize * 0.52} />
      </span>
    </div>
  );
}