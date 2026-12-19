/**
 * Project records.
 * `links` stay null until real URLs are supplied — never fabricate links.
 */
export const projects = [
  {
    id: 'eduaccess-hub',
    title: 'EduAccess Hub / ZEST SDD',
    summary: 'Educational resource platform.',
    category: 'web',
    status: 'completed',
    tech: ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
    links: { repo: null, live: null },
    image: null,
    featured: true,
  },
  {
    id: 'speedwing',
    title: 'Speedwing',
    summary: 'Web application built with Laravel and React.',
    category: 'web',
    status: 'in-progress',
    tech: ['Laravel', 'React'],
    links: { repo: null, live: null },
    image: null,
    featured: true,
  },
  {
    id: 'data-science-ml',
    title: 'Data Science & Machine Learning',
    summary: 'Exploratory data analysis and machine learning experiments in Python.',
    category: 'data',
    status: 'in-progress',
    tech: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Machine Learning'],
    links: { repo: null, live: null },
    image: null,
    featured: true,
  },
];