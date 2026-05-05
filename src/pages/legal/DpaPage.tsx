import MarketingNav from '@/components/marketing/nav';
import MarketingFooter from '@/components/marketing/footer';

export default function DpaPage() {
  return (
    <div className="min-h-screen bg-oreva-paper">
      <MarketingNav />
      <section className="pt-32 pb-20">
        <div className="max-w-3xl mx-auto px-6">
          <h1 className="font-display text-4xl font-bold mb-8">Data Processing Agreement</h1>
          <div className="prose prose-lg max-w-none">
            <p className="text-oreva-ink/60">Last updated: May 2024</p>
            <h2 className="font-display text-2xl font-bold mt-8 mb-4">1. Parties</h2>
            <p className="text-oreva-ink/70 leading-relaxed">This Data Processing Agreement ("DPA") is between Oreva Operations Pvt Ltd ("Processor") and the Brand or Creator ("Controller") using our platform.</p>
            <h2 className="font-display text-2xl font-bold mt-8 mb-4">2. Scope of Processing</h2>
            <p className="text-oreva-ink/70 leading-relaxed">Oreva processes personal data on behalf of Controllers for the purpose of providing creator marketing and business operations services.</p>
            <h2 className="font-display text-2xl font-bold mt-8 mb-4">3. Processor Obligations</h2>
            <p className="text-oreva-ink/70 leading-relaxed">Oreva agrees to: process data only on documented instructions, ensure confidentiality, implement security measures, assist with data subject requests, and delete or return data upon termination.</p>
            <h2 className="font-display text-2xl font-bold mt-8 mb-4">4. Subprocessors</h2>
            <p className="text-oreva-ink/70 leading-relaxed">We use subprocessors for cloud hosting (AWS India), payment processing (Stripe, Razorpay), and email delivery (Resend). A current list is available upon request.</p>
          </div>
        </div>
      </section>
      <MarketingFooter />
    </div>
  );
}