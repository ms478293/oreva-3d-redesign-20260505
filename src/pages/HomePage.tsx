import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, Suspense, lazy } from 'react';
import {
  ArrowRight,
  Sparkles,
  Zap,
  Shield,
  Clock,
  Users,
  BarChart3,
  CheckCircle2,
  Play,
  TrendingUp,
  Layers,
  Award,
} from 'lucide-react';
import MarketingNav from '@/components/marketing/nav';
import MarketingFooter from '@/components/marketing/footer';
import Marquee from '@/components/animations/Marquee';
import TiltCard from '@/components/animations/TiltCard';
import TextReveal from '@/components/animations/TextReveal';
import AnimatedCounter from '@/components/animations/AnimatedCounter';
import { services, businesses, caseStudies, blogPosts } from '@/lib/static-data';

const HeroScene = lazy(() => import('@/components/3d/HeroScene'));

function AnimatedGradientBlob({ className }: { className?: string }) {
  return (
    <div className={`absolute rounded-full blur-[120px] opacity-30 animate-pulse ${className}`} />
  );
}

export default function HomePage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const heroOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.15], [1, 0.95]);
  const heroY = useTransform(scrollYProgress, [0, 0.15], [0, -50]);

  return (
    <div ref={containerRef} className="min-h-screen bg-oreva-paper text-white overflow-x-hidden">
      <MarketingNav />

      {/* HERO SECTION */}
      <section className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden bg-mesh-animated">
        <Suspense fallback={null}>
          <HeroScene />
        </Suspense>

        <AnimatedGradientBlob className="w-[600px] h-[600px] bg-oreva-violet top-[-10%] left-[-10%]" />
        <AnimatedGradientBlob className="w-[500px] h-[500px] bg-oreva-magenta bottom-[-10%] right-[-10%]" />
        <AnimatedGradientBlob className="w-[400px] h-[400px] bg-oreva-gold top-[40%] left-[60%]" />

        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.04]" />

        <motion.div
          style={{ opacity: heroOpacity, scale: heroScale, y: heroY }}
          className="max-w-7xl mx-auto px-6 py-32 relative z-10 text-center"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/5 border border-white/10 text-white/70 text-sm mb-10 backdrop-blur-md hover:bg-white/10 transition-colors cursor-default"
          >
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
            >
              <Sparkles className="w-4 h-4 text-oreva-gold" />
            </motion.div>
            <span>Now with instant payouts for creators</span>
          </motion.div>

          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.05] mb-8">
            <span className="block">
              <TextReveal delay={0.2}>Where brands meet</TextReveal>
            </span>
            <span className="block text-gradient-shine">
              <TextReveal delay={0.5}>creators</TextReveal>
            </span>
            <span className="block">
              <TextReveal delay={0.8}>and operations runs itself</TextReveal>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="text-lg md:text-xl text-white/50 max-w-2xl mx-auto mb-12"
          >
            Oreva connects brands with vetted creators and runs full-stack marketing operations — from strategy to payroll.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.4, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              to="/for-businesses"
              className="group relative px-8 py-4 bg-white text-oreva-paper font-semibold rounded-full overflow-hidden transition-all hover:shadow-[0_0_40px_rgba(91,45,255,0.4)]"
            >
              <span className="relative z-10 flex items-center gap-2">
                For Brands
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-oreva-violet via-oreva-magenta to-oreva-gold opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <span className="absolute inset-0 z-10 flex items-center justify-center gap-2 text-white font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                For Brands
                <ArrowRight className="w-4 h-4" />
              </span>
            </Link>

            <Link
              to="/for-creators"
              className="group px-8 py-4 bg-white/5 text-white font-semibold rounded-full hover:bg-white/10 transition-all backdrop-blur-sm border border-white/10 hover:border-white/20 relative overflow-hidden"
            >
              <span className="relative z-10">For Creators</span>
            </Link>

            <button className="group w-14 h-14 rounded-full bg-white/10 border border-white/20 flex items-center justify-center hover:bg-white/20 transition-all backdrop-blur-sm hover:scale-110">
              <Play className="w-5 h-5 text-white ml-0.5 group-hover:scale-110 transition-transform" fill="white" />
            </button>
          </motion.div>

          {/* STATS */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.8, duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto"
          >
            {[
              { value: 10000, suffix: '+', label: 'Creators', icon: Users },
              { value: 500, suffix: '+', label: 'Brands', icon: Layers },
              { value: 50, prefix: 'Rs.', suffix: 'Cr+', label: 'Paid out', icon: TrendingUp },
              { value: 98, suffix: '%', label: 'On-time delivery', icon: Award },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2.0 + i * 0.1, duration: 0.6 }}
                className="text-center p-4 rounded-2xl bg-white/5 border border-white/5 backdrop-blur-sm hover:bg-white/10 transition-all duration-500 group"
              >
                <stat.icon className="w-5 h-5 text-oreva-gold mx-auto mb-2 opacity-60 group-hover:opacity-100 transition-opacity" />
                <div className="font-display text-3xl md:text-4xl font-bold text-white mb-1">
                  <AnimatedCounter end={stat.value} prefix={stat.prefix} suffix={stat.suffix} duration={2500} />
                </div>
                <div className="text-sm text-white/40">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* SCROLL INDICATOR */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-xs text-white/30 uppercase tracking-widest">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            className="w-px h-8 bg-gradient-to-b from-white/40 to-transparent"
          />
        </motion.div>
      </section>

      {/* BRAND MARQUEE */}
      <section className="py-16 bg-oreva-paper border-y border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-oreva-paper via-transparent to-oreva-paper z-10 pointer-events-none" />
        <p className="text-center text-sm font-medium text-white/20 mb-8 uppercase tracking-wider">
          Trusted by leading brands
        </p>
        <Marquee speed={30} pauseOnHover className="py-2">
          {businesses.slice(0, 10).map((b) => (
            <div
              key={b.id}
              className="mx-8 text-white/20 font-display font-semibold text-xl hover:text-white/60 transition-all duration-500 cursor-default flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-white/5"
            >
              <span className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-xs font-bold text-white/30">
                {b.logo}
              </span>
              {b.companyName}
            </div>
          ))}
        </Marquee>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-32 bg-oreva-paper relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-oreva-violet/10 rounded-full blur-[150px]" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/50 text-sm mb-6"
            >
              <Zap className="w-4 h-4 text-oreva-gold" />
              <span>Simple process</span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-display text-4xl md:text-6xl font-bold mb-4"
            >
              <TextReveal>How Oreva works</TextReveal>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-lg text-white/40 max-w-xl mx-auto"
            >
              From brief to payout — everything handled in one platform
            </motion.p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 relative">
            {/* Connecting Line */}
            <div className="hidden md:block absolute top-[80px] left-[16.66%] right-[16.66%] h-px">
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="h-full bg-gradient-to-r from-oreva-violet via-oreva-magenta to-oreva-gold origin-left"
              />
            </div>

            {[
              {
                icon: Users,
                title: '1. Match',
                desc: 'Brands post briefs. Our system matches them with vetted creators based on niche, audience, and performance data.',
                color: 'from-oreva-violet/20 to-oreva-violet/5',
                borderColor: 'border-oreva-violet/20',
              },
              {
                icon: Zap,
                title: '2. Execute',
                desc: 'Contracts auto-generated, deliverables tracked, revisions managed — all in one collaborative workspace.',
                color: 'from-oreva-magenta/20 to-oreva-magenta/5',
                borderColor: 'border-oreva-magenta/20',
              },
              {
                icon: Shield,
                title: '3. Pay',
                desc: '50/50 or 100% advance payments held in escrow. Creators get paid within 7 days, guaranteed.',
                color: 'from-oreva-gold/20 to-oreva-gold/5',
                borderColor: 'border-oreva-gold/20',
              },
            ].map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ delay: i * 0.2, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
              >
                <TiltCard className="h-full">
                  <div className={`h-full p-8 rounded-3xl bg-gradient-to-b ${step.color} border ${step.borderColor} backdrop-blur-sm group hover:border-opacity-40 transition-all duration-500`}>
                    <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-white/10 transition-all duration-500">
                      <step.icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="font-display text-2xl font-semibold mb-4">{step.title}</h3>
                    <p className="text-white/50 leading-relaxed">{step.desc}</p>

                    <motion.div
                      className="absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-oreva-paper border-2 hidden md:flex items-center justify-center"
                      style={{ borderColor: i === 0 ? '#5B2DFF' : i === 1 ? '#FF2DA8' : '#FFB800' }}
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.8 + i * 0.3, type: 'spring', stiffness: 200 }}
                    >
                      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: i === 0 ? '#5B2DFF' : i === 1 ? '#FF2DA8' : '#FFB800' }} />
                    </motion.div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-32 bg-oreva-paper relative overflow-hidden">
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-oreva-magenta/10 rounded-full blur-[150px]" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-4">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/50 text-sm mb-6"
              >
                <Layers className="w-4 h-4 text-oreva-violet" />
                <span>12 services</span>
              </motion.div>
              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="font-display text-4xl md:text-6xl font-bold mb-4"
              >
                <TextReveal>One partner, all ops</TextReveal>
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-lg text-white/40 max-w-xl"
              >
                From influencer marketing to full-stack ops outsourcing — we run everything so you can focus on your product.
              </motion.p>
            </div>
            <Link
              to="/services"
              className="group px-6 py-3 bg-white text-oreva-paper font-medium rounded-full hover:shadow-[0_0_30px_rgba(255,255,255,0.2)] transition-all flex items-center gap-2"
            >
              All services
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <motion.div
                key={service.slug}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ delay: i * 0.05, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                <TiltCard className="h-full">
                  <div className="h-full p-6 rounded-2xl bg-white/5 border border-white/10 card-glow group cursor-pointer hover:bg-white/10 transition-all duration-500">
                    <div className="flex items-center justify-between mb-5">
                      <span
                        className={`text-xs font-semibold px-3 py-1 rounded-full ${
                          service.tier === 'A'
                            ? 'bg-oreva-violet/20 text-oreva-violet border border-oreva-violet/20'
                            : 'bg-oreva-gold/20 text-oreva-gold border border-oreva-gold/20'
                        }`}
                      >
                        Tier {service.tier}
                      </span>
                      <ArrowRight className="w-4 h-4 text-white/20 group-hover:text-white group-hover:translate-x-1 transition-all duration-300" />
                    </div>
                    <h3 className="font-display text-lg font-semibold mb-2 group-hover:text-gradient-shine transition-all duration-500">
                      {service.name}
                    </h3>
                    <p className="text-sm text-white/40 mb-4">{service.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {service.features.slice(0, 3).map((f) => (
                        <span
                          key={f}
                          className="text-xs px-3 py-1 rounded-full bg-white/5 text-white/40 border border-white/5"
                        >
                          {f}
                        </span>
                      ))}
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CASE STUDIES */}
      <section className="py-32 bg-oreva-paper relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-oreva-violet/5 rounded-full blur-[200px]" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/50 text-sm mb-6"
            >
              <BarChart3 className="w-4 h-4 text-oreva-gold" />
              <span>Real results</span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-display text-4xl md:text-6xl font-bold mb-4"
            >
              <TextReveal>Results that speak</TextReveal>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-lg text-white/40 max-w-xl mx-auto"
            >
              Brands across India trust Oreva to run their creator operations
            </motion.p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {caseStudies.slice(0, 4).map((cs, i) => (
              <motion.div
                key={cs.slug}
                initial={{ opacity: 0, y: 40, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ delay: i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                <TiltCard className="h-full">
                  <div className="h-full p-6 rounded-2xl bg-gradient-to-b from-white/10 to-white/5 border border-white/10 hover:border-white/20 transition-all duration-500 group relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-oreva-violet/20 to-transparent rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700" />
                    <p className="text-xs text-white/30 uppercase tracking-wider mb-3 relative z-10">{cs.brand}</p>
                    <div className="font-display text-5xl font-bold text-gradient mb-1 relative z-10">{cs.metric}</div>
                    <p className="text-sm text-white/50 mb-4 relative z-10">{cs.metricLabel}</p>
                    <p className="text-sm text-white/40 leading-relaxed relative z-10">{cs.description}</p>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CREATOR CTA */}
      <section className="py-32 bg-oreva-paper relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-oreva-magenta/15 rounded-full blur-[200px]" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-oreva-violet/15 rounded-full blur-[200px]" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="rounded-3xl border border-white/10 p-12 md:p-20 relative overflow-hidden bg-white/5 backdrop-blur-sm">
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.04]" />
            <div className="absolute top-0 right-0 w-96 h-96 bg-oreva-violet/20 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-oreva-magenta/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />

            <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
              <div>
                <motion.h2
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="font-display text-4xl md:text-5xl font-bold mb-6"
                >
                  <TextReveal>Creators, get paid on time. Every time.</TextReveal>
                </motion.h2>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                  className="text-lg text-white/50 mb-8 leading-relaxed"
                >
                  No more chasing brands for invoices. No more ghosting. Join the Oreva roster for stable monthly income, guaranteed 7-day payouts, and contracts that protect you.
                </motion.p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link
                    to="/for-creators"
                    className="group relative px-8 py-4 bg-oreva-violet text-white font-semibold rounded-full overflow-hidden text-center transition-all hover:shadow-[0_0_40px_rgba(91,45,255,0.4)]"
                  >
                    <span className="relative z-10">Join as a creator</span>
                  </Link>
                  <Link
                    to="/creator/dashboard"
                    className="px-8 py-4 bg-white/5 text-white font-semibold rounded-full hover:bg-white/10 transition-colors text-center border border-white/10 hover:border-white/20"
                  >
                    See creator dashboard
                  </Link>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: Clock, label: '7-day payout guarantee' },
                  { icon: CheckCircle2, label: '50/50 or 100% advance' },
                  { icon: BarChart3, label: 'Performance analytics' },
                  { icon: Shield, label: 'Contract protection' },
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.1 }}
                    className="p-5 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 hover:border-white/20 transition-all duration-500 group"
                  >
                    <item.icon className="w-6 h-6 text-oreva-gold mb-3 group-hover:scale-110 transition-transform" />
                    <p className="text-sm text-white/70">{item.label}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BLOG */}
      <section className="py-32 bg-oreva-paper relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-oreva-gold/5 rounded-full blur-[150px]" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex justify-between items-end mb-12">
            <div>
              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="font-display text-4xl font-bold mb-2"
              >
                <TextReveal>From the blog</TextReveal>
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-white/40"
              >
                Insights on creator marketing, ops, and growth
              </motion.p>
            </div>
            <Link
              to="/blog"
              className="hidden md:flex items-center gap-2 text-oreva-violet font-medium group hover:gap-3 transition-all"
            >
              All posts
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {blogPosts.slice(0, 3).map((post, i) => (
              <motion.article
                key={post.slug}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="group cursor-pointer"
              >
                <Link to={`/blog/${post.slug}`} className="block">
                  <div className="h-52 rounded-2xl bg-gradient-to-br from-oreva-violet/20 to-oreva-magenta/20 mb-5 overflow-hidden relative border border-white/10 group-hover:border-white/20 transition-all duration-500">
                    <div className="absolute inset-0 bg-oreva-paper/60" />
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-br from-oreva-violet/30 to-oreva-magenta/30"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                    />
                    <div className="absolute bottom-4 left-4 text-xs font-medium px-3 py-1.5 bg-white/10 backdrop-blur-md rounded-lg border border-white/10">
                      {post.category}
                    </div>
                  </div>
                  <h3 className="font-semibold text-lg mb-2 group-hover:text-gradient-shine transition-all duration-500">
                    {post.title}
                  </h3>
                  <p className="text-sm text-white/40 mb-3">{post.excerpt}</p>
                  <div className="flex items-center gap-2 text-xs text-white/30">
                    <span>{post.author}</span>
                    <span className="w-1 h-1 rounded-full bg-white/20" />
                    <span>{post.readTime}</span>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-32 bg-oreva-paper relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-oreva-violet/5 via-transparent to-oreva-magenta/5" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-oreva-violet/10 rounded-full blur-[200px] animate-pulse" />

        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-4xl md:text-6xl font-bold mb-6"
          >
            <TextReveal>Ready to scale with creators?</TextReveal>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-white/40 mb-10 max-w-xl mx-auto"
          >
            Join 500+ brands and 10,000+ creators on the platform built for modern marketing operations.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="flex flex-col sm:flex-row justify-center gap-4"
          >
            <Link
              to="/signup"
              className="group relative px-8 py-4 bg-white text-oreva-paper font-semibold rounded-full overflow-hidden hover:shadow-[0_0_40px_rgba(255,255,255,0.3)] transition-all"
            >
              <span className="relative z-10">Get started — it's free</span>
            </Link>
            <Link
              to="/contact"
              className="px-8 py-4 bg-white/5 text-white font-semibold rounded-full hover:bg-white/10 transition-all border border-white/10 hover:border-white/20"
            >
              Talk to sales
            </Link>
          </motion.div>
        </div>
      </section>

      <MarketingFooter />
    </div>
  );
}
