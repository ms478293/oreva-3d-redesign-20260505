'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight, Zap } from 'lucide-react';
import MarketingNav from '@/components/marketing/nav';
import MarketingFooter from '@/components/marketing/footer';
import TextReveal from '@/components/animations/TextReveal';
import TiltCard from '@/components/animations/TiltCard';
import { pricingPlans } from '@/lib/static-data';

export default function PricingPage() {
  const [annual, setAnnual] = useState(false);

  return (
    <div className="min-h-screen bg-oreva-paper text-white">
      <MarketingNav />

      <section className="pt-32 pb-20 bg-mesh-animated relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.04]" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-oreva-violet/20 rounded-full blur-[200px]" />

        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-5xl md:text-7xl font-bold mb-6"
          >
            <TextReveal>Simple, transparent pricing</TextReveal>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-white/50 max-w-xl mx-auto mb-10"
          >
            Choose the plan that fits your stage. No hidden fees. Cancel anytime.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="inline-flex items-center gap-1 bg-white/5 rounded-full p-1 border border-white/10"
          >
            <button
              onClick={() => setAnnual(false)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                !annual ? 'bg-white text-oreva-paper shadow-lg' : 'text-white/60 hover:text-white'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setAnnual(true)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${
                annual ? 'bg-white text-oreva-paper shadow-lg' : 'text-white/60 hover:text-white'
              }`}
            >
              Annual
              <span className="text-xs px-2 py-0.5 rounded-full bg-oreva-gold text-oreva-paper font-bold">-20%</span>
            </button>
          </motion.div>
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
              <Zap className="w-4 h-4 text-oreva-gold" />
              <span>For Brands</span>
            </motion.div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-32">
            {pricingPlans.brand.map((plan, i) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
              >
                <TiltCard className="h-full">
                  <div
                    className={`h-full p-8 rounded-2xl border relative transition-all duration-500 ${
                      plan.popular
                        ? 'bg-gradient-to-b from-white/15 to-white/5 border-white/20'
                        : 'bg-white/5 border-white/10 hover:border-white/20'
                    }`}
                  >
                    {plan.popular && (
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-oreva-violet text-white text-xs font-semibold rounded-full shadow-lg shadow-oreva-violet/30">
                        Most popular
                      </div>
                    )}
                    <h3 className="font-display text-xl font-bold mb-2">{plan.name}</h3>
                    <p className="text-sm mb-6 text-white/40">{plan.description}</p>
                    <div className="mb-6">
                      <span className="font-display text-4xl font-bold">
                        Rs.{(annual ? plan.annual / 12 : plan.monthly).toLocaleString('en-IN')}
                      </span>
                      <span className="text-sm text-white/30">/mo</span>
                    </div>
                    <ul className="space-y-3 mb-8">
                      {plan.features.map((f) => (
                        <li key={f} className="flex items-center gap-2 text-sm text-white/60">
                          <CheckCircle2
                            className={`w-4 h-4 ${plan.popular ? 'text-oreva-gold' : 'text-oreva-violet'}`}
                          />
                          {f}
                        </li>
                      ))}
                    </ul>
                    <button
                      className={`w-full py-3 rounded-full font-semibold text-sm flex items-center justify-center gap-2 transition-all group ${
                        plan.popular
                          ? 'bg-white text-oreva-paper hover:shadow-[0_0_30px_rgba(255,255,255,0.2)]'
                          : 'bg-oreva-violet text-white hover:bg-oreva-violet/80 hover:shadow-[0_0_30px_rgba(91,45,255,0.3)]'
                      }`}
                    >
                      Get started
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>

          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/50 text-sm mb-6"
            >
              <Zap className="w-4 h-4 text-oreva-gold" />
              <span>For Creators</span>
            </motion.div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {pricingPlans.creator.map((plan, i) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
              >
                <TiltCard className="h-full">
                  <div
                    className={`h-full p-8 rounded-2xl border relative transition-all duration-500 ${
                      plan.popular
                        ? 'bg-gradient-to-b from-oreva-violet/30 to-oreva-violet/10 border-oreva-violet/30'
                        : 'bg-white/5 border-white/10 hover:border-white/20'
                    }`}
                  >
                    {plan.popular && (
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-oreva-gold text-oreva-paper text-xs font-semibold rounded-full shadow-lg shadow-oreva-gold/20">
                        Recommended
                      </div>
                    )}
                    <h3 className="font-display text-xl font-bold mb-2">{plan.name}</h3>
                    <p className={`text-sm mb-6 ${plan.popular ? 'text-white/60' : 'text-white/40'}`}>
                      {plan.description}
                    </p>
                    <div className="mb-6">
                      <span className="font-display text-4xl font-bold">Free</span>
                    </div>
                    <ul className="space-y-3 mb-8">
                      {plan.features.map((f) => (
                        <li key={f} className="flex items-center gap-2 text-sm text-white/60">
                          <CheckCircle2
                            className={`w-4 h-4 ${plan.popular ? 'text-oreva-gold' : 'text-oreva-violet'}`}
                          />
                          {f}
                        </li>
                      ))}
                    </ul>
                    <button
                      className={`w-full py-3 rounded-full font-semibold text-sm flex items-center justify-center gap-2 transition-all group ${
                        plan.popular
                          ? 'bg-white text-oreva-violet hover:shadow-[0_0_30px_rgba(255,255,255,0.2)]'
                          : 'bg-oreva-violet text-white hover:bg-oreva-violet/80 hover:shadow-[0_0_30px_rgba(91,45,255,0.3)]'
                      }`}
                    >
                      Join now
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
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
