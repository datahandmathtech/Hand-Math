import { motion } from 'framer-motion';
import { Link as RouterLink } from 'react-router-dom';
import { Sparkles, Home, Briefcase, Phone, Hammer } from 'lucide-react';
import SEO from '../components/SEO';

const NotFound = () => {
  const quickLinks = [
    {
      title: 'Custom software',
      description: 'Software built around the rules your team uses every day.',
      icon: <Briefcase className="text-electric" size={22} />,
      link: '/software',
    },
    {
      title: 'Build my software',
      description: 'Turn your workflow into a live project brief in minutes.',
      icon: <Hammer className="text-electric" size={22} />,
      link: '/build',
    },
    {
      title: 'Contact Handmath',
      description: 'Show us how you work or request free startup support.',
      icon: <Phone className="text-electric" size={22} />,
      link: '/contact',
    },
  ];

  return (
    <div className="min-h-screen bg-offwhite flex items-center justify-center pt-36 pb-24 relative overflow-hidden">
      <SEO title="Page not found" />

      <div className="pointer-events-none absolute inset-0 bg-grid-blueprint opacity-65" />

      <div className="container relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-full font-bold text-xs uppercase tracking-widest text-navy mb-8 shadow-sm"
          >
            <Sparkles size={14} className="text-electric" />
            404 Error
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className="text-4xl sm:text-6xl font-heading font-bold text-navy mb-5 tracking-tight"
          >
            Page not found
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.14 }}
            className="text-base sm:text-lg text-slate-600 max-w-xl mx-auto mb-10 leading-relaxed"
          >
            The page you requested could not be found. Here are the best places to continue exploring Handmath.
          </motion.p>

          <div className="grid md:grid-cols-3 gap-5 mb-10 text-left">
            {quickLinks.map((item) => (
              <RouterLink
                key={item.link}
                to={item.link}
                className="group bg-white border border-slate-200/80 rounded-3xl p-6 hover:border-electric/40 hover:shadow-lg transition-all duration-300"
              >
                <div className="w-11 h-11 bg-electric-soft rounded-2xl flex items-center justify-center mb-4">
                  {item.icon}
                </div>
                <h3 className="font-heading font-bold text-navy mb-1.5 group-hover:text-electric transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600">{item.description}</p>
              </RouterLink>
            ))}
          </div>

          <RouterLink to="/" className="btn-primary">
            <Home size={18} />
            Back to Home
          </RouterLink>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
