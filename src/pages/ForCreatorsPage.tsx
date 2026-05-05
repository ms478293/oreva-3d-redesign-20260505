import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { CheckCircle2, Camera, Clock, Shield, Wallet, TrendingUp, Star, ArrowRight, Sparkles } from 'lucide-react';
import MarketingNav from '@/components/marketing/nav';
import MarketingFooter from '@/components/marketing/footer';
import TiltCard from '@/components/animations/TiltCard';
import TextReveal from '@/components/animations/TextReveal';
import { creators } from '@/lib/static-data';

export default function ForCreatorsPage() {
  return (
    <div className="min-h-screen bg-oreva-paper text-white">
      <MarketingNav />

      <section className="pt-32 pb-20 bg-mesh-animated relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.04]" />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-oreva-magenta/20 rounded-full blur-[200px]" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/50 text-sm mb-6 backdrop-blur-md"
            >
              <Camera className="w-4 h-4 text-oreva-gold" />
              <span>For Creators</span>
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="font-display text-5xl md:text-7xl font-bold mb-6"
            >
              <TextReveal>Get paid. On time. Every time.</TextReveal>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-xl text-white/50 mb-8"
            >
              Join the Oreva roster for stable monthly income, guaranteed 7-day payouts, and contracts that actually protect you.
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
                Apply now
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/creator/dashboard"
                className="px-8 py-4 bg-white/5 text-white font-semibold rounded-full hover:bg-white/10 transition-colors border border-white/10 hover:border-white/20"
              >
                See dashboard demo
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-32 relative overflow-hidden">
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-oreva-violet/10 rounded-full blur-[150px]" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/50 text-sm mb-6"
            >
              <Sparkles className="w-4 h-4 text-oreva-magenta" />
              <span>Flexible contracts</span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-display text-4xl md:text-5xl font-bold mb-4"
            >
              <TextReveal>Three contract types</TextReveal>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-white/40 max-w-xl mx-auto"
            >
              Choose the engagement that fits your lifestyle and goals
            </motion.p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'Project-based', desc: 'One campaign, one fee. Perfect for trying new brands or one-off launches.', features: ['Fixed deliverables', 'Clear timeline', 'Fast payment'] },
              { title: 'Retainer', desc: 'Monthly recurring work with a brand. Stable income with flexibility.', features: ['Monthly fee', 'Multiple deliverables', 'Long-term relationship'] },
              { title: 'Full-time roster', desc: "Join Oreva's elite roster. Stable income across multiple brand engagements.", features: ['Highest priority matching', '100% advance option', 'Dedicated account manager'] },
            ].map((c, i) => (
              <motion.div
                key={c.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
              >
                <TiltCard className="h-full">
                  <div className="h-full p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 transition-all duration-500">
                    <h3 className="font-display text-xl font-bold mb-3">{c.title}</h3>
                    <p className="text-white/50 mb-6">{c.desc}</p>
                    <ul className="space-y-2">
                      {c.features.map((f) => (
                        <li key={f} className="flex items-center gap-2 text-sm text-white/60">
                          <CheckCircle2 className="w-4 h-4 text-oreva-violet" />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-32 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-oreva-gold/5 rounded-full blur-[150px]" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-display text-4xl md:text-5xl font-bold mb-4"
            >
              <TextReveal>Payment guarantee</TextReveal>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-white/40 max-w-xl mx-auto"
            >
              We solved the biggest pain point in creator payments
            </motion.p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Clock, title: '7-day max', desc: 'Payment held in escrow. Released within 7 days of approval.' },
              { icon: Wallet, title: '50/50 or 100%', desc: 'Choose your terms. Premium roster gets 100% advance option.' },
              { icon: Shield, title: 'Contract protected', desc: 'Legally binding contracts auto-generated and e-signed.' },
              { icon: TrendingUp, title: 'Instant payouts', desc: 'Roster creators can request instant payout to their bank.' },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
              >
                <TiltCard className="h-full">
                  <div className="h-full p-6 rounded-2xl bg-white/5 border border-white/10 text-center hover:bg-white/10 hover:border-white/20 transition-all duration-500">
                    <div className="w-12 h-12 rounded-xl bg-oreva-violet/20 flex items-center justify-center mx-auto mb-4">
                      <item.icon className="w-6 h-6 text-oreva-violet" />
                    </div>
                    <h3 className="font-semibold mb-2">{item.title}</h3>
                    <p className="text-sm text-white/40">{item.desc}</p>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-32 relative overflow-hidden">
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-oreva-magenta/10 rounded-full blur-[150px]" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-4xl md:text-5xl font-bold text-center mb-16"
          >
            <TextReveal>Featured creators</TextReveal>
          </motion.h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {creators.map((c, i) => (
              <motion.div
                key={c.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
              >
                <TiltCard className="h-full">
                  <div className="h-full p-6 rounded-2xl bg-white/5 border border-white/10 text-center hover:bg-white/10 hover:border-white/20 transition-all duration-500 group">
                    <div className="relative mx-auto w-20 h-20 mb-4">
                      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-oreva-violet via-oreva-magenta to-oreva-gold opacity-0 group-hover:opacity-40 blur-md transition-opacity duration-500" />
                      <img
                        src={c.avatar}
                        alt={c.name}
                        className="w-full h-full rounded-full bg-white/5 border-2 border-white/10 group-hover:border-white/30 transition-all duration-500 relative z-10"
                      />
                    </div>
                    <h3 className="font-semibold">{c.name}</h3>
                    <p className="text-sm text-white/40 mb-2">@{c.handle}</p>
                    <div className="flex items-center justify-center gap-1 text-sm text-oreva-gold mb-3">
                      <Star className="w-4 h-4 fill-current" />
                      <span>{c.rating}</span>
                    </div>
                    <div className="flex justify-between text-xs text-white/30 px-2">
                      <span>{(c.followers / 1000).toFixed(0)}K followers</span>
                      <span>{c.platform}</span>
                    </div>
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
