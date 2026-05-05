import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, ArrowUpRight } from 'lucide-react';
import MarketingNav from '@/components/marketing/nav';
import MarketingFooter from '@/components/marketing/footer';
import TiltCard from '@/components/animations/TiltCard';
import TextReveal from '@/components/animations/TextReveal';
import { services } from '@/lib/static-data';

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-oreva-paper text-white">
      <MarketingNav />

      <section className="pt-32 pb-20 bg-mesh-animated relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.04]" />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-oreva-violet/20 rounded-full blur-[200px]" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/50 text-sm mb-6"
          >
            <Sparkles className="w-4 h-4 text-oreva-gold" />
            <span>Full-stack solutions</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-display text-5xl md:text-7xl font-bold mb-6"
          >
            <TextReveal>All services</TextReveal>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-xl text-white/50 max-w-xl"
          >
            12 services across marketing, operations, technology, and support — all managed through one partner.
          </motion.p>
        </div>
      </section>

      <section className="py-32 relative overflow-hidden">
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-oreva-magenta/10 rounded-full blur-[150px]" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s, i) => (
              <motion.div
                key={s.slug}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ delay: i * 0.05, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                <TiltCard className="h-full">
                  <div className="h-full p-7 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-500 group card-glow relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-oreva-violet/10 to-transparent rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700" />

                    <div className="flex items-center justify-between mb-5 relative z-10">
                      <span
                        className={`text-xs font-semibold px-3 py-1 rounded-full ${
                          s.tier === 'A'
                            ? 'bg-oreva-violet/20 text-oreva-violet border border-oreva-violet/20'
                            : 'bg-oreva-gold/20 text-oreva-gold border border-oreva-gold/20'
                        }`}
                      >
                        Tier {s.tier}
                      </span>
                      <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-white/10 transition-colors">
                        <ArrowUpRight className="w-4 h-4 text-white/30 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                      </div>
                    </div>

                    <h3 className="font-display text-xl font-semibold mb-2 relative z-10 group-hover:text-gradient-shine transition-all duration-500">
                      {s.name}
                    </h3>
                    <p className="text-sm text-white/40 mb-4 relative z-10">{s.description}</p>
                    <p className="text-sm font-semibold text-oreva-violet mb-5 relative z-10">
                      Starting at Rs.{s.startingPrice.toLocaleString('en-IN')}/mo
                    </p>
                    <Link
                      to={`/services/${s.slug}`}
                      className="inline-flex items-center gap-1 text-sm font-medium text-white/50 group-hover:text-white transition-all relative z-10"
                    >
                      Learn more
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-oreva-violet/5 to-oreva-magenta/5" />
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-4xl md:text-5xl font-bold mb-6"
          >
            <TextReveal>Need something custom?</TextReveal>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-white/40 mb-8 max-w-xl mx-auto"
          >
            We tailor our services to fit your exact needs. Let's talk about your unique challenges.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 px-8 py-4 bg-white text-oreva-paper font-semibold rounded-full hover:shadow-[0_0_40px_rgba(255,255,255,0.2)] transition-all"
            >
              Talk to sales
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>

      <MarketingFooter />
    </div>
  );
}
