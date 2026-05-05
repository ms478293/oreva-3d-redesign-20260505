import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Calendar, Clock, User } from 'lucide-react';
import MarketingNav from '@/components/marketing/nav';
import MarketingFooter from '@/components/marketing/footer';
import { blogPosts } from '@/lib/static-data';

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-oreva-paper">
      <MarketingNav />
      <section className="pt-32 pb-20 bg-mesh relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="font-display text-5xl md:text-6xl font-bold text-white mb-6">The Oreva Blog</motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-xl text-white/60 max-w-xl">Insights on creator marketing, operations, and growth-stage strategy.</motion.p>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, i) => (
              <motion.article key={post.slug} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="group">
                <Link to={`/blog/${post.slug}`} className="block">
                  <div className="h-56 rounded-2xl bg-oreva-surface mb-5 overflow-hidden relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-oreva-violet/20 to-oreva-magenta/20 group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute bottom-4 left-4">
                      <span className="text-xs font-medium px-2 py-1 bg-white/90 rounded-md">{post.category}</span>
                    </div>
                  </div>
                  <h3 className="font-semibold text-xl mb-2 group-hover:text-oreva-violet transition-colors">{post.title}</h3>
                  <p className="text-sm text-oreva-ink/60 mb-4 line-clamp-2">{post.excerpt}</p>
                  <div className="flex items-center gap-4 text-xs text-oreva-ink/40">
                    <span className="flex items-center gap-1"><User className="w-3 h-3" />{post.author}</span>
                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{post.date}</span>
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{post.readTime}</span>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
      <MarketingFooter />
    </div>
  );
}
