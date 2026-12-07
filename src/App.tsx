import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import About from './pages/About';
import Projects from './pages/Projects';
import Lab from './pages/Lab';
import Contact from './pages/Contact';
import CaseStudy from './pages/CaseStudy';
import meta from './site-meta.json';

// The build writes each page's title and description into its own HTML file;
// this keeps them in step when navigating inside the app.
const usePageMeta = (pathname: string) => {
  useEffect(() => {
    const path = pathname.length > 1 ? pathname.replace(/\/$/, '') : pathname;
    const route = meta.routes.find((r) => r.path === path) ?? meta.routes[0];
    document.title = route.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', route.description);
  }, [pathname]);
};

const AnimatedRoutes = () => {
  const location = useLocation();
  usePageMeta(location.pathname);

  // GitHub Pages paths are case-sensitive, so /About lands on 404.html and the app.
  // Swap it for the lowercase URL so the address, title and case study slug all match.
  const lowercase = location.pathname.toLowerCase();
  if (lowercase !== location.pathname) {
    return <Navigate to={{ pathname: lowercase, search: location.search, hash: location.hash }} replace />;
  }

  return (
    <AnimatePresence mode="wait" initial={false} onExitComplete={() => window.scrollTo(0, 0)}>
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/lab" element={<Lab />} />
          <Route path="/work/:slug" element={<CaseStudy />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
};

function App() {
  return (
    <Router>
      <MotionConfig reducedMotion="user">
        <div className="min-h-screen bg-ink text-fg">
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:bg-overlap focus:text-ink focus:px-4 focus:py-2 focus:text-sm focus:font-semibold"
          >
            Skip to content
          </a>
          <Navbar />
          <main id="main" tabIndex={-1} className="focus:outline-none">
            <AnimatedRoutes />
          </main>
        </div>
      </MotionConfig>
    </Router>
  );
}

export default App;
