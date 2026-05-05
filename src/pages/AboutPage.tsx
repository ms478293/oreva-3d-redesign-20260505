import { motion } from 'framer-motion';
import { Globe, Users, Rocket, Heart, Target, Award, ArrowUpRight } from 'lucide-react';
import MarketingNav from '@/components/marketing/nav';
import MarketingFooter from '@/components/marketing/footer';
import TiltCard from '@/components/animations/TiltCard';
import TextReveal from '@/components/animations/TextReveal';
import AnimatedCounter from '@/components/animations/AnimatedCounter';
import Marquee from '@/components/animations/Marquee';
import { teamMembers, partners } from '@/lib/static-data';

export default function AboutPage() {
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
            <Heart className="w-4 h-4 text-oreva-gold" />
            <span>Our story</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-display text-5xl md:text-7xl font-bold mb-6"
          >
            <TextReveal>About Oreva</TextReveal>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-xl text-white/50 max-w-2xl"
          >
            We are building the operating system for modern marketing — connecting brands with creators and running everything behind the scenes.
          </motion.p>
        </div>
      </section>

      <section className="py-32 relative overflow-hidden">
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-oreva-magenta/10 rounded-full blur-[150px]" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid md:grid-cols-2 gap-16 mb-24">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/50 text-sm mb-6">
                <Target className="w-4 h-4 text-oreva-violet" />
                <span>Mission</span>
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-bold mb-6">
                <TextReveal>Every great brand deserves great creators</TextReveal>
              </h2>
              <p className="text-white/50 leading-relaxed text-lg">
                Every great brand deserves great creators. Every great creator deserves fair pay, clear contracts, and respect. Oreva exists to make both sides of this equation work flawlessly — with technology, operations, and a partner network that scales.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/50 text-sm mb-6">
                <Rocket className="w-4 h-4 text-oreva-gold" />
                <span>Story</span>
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-bold mb-6">
                <TextReveal>From payments to full-stack ops</TextReveal>
              </h2>
              <p className="text-white/50 leading-relaxed text-lg">
                Founded in 2023 by a team of marketers, engineers, and operators who had lived the pain of creator chaos firsthand. We started with payments, expanded to contracts, and now run full-stack marketing operations for 500+ brands.
              </p>
            </motion.div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-24">
            {[
              { icon: Globe, value: 500, suffix: '+', label: 'Brand clients' },
              { icon: Users, value: 10000, suffix: '+', label: 'Creators' },
              { icon: Rocket, value: 120, suffix: '+', label: 'Partner vendors' },
              { icon: Heart, value: 98, suffix: '%', label: 'Creator satisfaction' },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
              >
                <TiltCard className="h-full">
                  <div className="h-full text-center p-8 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-500">
                    <stat.icon className="w-8 h-8 text-oreva-violet mx-auto mb-4" />
                    <div className="font-display text-4xl font-bold mb-1">
                      <AnimatedCounter end={stat.value} suffix={stat.suffix} duration={2500} />
                    </div>
                    <div className="text-sm text-white/40">{stat.label}</div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>

          <div className="mb-24">
            <div className="text-center mb-12">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/50 text-sm mb-6"
              >
                <Award className="w-4 h-4 text-oreva-gold" />
                <span>Leadership</span>
              </motion.div>
              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="font-display text-3xl md:text-5xl font-bold"
              >
                <TextReveal>The people behind Oreva</TextReveal>
              </motion.h2>
            </div>

            <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-6">
              {teamMembers.map((member, i) => (
                <motion.div
                  key={member.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="text-center group"
                >
                  <div className="relative mb-4 mx-auto w-28 h-28">
                    <div className="absolute inset-0 rounded-full bg-gradient-to-br from-oreva-violet via-oreva-magenta to-oreva-gold opacity-0 group-hover:opacity-50 blur-md transition-opacity duration-500" />
                    <img
                      src={member.avatar}
                      alt={member.name}
                      className="w-full h-full rounded-full bg-white/5 border-2 border-white/10 group-hover:border-white/30 transition-all duration-500 relative z-10"
                    />
                  </div>
                  <h3 className="font-semibold text-sm">{member.name}</h3>
                  <p className="text-xs text-white/40">{member.role}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="text-center">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-display text-2xl font-bold mb-8 text-white/60"
            >
              Our partners
            </motion.h2>
            <Marquee speed={20} pauseOnHover className="py-2">
              {partners.map((p) => (
                <div
                  key={p.id}
                  className="mx-4 px-5 py-2.5 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-white/40 hover:bg-white/10 hover:text-white/70 hover:border-white/20 transition-all duration-300 cursor-default flex items-center gap-2"
                >
                  {p.name}
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100" />
                </div>
              ))}
            </Marquee>
          </div>
        </div>
      </section>

      <MarketingFooter />
    </div>
  );
}
