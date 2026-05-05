import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, User, ArrowRight } from 'lucide-react';
import MarketingNav from '@/components/marketing/nav';
import MarketingFooter from '@/components/marketing/footer';
import { blogPosts } from '@/lib/static-data';

export default function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>();
  const post = blogPosts.find((p) => p.slug === slug);
  const related = blogPosts.filter(p => p.category === post?.category && p.slug !== slug).slice(0, 3);

  if (!post) {
    return (
      <div className="min-h-screen bg-oreva-paper flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-display text-4xl font-bold mb-4">Post not found</h1>
          <Link to="/blog" className="text-oreva-violet hover:underline">View all posts</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-oreva-paper">
      <MarketingNav />
      <article className="pt-32 pb-20">
        <div className="max-w-3xl mx-auto px-6">
          <Link to="/blog" className="inline-flex items-center gap-2 text-oreva-ink/50 hover:text-oreva-violet text-sm mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4" /> All posts
          </Link>
          <span className="inline-block text-xs font-semibold px-3 py-1 bg-oreva-violet/10 text-oreva-violet rounded-full mb-4">{post.category}</span>
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-6">{post.title}</h1>
          <div className="flex items-center gap-4 text-sm text-oreva-ink/50 mb-10">
            <span className="flex items-center gap-1"><User className="w-4 h-4" />{post.author}</span>
            <span className="flex items-center gap-1"><Calendar className="w-4 h-4" />{post.date}</span>
            <span className="flex items-center gap-1"><Clock className="w-4 h-4" />{post.readTime}</span>
          </div>
          <div className="h-64 rounded-2xl bg-gradient-to-br from-oreva-violet/20 to-oreva-magenta/20 mb-10" />
          <div className="prose prose-lg max-w-none">
            <p className="text-xl text-oreva-ink/70 leading-relaxed mb-8">{post.excerpt}</p>
            <p className="leading-relaxed text-oreva-ink/80">This is a detailed article about {post.title.toLowerCase()}. In production, this would contain the full MDX-rendered content with images, code blocks, and rich media. The content is written in Oreva's voice: confident, modern, fast, and slightly cheeky.</p>
            <h2 className="text-2xl font-bold mt-10 mb-4">Key takeaways</h2>
            <ul className="space-y-2">
              <li>Data-driven insights backed by real campaign performance</li>
              <li>Actionable frameworks you can apply immediately</li>
              <li>Examples from brands like Zepto, Boat, and Mamaearth</li>
            </ul>
            <h2 className="text-2xl font-bold mt-10 mb-4">The Oreva perspective</h2>
            <p className="leading-relaxed text-oreva-ink/80">We built Oreva because we lived this problem. Late payouts, ghosting brands, contract chaos — it doesn't have to be this way. Our platform fixes the plumbing so creators can create and brands can scale.</p>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="py-16 bg-oreva-surface">
          <div className="max-w-3xl mx-auto px-6">
            <h3 className="font-display text-2xl font-bold mb-8">Related posts</h3>
            <div className="space-y-4">
              {related.map(r => (
                <Link key={r.slug} to={`/blog/${r.slug}`} className="flex items-center justify-between p-4 rounded-xl bg-white border border-oreva-ink/5 hover:border-oreva-violet/30 transition-colors group">
                  <div>
                    <p className="font-medium group-hover:text-oreva-violet transition-colors">{r.title}</p>
                    <p className="text-xs text-oreva-ink/40">{r.author} · {r.readTime}</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-oreva-ink/20 group-hover:text-oreva-violet group-hover:translate-x-1 transition-all" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
      <MarketingFooter />
    </div>
  );
}
