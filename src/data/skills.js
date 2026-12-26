/**
 * Technical skills data for the Skills section.
 *
 * Schema:
 *   category: { id, title, description, icon, skills: Skill[] }
 *   skill:    { name, level?, tooltip? }
 *
 * `level` is optional and qualitative:
 *   'Learning' | 'Practicing' | 'Exploring' | 'Familiar with'
 * Never invent percentages or proficiency ratings.
 *
 * To add a skill: append to `skills` inside the right category.
 * To add a category: append a new object with a unique `id`.
 */
export const skillCategories = [
  {
    id: 'languages',
    title: 'Programming Languages',
    description:
      'Core languages I am building my development foundation on.',
    icon: 'Code2',
    skills: [
      { name: 'Python', level: 'Practicing', tooltip: 'Data science, ML and general programming.' },
      { name: 'JavaScript', level: 'Practicing', tooltip: 'Web interactivity and browser-based applications.' },
      { name: 'PHP', level: 'Practicing', tooltip: 'Server-side web development.' },
      { name: 'C#', level: 'Learning', tooltip: 'Object-oriented programming fundamentals.' },
      { name: 'SQL', level: 'Practicing', tooltip: 'Querying and managing relational databases.' },
    ],
  },
  {
    id: 'data-science',
    title: 'Data Science & Data Analysis',
    description:
      'Exploring data through analysis, preparation and visualization.',
    icon: 'LineChart',
    skills: [
      { name: 'NumPy', level: 'Learning', tooltip: 'Numerical computing in Python.' },
      { name: 'Pandas', level: 'Learning', tooltip: 'Data manipulation and analysis.' },
      { name: 'Matplotlib', level: 'Learning', tooltip: 'Data visualization and plotting.' },
      { name: 'Exploratory Data Analysis (EDA)', level: 'Exploring', tooltip: 'Understanding datasets before modelling.' },
      { name: 'Data Cleaning', level: 'Exploring', tooltip: 'Preparing and correcting data for analysis.' },
      { name: 'Data Visualization', level: 'Exploring', tooltip: 'Communicating insights visually.' },
      { name: 'Statistical Analysis', level: 'Exploring', tooltip: 'Statistical methods for understanding data.' },
    ],
  },
  {
    id: 'ai-ml',
    title: 'Artificial Intelligence & Machine Learning',
    description:
      'Areas of study and experimentation in intelligent systems.',
    icon: 'Brain',
    skills: [
      { name: 'Artificial Intelligence', level: 'Learning', tooltip: 'Building systems that reason and adapt.' },
      { name: 'Machine Learning', level: 'Learning', tooltip: 'Algorithms that learn from data.' },
      { name: 'Supervised Learning', level: 'Exploring', tooltip: 'Learning from labelled examples.' },
      { name: 'Unsupervised Learning', level: 'Exploring', tooltip: 'Discovering structure in unlabelled data.' },
      { name: 'Model Training', level: 'Exploring', tooltip: 'Fitting models to data.' },
      { name: 'Model Evaluation', level: 'Exploring', tooltip: 'Assessing model performance.' },
      { name: 'Scikit-learn', level: 'Exploring', tooltip: 'Python library for classical ML.' },
    ],
  },
  {
    id: 'web-dev',
    title: 'Web Development',
    description:
      'Building responsive, modern web interfaces and applications.',
    icon: 'Globe',
    skills: [
      { name: 'HTML5', level: 'Practicing', tooltip: 'Semantic structure for web pages.' },
      { name: 'CSS3', level: 'Practicing', tooltip: 'Styling and layout for the web.' },
      { name: 'JavaScript', level: 'Practicing', tooltip: 'Interactive front-end behaviour.' },
      { name: 'React', level: 'Practicing', tooltip: 'Component-based UI development.' },
      { name: 'Tailwind CSS', level: 'Practicing', tooltip: 'Utility-first CSS framework.' },
      { name: 'Laravel', level: 'Exploring', tooltip: 'PHP web application framework.' },
      { name: 'Responsive Web Design', level: 'Exploring', tooltip: 'Layouts that adapt across devices.' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    description:
      'Designing, querying and managing structured data.',
    icon: 'Database',
    skills: [
      { name: 'MySQL', level: 'Practicing', tooltip: 'Relational database management.' },
      { name: 'PostgreSQL', level: 'Exploring', tooltip: 'Advanced open-source relational database.' },
      { name: 'Database Design', level: 'Exploring', tooltip: 'Structuring tables, keys and relationships.' },
      { name: 'SQL Queries', level: 'Exploring', tooltip: 'Writing queries to retrieve and update data.' },
      { name: 'Database Management', level: 'Exploring', tooltip: 'Maintaining database integrity and performance.' },
    ],
  },
  {
    id: 'tools',
    title: 'Development Tools',
    description:
      'Tools I use to build, test and ship projects.',
    icon: 'Wrench',
    skills: [
      { name: 'Git', level: 'Practicing', tooltip: 'Version control.' },
      { name: 'GitHub', level: 'Practicing', tooltip: 'Repositories, issues and collaboration.' },
      { name: 'VS Code', level: 'Practicing', tooltip: 'Primary code editor.' },
      { name: 'XAMPP', level: 'Practicing', tooltip: 'Local PHP/MySQL development environment.' },
      { name: 'Docker', level: 'Exploring', tooltip: 'Containerised development environments.' },
      { name: 'Vercel', level: 'Exploring', tooltip: 'Deployment platform for web projects.' },
    ],
  },
];