/**
 * Skill groups — structure only in Phase 2.
 * `level` is qualitative ("working" | "learning"), never a fabricated percentage.
 */
export const skillGroups = [
  {
    id: 'languages',
    label: 'Languages',
    skills: [
      { name: 'Python', level: 'working' },
      { name: 'JavaScript', level: 'working' },
      { name: 'PHP', level: 'working' },
      { name: 'SQL', level: 'working' },
    ],
  },
  {
    id: 'frameworks',
    label: 'Frameworks & Libraries',
    skills: [
      { name: 'React', level: 'learning' },
      { name: 'Laravel', level: 'learning' },
    ],
  },
  {
    id: 'data-ai',
    label: 'Data & AI',
    skills: [
      { name: 'Pandas', level: 'learning' },
      { name: 'NumPy', level: 'learning' },
      { name: 'Matplotlib', level: 'learning' },
      { name: 'Machine Learning', level: 'learning' },
    ],
  },
];