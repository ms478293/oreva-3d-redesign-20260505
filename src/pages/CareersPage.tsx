import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Briefcase, IndianRupee } from 'lucide-react';
import MarketingNav from '@/components/marketing/nav';
import MarketingFooter from '@/components/marketing/footer';
import { jobPostings } from '@/lib/static-data';

export default function CareersPage() {
  return (
    <div className="min-h-screen bg-oreva-paper">
      <MarketingNav />
      <section className="pt-32 pb-20 bg-mesh relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="font-display text-5xl md:text-6xl font-bold text-white mb-6">Join the team</motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-xl text-white/60 max-w-xl">Help us build the future of marketing operations. We're hiring across engineering, operations, and growth.</motion.p>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-4xl mx-auto px-6">
          <div className="space-y-4">
            {jobPostings.map((job, i) => (
              <motion.div key={job.slug} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
                <Link to={`/careers/${job.slug}`} className="flex items-center justify-between p-6 rounded-2xl bg-white border border-oreva-ink/5 hover:border-oreva-violet/30 transition-all group card-hover">
                  <div>
                    <h3 className="font-semibold text-lg group-hover:text-oreva-violet transition-colors mb-1">{job.title}</h3>
                    <div className="flex items-center gap-4 text-sm text-oreva-ink/50">
                      <span className="flex items-center gap-1"><Briefcase className="w-3 h-3" />{job.department}</span>
                      <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{job.location}</span>
                      <span className="flex items-center gap-1"><IndianRupee className="w-3 h-3" />{(job.salaryMin / 100000).toFixed(1)}L - {(job.salaryMax / 100000).toFixed(1)}L</span>
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-oreva-ink/20 group-hover:text-oreva-violet group-hover:translate-x-1 transition-all" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <MarketingFooter />
    </div>
  );
}