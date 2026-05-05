import MarketingNav from '@/components/marketing/nav';
import MarketingFooter from '@/components/marketing/footer';

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-oreva-paper">
      <MarketingNav />
      <section className="pt-32 pb-20">
        <div className="max-w-3xl mx-auto px-6">
          <h1 className="font-display text-4xl font-bold mb-8">Privacy Policy</h1>
          <div className="prose prose-lg max-w-none">
            <p className="text-oreva-ink/60">Last updated: May 2024</p>
            <h2 className="font-display text-2xl font-bold mt-8 mb-4">1. Information We Collect</h2>
            <p className="text-oreva-ink/70 leading-relaxed">We collect information you provide directly (name, email, company details), usage data, and cookies. Creators may provide platform handles, portfolio links, and KYC documents.</p>
            <h2 className="font-display text-2xl font-bold mt-8 mb-4">2. How We Use Information</h2>
            <p className="text-oreva-ink/70 leading-relaxed">We use your information to provide services, process payments, match creators with brands, improve our platform, and communicate with you.</p>
            <h2 className="font-display text-2xl font-bold mt-8 mb-4">3. Data Sharing</h2>
            <p className="text-oreva-ink/70 leading-relaxed">We share data with: (a) other platform users as necessary for transactions, (b) service providers (payment processors, cloud hosting), (c) legal authorities when required.</p>
            <h2 className="font-display text-2xl font-bold mt-8 mb-4">4. Security</h2>
            <p className="text-oreva-ink/70 leading-relaxed">We implement industry-standard security measures including encryption, access controls, and regular audits. All data is stored in India or compliant jurisdictions.</p>
            <h2 className="font-display text-2xl font-bold mt-8 mb-4">5. Your Rights</h2>
            <p className="text-oreva-ink/70 leading-relaxed">You may access, correct, or delete your personal data by contacting privacy@oreva.com. We respond to requests within 30 days.</p>
          </div>
        </div>
      </section>
      <MarketingFooter />
    </div>
  );
}