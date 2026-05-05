import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { CheckCircle2, Building2, Users, Layers, ArrowRight, Sparkles } from 'lucide-react';
import MarketingNav from '@/components/marketing/nav';
import MarketingFooter from '@/components/marketing/footer';
import TiltCard from '@/components/animations/TiltCard';
import TextReveal from '@/components/animations/TextReveal';
import { caseStudies } from '@/lib/static-data';

export default function ForBusinessesPage() {
  return (
    <div className="min-h-screen bg-oreva-paper text-white">
      <MarketingNav />

      <section className="pt-32 pb-20 bg-mesh-animated relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.04]" />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-oreva-violet/20 rounded-full blur-[200px]" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/50 text-sm mb-6 backdrop-blur-md"
            >
              <Building2 className="w-4 h-4 text-oreva-gold" />
              <span>For Brands & Businesses</span>
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="font-display text-5xl md:text-7xl font-bold mb-6"
            >
              <TextReveal>Creator marketing, without the chaos</TextReveal>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-xl text-white/50 mb-8"
            >
              Oreva sources, vets, contracts, and manages creators end-to-end. You brief us in. We deliver polished content on time and on spec.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex gap-4 flex-wrap"
            >
              <Link
                to="/signup"
                className="group px-8 py-4 bg-white text-oreva-paper font-semibold rounded-full hover:shadow-[0_0_40px_rgba(255,255,255,0.2)] transition-all flex items-center gap-2"
              >
                Start a campaign
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/services"
                className="px-8 py-4 bg-white/5 text-white font-semibold rounded-full hover:bg-white/10 transition-colors border border-white/10 hover:border-white/20"
              >
                Explore services
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-32 relative overflow-hidden">
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-oreva-magenta/10 rounded-full blur-[150px]" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/50 text-sm mb-6"
            >
              <Sparkles className="w-4 h-4 text-oreva-violet" />
              <span>Engagement models</span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-display text-4xl md:text-5xl font-bold mb-4"
            >
              <TextReveal>Two ways to work with us</TextReveal>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-white/40 max-w-xl mx-auto"
            >
              Choose the engagement model that fits your growth stage
            </motion.p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 transition-all duration-500"
            >
              <div className="w-12 h-12 rounded-xl bg-oreva-violet/20 flex items-center justify-center mb-6">
                <Users className="w-6 h-6 text-oreva-violet" />
              </div>
              <h3 className="font-display text-2xl font-bold mb-3">Tier A — Creator Matching</h3>
              <p className="text-white/50 mb-6 leading-relaxed">
                Oreva sources, vets, contracts, and manages creators end-to-end. Brand briefs in, polished deliverables out, on time and on spec.
              </p>
              <ul className="space-y-3">
                {['Creator discovery & vetting', 'Contract & rights management', 'Content review & approval', 'Performance analytics', 'Payment processing'].map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-white/60">
                    <CheckCircle2 className="w-4 h-4 text-oreva-violet" />
                    {f}
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="p-8 rounded-2xl bg-gradient-to-b from-white/10 to-white/5 border border-white/10 hover:border-white/20 transition-all duration-500"
            >
              <div className="w-12 h-12 rounded-xl bg-oreva-gold/20 flex items-center justify-center mb-6">
                <Layers className="w-6 h-6 text-oreva-gold" />
              </div>
              <h3 className="font-display text-2xl font-bold mb-3">Tier B — Full-Stack Ops</h3>
              <p className="text-white/50 mb-6 leading-relaxed">
                Marketing, sales, automation, web, software, security, finance, legal, customer service — Oreva runs everything else so you focus on your core product.
              </p>
              <ul className="space-y-3">
                {['Marketing operations', 'Sales & CRM', 'Engineering & DevOps', 'Finance & Legal', 'Customer support'].map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-white/60">
                    <CheckCircle2 className="w-4 h-4 text-oreva-gold" />
                    {f}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-32 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-oreva-violet/5 rounded-full blur-[200px]" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-4xl md:text-5xl font-bold text-center mb-16"
          >
            <TextReveal>Trusted by brands you know</TextReveal>
          </motion.h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {caseStudies.map((cs, i) => (
              <motion.div
                key={cs.slug}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
              >
                <TiltCard className="h-full">
                  <div className="h-full p-6 rounded-2xl bg-gradient-to-b from-white/10 to-white/5 border border-white/10 hover:border-white/20 transition-all duration-500">
                    <p className="text-xs text-white/30 uppercase mb-2">{cs.brand}</p>
                    <div className="font-display text-4xl font-bold text-gradient mb-1">{cs.metric}</div>
                    <p className="text-sm text-white/50 mb-3">{cs.metricLabel}</p>
                    <p className="text-sm text-white/40">{cs.description}</p>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <MarketingFooter />
    </div>
  );
}
