import { Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import Navbar from '@/components/layout/Navbar.jsx';
import Footer from '@/components/layout/Footer.jsx';
import ScrollToTop from '@/components/layout/ScrollToTop.jsx';
import GlobalBackground from '@/components/background/GlobalBackground.jsx';
import CustomCursor from '@/components/effects/CustomCursor.jsx';
import ScrollProgress from '@/components/effects/ScrollProgress.jsx';
import BackToTop from '@/components/effects/BackToTop.jsx';
import LoadingScreen from '@/components/effects/LoadingScreen.jsx';
import HomePage from '@/pages/HomePage.jsx';
import AboutPage from '@/pages/AboutPage.jsx';
import ProjectsPage from '@/pages/ProjectsPage.jsx';
import ProjectPage from '@/pages/ProjectPage.jsx';
import ContactPage from '@/pages/ContactPage.jsx';
import { motionConfig } from '@/animations/motionConfig.js';

/**
 * Root application shell.
 *
 * Routes:
 *   /                → HomePage (overview)
 *   /about           → AboutPage (About + Education + Philosophy)
 *   /projects        → ProjectsPage (full grid)
 *   /projects/:id    → ProjectPage (single project details)
 *   /contact         → ContactPage
 */
export default function App() {
  return (
    <MotionConfig {...motionConfig}>
      <a
        href="#top"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[300] focus:rounded-button focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-black"
      >
        Skip to main content
      </a>
      <LoadingScreen />
      <GlobalBackground />
      <ScrollProgress />
      <CustomCursor />
      <BackToTop />
      <ScrollToTop />

      <div className="min-h-screen bg-transparent text-text-primary">
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/projects/:id" element={<ProjectPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
        <Footer />
      </div>
    </MotionConfig>
  );
}