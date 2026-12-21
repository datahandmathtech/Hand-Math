import { Suspense, lazy, useEffect } from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useLocation,
} from 'react-router-dom';
import { MotionConfig, AnimatePresence, motion } from 'framer-motion';
import Navbar from './sections/Navbar';
import Footer from './sections/Footer';
import ScrollToTop from './components/ScrollToTop';
import ScrollReset from './components/ScrollReset';
import LoadingScreen from './components/LoadingScreen';
import WhatsappButton from './components/WhatsappButton';

// Lazy load pages
const Home = lazy(() => import('./pages/Home'));
const ServiceOfferingPage = lazy(() => import('./pages/ServiceOfferingPage'));
const Reports = lazy(() => import('./pages/Reports'));
const Industries = lazy(() => import('./pages/Industries'));
const BuildSoftware = lazy(() => import('./pages/BuildSoftware'));
const Work = lazy(() => import('./pages/Work'));
const Startups = lazy(() => import('./pages/Startups'));
const Founder = lazy(() => import('./pages/Founder'));
const Story = lazy(() => import('./pages/Story'));
const Contact = lazy(() => import('./pages/Contact'));
const WebsiteShowcase = lazy(() => import('./pages/WebsiteShowcase'));
const NotFound = lazy(() => import('./pages/NotFound'));

function ExternalRedirect({ to }) {
  useEffect(() => {
    window.location.replace(to);
  }, [to]);
  return <LoadingScreen />;
}

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/index.html" element={<Navigate to="/" replace />} />

          {/* Services */}
          <Route
            path="/software"
            element={<ServiceOfferingPage serviceKey="software" />}
          />
          <Route
            path="/software.html"
            element={<Navigate to="/software" replace />}
          />

          <Route
            path="/automation"
            element={<ServiceOfferingPage serviceKey="automation" />}
          />
          <Route
            path="/automation.html"
            element={<Navigate to="/automation" replace />}
          />

          <Route
            path="/websites"
            element={<ServiceOfferingPage serviceKey="websites" />}
          />
          <Route
            path="/websites.html"
            element={<Navigate to="/websites" replace />}
          />

          <Route
            path="/growth"
            element={<ServiceOfferingPage serviceKey="growth" />}
          />
          <Route
            path="/growth.html"
            element={<Navigate to="/growth" replace />}
          />

          {/* Interactive Tools & Core Content Pages */}
          <Route path="/reports" element={<Reports />} />
          <Route
            path="/reports.html"
            element={<Navigate to="/reports" replace />}
          />

          <Route path="/industries" element={<Industries />} />
          <Route
            path="/industries.html"
            element={<Navigate to="/industries" replace />}
          />

          <Route path="/build" element={<BuildSoftware />} />
          <Route
            path="/build.html"
            element={<Navigate to="/build" replace />}
          />

          <Route path="/work" element={<Work />} />
          <Route
            path="/work.html"
            element={<Navigate to="/work" replace />}
          />

          <Route path="/startups" element={<Startups />} />
          <Route
            path="/startups.html"
            element={<Navigate to="/startups" replace />}
          />

          <Route path="/founder" element={<Founder />} />
          <Route
            path="/founder.html"
            element={<Navigate to="/founder" replace />}
          />

          <Route path="/story" element={<Story />} />
          <Route
            path="/story.html"
            element={<Navigate to="/story" replace />}
          />

          <Route path="/contact" element={<Contact />} />
          <Route
            path="/contact.html"
            element={<Navigate to="/contact" replace />}
          />

          {/* Direct LogKaro Redirect & Preserved Demo Showcase */}
          <Route
            path="/logkaro"
            element={<ExternalRedirect to="https://logkaro.com" />}
          />
          <Route path="/website-demos" element={<WebsiteShowcase />} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Router>
        <ScrollReset />
        <div className="min-h-screen bg-offwhite text-navy font-body selection:bg-electric selection:text-white overflow-x-hidden flex flex-col">
          <Navbar />
          <div className="flex-1">
            <Suspense fallback={<LoadingScreen />}>
              <AnimatedRoutes />
            </Suspense>
          </div>
          <Footer />
          <ScrollToTop />
          <WhatsappButton />
        </div>
      </Router>
    </MotionConfig>
  );
}

export default App;
