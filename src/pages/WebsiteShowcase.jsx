import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import LiveWebsiteDemosSection from '../components/LiveWebsiteDemosSection';
import ConversationCTA from '../components/ConversationCTA';

const WebsiteShowcase = () => {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35 }}
      className="pt-28"
    >
      <SEO
        title="Live 3D & Bespoke Websites"
        description="Interactive WebGL 3D e-commerce websites designed and engineered by Handmath."
        url="/website-demos"
      />
      <LiveWebsiteDemosSection />
      <ConversationCTA />
    </motion.main>
  );
};

export default WebsiteShowcase;
