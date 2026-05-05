import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, MapPin, Briefcase, IndianRupee, CheckCircle2, ArrowRight } from 'lucide-react';
import MarketingNav from '@/components/marketing/nav';
import MarketingFooter from '@/components/marketing/footer';
import { jobPostings } from '@/lib/static-data';

export default function JobDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const job = jobPostings.find((j) => j.slug === slug);

  if (!job) {
    return (
      <div className="min-h-screen bg-oreva-paper flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-display text-4xl font-bold mb-4">Job not found</h1>
          <Link to="/careers" className="text-oreva-violet hover:underline">View all jobs</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-oreva-paper">
      <MarketingNav />
      <section className="pt-32 pb-20 bg-mesh relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <Link to="/careers" className="inline-flex items-center gap-2 text-white/60 hover:text-white text-sm mb-6 transition-colors">
            <ArrowLeft className="w-4 h-4" /> All jobs
          </Link>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">{job.title}</h1>
          <div className="flex items-center gap-4 text-sm text-white/60">
            <span className="flex items-center gap-1"><Briefcase className="w-4 h-4" />{job.department}</span>
            <span className="flex items-center gap-1"><MapPin className="w-4 h-4" />{job.location}</span>
            <span className="flex items-center gap-1"><IndianRupee className="w-4 h-4" />{(job.salaryMin / 100000).toFixed(1)}L - {(job.salaryMax / 100000).toFixed(1)}L</span>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-3xl mx-auto px-6">
          <div className="mb-10">
            <h2 className="font-display text-2xl font-bold mb-4">About the role</h2>
            <p className="text-oreva-ink/60 leading-relaxed">{job.description}</p>
          </div>
          <div className="mb-10">
            <h2 className="font-display text-2xl font-bold mb-4">Requirements</h2>
            <ul className="space-y-2">
              {job.requirements.map((r) => <li key={r} className="flex items-start gap-2 text-oreva-ink/70"><CheckCircle2 className="w-5 h-5 text-oreva-violet flex-shrink-0 mt-0.5" />{r}</li>)}
            </ul>
          </div>
          <div className="mb-10">
            <h2 className="font-display text-2xl font-bold mb-4">Responsibilities</h2>
            <ul className="space-y-2">
              {job.responsibilities.map((r) => <li key={r} className="flex items-start gap-2 text-oreva-ink/70"><CheckCircle2 className="w-5 h-5 text-oreva-violet flex-shrink-0 mt-0.5" />{r}</li>)}
            </ul>
          </div>
          <div className="mb-10">
            <h2 className="font-display text-2xl font-bold mb-4">Benefits</h2>
            <ul className="space-y-2">
              {job.benefits.map((b) => <li key={b} className="flex items-start gap-2 text-oreva-ink/70"><CheckCircle2 className="w-5 h-5 text-oreva-gold flex-shrink-0 mt-0.5" />{b}</li>)}
            </ul>
          </div>
          <div className="p-8 rounded-2xl bg-oreva-ink text-white text-center">
            <p className="text-lg font-medium mb-4">Interested in this role?</p>
            <Link to="/contact" className="inline-flex items-center gap-2 px-8 py-4 bg-white text-oreva-ink font-semibold rounded-full hover:bg-white/90 transition-colors">
              Apply now <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
      <MarketingFooter />
    </div>
  );
}