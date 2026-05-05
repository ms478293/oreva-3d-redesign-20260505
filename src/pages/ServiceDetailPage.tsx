import { useParams } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, ArrowRight } from 'lucide-react';
import MarketingNav from '@/components/marketing/nav';
import MarketingFooter from '@/components/marketing/footer';
import { services } from '@/lib/static-data';

export default function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const service = services.find((s) => s.slug === slug);

  if (!service) {
    return (
      <div className="min-h-screen bg-oreva-paper flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-display text-4xl font-bold mb-4">Service not found</h1>
          <Link to="/services" className="text-oreva-violet hover:underline">View all services</Link>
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
          <Link to="/services" className="inline-flex items-center gap-2 text-white/60 hover:text-white text-sm mb-6 transition-colors">
            <ArrowLeft className="w-4 h-4" /> All services
          </Link>
          <span className={`inline-block text-xs font-semibold px-3 py-1 rounded-full mb-4 ${service.tier === 'A' ? 'bg-oreva-violet/20 text-white' : 'bg-oreva-gold/20 text-white'}`}>Tier {service.tier}</span>
          <h1 className="font-display text-5xl md:text-6xl font-bold text-white mb-6">{service.name}</h1>
          <p className="text-xl text-white/60 mb-8">{service.headline}</p>
          <p className="text-lg text-white/50">{service.description}</p>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="font-display text-3xl font-bold mb-8">What's included</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {service.features.map((f: string) => (
              <div key={f} className="flex items-center gap-3 p-4 rounded-xl bg-white border border-oreva-ink/5">
                <CheckCircle2 className="w-5 h-5 text-oreva-violet flex-shrink-0" />
                <span className="text-sm font-medium">{f}</span>
              </div>
            ))}
          </div>
          <div className="mt-12 p-8 rounded-2xl bg-oreva-ink text-white text-center">
            <p className="text-sm text-white/60 mb-2">Starting at</p>
            <p className="font-display text-4xl font-bold text-oreva-gold mb-4">₹{service.startingPrice.toLocaleString('en-IN')}<span className="text-lg text-white/60">/mo</span></p>
            <Link to="/signup" className="inline-flex items-center gap-2 px-8 py-4 bg-white text-oreva-ink font-semibold rounded-full hover:bg-white/90 transition-colors">
              Get started <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
      <MarketingFooter />
    </div>
  );
}
