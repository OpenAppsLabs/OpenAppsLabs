import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import AppDetailPage from './pages/AppDetailPage';
import PrivacyPage from './pages/PrivacyPage';
import { APPS } from './data/apps';

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
      >
        <Routes location={location}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about/*" element={<AboutPage />} />
          {APPS.map((app) => (
            <Route key={app.id} path={app.route} element={<AppDetailPage app={app} />} />
          ))}
          {APPS.filter((a) => a.privacyRoute).map((app) => (
            <Route
              key={`${app.id}-privacy`}
              path={app.privacyRoute}
              element={<PrivacyPage app={app} />}
            />
          ))}
          {/* Fallback for case variations or unknown paths */}
          <Route path="*" element={<HomePage />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <Layout>
          <AnimatedRoutes />
        </Layout>
      </BrowserRouter>
    </MotionConfig>
  );
}
