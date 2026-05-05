import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, MapPin, Phone, CheckCircle2 } from 'lucide-react';
import MarketingNav from '@/components/marketing/nav';
import MarketingFooter from '@/components/marketing/footer';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="min-h-screen bg-oreva-paper">
      <MarketingNav />
      <section className="pt-32 pb-20 bg-mesh relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="font-display text-5xl md:text-6xl font-bold text-white mb-6">Contact us</motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-xl text-white/60 max-w-xl">Have a question? Want to partner? We'd love to hear from you.</motion.p>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16">
          <div>
            <h2 className="font-display text-3xl font-bold mb-8">Get in touch</h2>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-oreva-violet/10 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-oreva-violet" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Email</h3>
                  <p className="text-oreva-ink/60">hello@oreva.com</p>
                  <p className="text-oreva-ink/60">support@oreva.com</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-oreva-violet/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-oreva-violet" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Phone</h3>
                  <p className="text-oreva-ink/60">+91 22 1234 5678</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-oreva-violet/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-oreva-violet" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Office</h3>
                  <p className="text-oreva-ink/60">WeWork Chromium, Jogeshwari</p>
                  <p className="text-oreva-ink/60">Mumbai, Maharashtra 400102</p>
                </div>
              </div>
            </div>
          </div>

          <div className="p-8 rounded-2xl bg-white border border-oreva-ink/5">
            {submitted ? (
              <div className="text-center py-12">
                <CheckCircle2 className="w-12 h-12 text-oreva-violet mx-auto mb-4" />
                <h3 className="font-display text-2xl font-bold mb-2">Message sent!</h3>
                <p className="text-oreva-ink/60">We'll get back to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">First name</label>
                    <input type="text" className="w-full px-4 py-3 rounded-xl border border-oreva-ink/10 focus:border-oreva-violet focus:outline-none" placeholder="Vikram" required />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Last name</label>
                    <input type="text" className="w-full px-4 py-3 rounded-xl border border-oreva-ink/10 focus:border-oreva-violet focus:outline-none" placeholder="Sharma" required />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Email</label>
                  <input type="email" className="w-full px-4 py-3 rounded-xl border border-oreva-ink/10 focus:border-oreva-violet focus:outline-none" placeholder="vikram@company.com" required />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Company</label>
                  <input type="text" className="w-full px-4 py-3 rounded-xl border border-oreva-ink/10 focus:border-oreva-violet focus:outline-none" placeholder="Acme Inc" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Message</label>
                  <textarea rows={4} className="w-full px-4 py-3 rounded-xl border border-oreva-ink/10 focus:border-oreva-violet focus:outline-none" placeholder="Tell us about your project..." required />
                </div>
                <button type="submit" className="w-full py-4 bg-oreva-violet text-white font-semibold rounded-full hover:bg-oreva-violet/90 transition-colors flex items-center justify-center gap-2">
                  <Send className="w-4 h-4" /> Send message
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
      <MarketingFooter />
    </div>
  );
}
