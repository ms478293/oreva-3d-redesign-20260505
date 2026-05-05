import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { footerLinks } from '@/lib/static-data';
import { ArrowUpRight } from 'lucide-react';

export default function MarketingFooter() {
  return (
    <footer className="bg-oreva-paper text-white/60 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03]" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-oreva-violet/10 rounded-full blur-[150px]" />

      <div className="max-w-7xl mx-auto px-6 py-20 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-2 md:grid-cols-6 gap-8 mb-16"
        >
          <div className="col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-oreva-violet via-oreva-magenta to-oreva-gold flex items-center justify-center text-white font-bold text-sm">
                O
              </div>
              <span className="font-display font-semibold text-xl text-white">Oreva</span>
            </div>
            <p className="text-sm leading-relaxed max-w-xs text-white/40">
              Where brands meet creators, and operations runs itself. Built in India, for the world.
            </p>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-semibold text-white text-sm mb-4 capitalize">{category}</h4>
              <ul className="space-y-3">
                {links.map((l) => (
                  <li key={l.href}>
                    <Link
                      to={l.href}
                      className="text-sm text-white/40 hover:text-white transition-colors duration-300 group inline-flex items-center gap-1"
                    >
                      {l.label}
                      <ArrowUpRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4"
        >
          <p className="text-xs text-white/20">2024 Oreva Operations Pvt Ltd. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/legal/terms" className="text-xs text-white/20 hover:text-white/50 transition-colors">
              Terms
            </Link>
            <Link to="/legal/privacy" className="text-xs text-white/20 hover:text-white/50 transition-colors">
              Privacy
            </Link>
            <Link to="/legal/cookies" className="text-xs text-white/20 hover:text-white/50 transition-colors">
              Cookies
            </Link>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
