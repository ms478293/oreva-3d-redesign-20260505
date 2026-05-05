import MarketingNav from '@/components/marketing/nav';
import MarketingFooter from '@/components/marketing/footer';

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-oreva-paper">
      <MarketingNav />
      <section className="pt-32 pb-20">
        <div className="max-w-3xl mx-auto px-6">
          <h1 className="font-display text-4xl font-bold mb-8">Terms of Service</h1>
          <div className="prose prose-lg max-w-none">
            <p className="text-oreva-ink/60">Last updated: May 2024</p>
            <h2 className="font-display text-2xl font-bold mt-8 mb-4">1. Introduction</h2>
            <p className="text-oreva-ink/70 leading-relaxed">Welcome to Oreva. These Terms of Service govern your use of our platform and services. By accessing or using Oreva, you agree to be bound by these terms.</p>
            <h2 className="font-display text-2xl font-bold mt-8 mb-4">2. Definitions</h2>
            <p className="text-oreva-ink/70 leading-relaxed">"Platform" refers to the Oreva website, applications, and services. "Brand" refers to businesses seeking creator services. "Creator" refers to influencers and content producers. "Oreva" refers to Oreva Operations Pvt Ltd.</p>
            <h2 className="font-display text-2xl font-bold mt-8 mb-4">3. Account Registration</h2>
            <p className="text-oreva-ink/70 leading-relaxed">You must provide accurate information when creating an account. You are responsible for maintaining the security of your account credentials.</p>
            <h2 className="font-display text-2xl font-bold mt-8 mb-4">4. Services</h2>
            <p className="text-oreva-ink/70 leading-relaxed">Oreva provides creator matching, content production, and business operations outsourcing services. All services are subject to separate service agreements.</p>
            <h2 className="font-display text-2xl font-bold mt-8 mb-4">5. Payments</h2>
            <p className="text-oreva-ink/70 leading-relaxed">Brands agree to pay all fees associated with their selected services. Creators receive payments according to the terms specified in their contracts.</p>
            <h2 className="font-display text-2xl font-bold mt-8 mb-4">6. Intellectual Property</h2>
            <p className="text-oreva-ink/70 leading-relaxed">Content ownership and usage rights are defined in individual contracts. Oreva retains rights to platform-generated data and analytics.</p>
            <h2 className="font-display text-2xl font-bold mt-8 mb-4">7. Termination</h2>
            <p className="text-oreva-ink/70 leading-relaxed">Either party may terminate their account with 30 days notice. Outstanding payments remain due upon termination.</p>
            <h2 className="font-display text-2xl font-bold mt-8 mb-4">8. Limitation of Liability</h2>
            <p className="text-oreva-ink/70 leading-relaxed">Oreva's liability is limited to the amount paid for services in the preceding 12 months.</p>
            <h2 className="font-display text-2xl font-bold mt-8 mb-4">9. Governing Law</h2>
            <p className="text-oreva-ink/70 leading-relaxed">These terms are governed by the laws of India. Disputes shall be resolved in Mumbai courts.</p>
          </div>
        </div>
      </section>
      <MarketingFooter />
    </div>
  );
}
