import MarketingNav from '@/components/marketing/nav';
import MarketingFooter from '@/components/marketing/footer';

export default function CookiesPage() {
  return (
    <div className="min-h-screen bg-oreva-paper">
      <MarketingNav />
      <section className="pt-32 pb-20">
        <div className="max-w-3xl mx-auto px-6">
          <h1 className="font-display text-4xl font-bold mb-8">Cookie Policy</h1>
          <div className="prose prose-lg max-w-none">
            <p className="text-oreva-ink/60">Last updated: May 2024</p>
            <h2 className="font-display text-2xl font-bold mt-8 mb-4">What Are Cookies</h2>
            <p className="text-oreva-ink/70 leading-relaxed">Cookies are small text files stored on your device when you visit websites. They help us provide and improve our services.</p>
            <h2 className="font-display text-2xl font-bold mt-8 mb-4">How We Use Cookies</h2>
            <p className="text-oreva-ink/70 leading-relaxed"><strong>Essential cookies:</strong> Required for platform functionality (authentication, security).<br/><strong>Analytics cookies:</strong> Help us understand how visitors interact with our site.<br/><strong>Preference cookies:</strong> Remember your settings and choices.</p>
            <h2 className="font-display text-2xl font-bold mt-8 mb-4">Managing Cookies</h2>
            <p className="text-oreva-ink/70 leading-relaxed">You can disable cookies through your browser settings. Note that disabling essential cookies may affect platform functionality.</p>
          </div>
        </div>
      </section>
      <MarketingFooter />
    </div>
  );
}