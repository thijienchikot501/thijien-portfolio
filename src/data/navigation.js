/**
 * Navigation items for the navbar.
 *
 * The portfolio is now multi-page with a focused homepage.
 * Each item is either a route (`/`) or a route + hash (`/#section`).
 *
 * Routes:
 *   /         → HomePage
 *   /projects → ProjectsPage (full grid)
 *   /about    → AboutPage
 *   /contact  → ContactPage
 */
export const navItems = [
  { id: 'home', label: 'Home', to: '/' },
  { id: 'projects', label: 'Projects', to: '/projects' },
  { id: 'about', label: 'About', to: '/about' },
  { id: 'contact', label: 'Contact', to: '/contact' },
];