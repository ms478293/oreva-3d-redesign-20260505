import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import HomePage from './pages/HomePage';
import ForBusinessesPage from './pages/ForBusinessesPage';
import ForCreatorsPage from './pages/ForCreatorsPage';
import ServicesPage from './pages/ServicesPage';
import ServiceDetailPage from './pages/ServiceDetailPage';
import PricingPage from './pages/PricingPage';
import BlogPage from './pages/BlogPage';
import BlogPostPage from './pages/BlogPostPage';
import AboutPage from './pages/AboutPage';
import CareersPage from './pages/CareersPage';
import JobDetailPage from './pages/JobDetailPage';
import ContactPage from './pages/ContactPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import TermsPage from './pages/legal/TermsPage';
import PrivacyPage from './pages/legal/PrivacyPage';
import CookiesPage from './pages/legal/CookiesPage';
import DpaPage from './pages/legal/DpaPage';
import ClientDashboard from './pages/client/ClientDashboard';
import ClientBriefs from './pages/client/ClientBriefs';
import ClientProjects from './pages/client/ClientProjects';
import ClientBilling from './pages/client/ClientBilling';
import CreatorDashboard from './pages/creator/CreatorDashboard';
import CreatorOpportunities from './pages/creator/CreatorOpportunities';
import CreatorContracts from './pages/creator/CreatorContracts';
import CreatorPayouts from './pages/creator/CreatorPayouts';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminBusinesses from './pages/admin/AdminBusinesses';

const pageVariants = {
  initial: { opacity: 0, y: 20, filter: 'blur(10px)' },
  animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
  exit: { opacity: 0, y: -20, filter: 'blur(10px)' },
};

function PageWrapper({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial="initial"
      animate="animate"
      exit="exit"
      variants={pageVariants}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageWrapper><HomePage /></PageWrapper>} />
        <Route path="/for-businesses" element={<PageWrapper><ForBusinessesPage /></PageWrapper>} />
        <Route path="/for-creators" element={<PageWrapper><ForCreatorsPage /></PageWrapper>} />
        <Route path="/services" element={<PageWrapper><ServicesPage /></PageWrapper>} />
        <Route path="/services/:slug" element={<PageWrapper><ServiceDetailPage /></PageWrapper>} />
        <Route path="/pricing" element={<PageWrapper><PricingPage /></PageWrapper>} />
        <Route path="/blog" element={<PageWrapper><BlogPage /></PageWrapper>} />
        <Route path="/blog/:slug" element={<PageWrapper><BlogPostPage /></PageWrapper>} />
        <Route path="/about" element={<PageWrapper><AboutPage /></PageWrapper>} />
        <Route path="/careers" element={<PageWrapper><CareersPage /></PageWrapper>} />
        <Route path="/careers/:slug" element={<PageWrapper><JobDetailPage /></PageWrapper>} />
        <Route path="/contact" element={<PageWrapper><ContactPage /></PageWrapper>} />
        <Route path="/login" element={<PageWrapper><LoginPage /></PageWrapper>} />
        <Route path="/signup" element={<PageWrapper><SignupPage /></PageWrapper>} />
        <Route path="/legal/terms" element={<PageWrapper><TermsPage /></PageWrapper>} />
        <Route path="/legal/privacy" element={<PageWrapper><PrivacyPage /></PageWrapper>} />
        <Route path="/legal/cookies" element={<PageWrapper><CookiesPage /></PageWrapper>} />
        <Route path="/legal/dpa" element={<PageWrapper><DpaPage /></PageWrapper>} />
        <Route path="/client/dashboard" element={<PageWrapper><ClientDashboard /></PageWrapper>} />
        <Route path="/client/briefs" element={<PageWrapper><ClientBriefs /></PageWrapper>} />
        <Route path="/client/projects" element={<PageWrapper><ClientProjects /></PageWrapper>} />
        <Route path="/client/billing" element={<PageWrapper><ClientBilling /></PageWrapper>} />
        <Route path="/creator/dashboard" element={<PageWrapper><CreatorDashboard /></PageWrapper>} />
        <Route path="/creator/opportunities" element={<PageWrapper><CreatorOpportunities /></PageWrapper>} />
        <Route path="/creator/contracts" element={<PageWrapper><CreatorContracts /></PageWrapper>} />
        <Route path="/creator/payouts" element={<PageWrapper><CreatorPayouts /></PageWrapper>} />
        <Route path="/admin/dashboard" element={<PageWrapper><AdminDashboard /></PageWrapper>} />
        <Route path="/admin/businesses" element={<PageWrapper><AdminBusinesses /></PageWrapper>} />
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  return <AnimatedRoutes />;
}

export default App;
