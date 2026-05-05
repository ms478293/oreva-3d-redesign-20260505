export const navLinks = [
  { label: 'For Businesses', href: '/for-businesses' },
  { label: 'For Creators', href: '/for-creators' },
  { label: 'Services', href: '/services' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Blog', href: '/blog' },
];

export const footerLinks = {
  product: [
    { label: 'For Businesses', href: '/for-businesses' },
    { label: 'For Creators', href: '/for-creators' },
    { label: 'Services', href: '/services' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'Case Studies', href: '/case-studies' },
  ],
  company: [
    { label: 'About', href: '/about' },
    { label: 'Careers', href: '/careers' },
    { label: 'Blog', href: '/blog' },
    { label: 'Contact', href: '/contact' },
  ],
  resources: [
    { label: 'Help Center', href: '/help' },
    { label: 'API Docs', href: '/api-docs' },
    { label: 'Status', href: '/status' },
  ],
  legal: [
    { label: 'Terms', href: '/legal/terms' },
    { label: 'Privacy', href: '/legal/privacy' },
    { label: 'DPA', href: '/legal/dpa' },
    { label: 'Cookies', href: '/legal/cookies' },
  ],
};

export const services = [
  { slug: 'marketing', name: 'Influencer Marketing', headline: 'Creator-led growth at scale', description: 'End-to-end influencer marketing from strategy to execution. We source, vet, contract, and manage creators so you get polished deliverables on time.', tier: 'A', features: ['Creator sourcing & vetting', 'Campaign strategy', 'Content review & approval', 'Performance analytics', 'Rights management'], startingPrice: 50000 },
  { slug: 'sales', name: 'Sales Operations', headline: 'Pipeline velocity, solved', description: 'Build and optimize your entire sales motion from lead gen to closed-won with dedicated SDRs and sales ops.', tier: 'B', features: ['SDR as a Service', 'CRM setup & hygiene', 'Sales enablement content', 'Forecasting & reporting', 'Commission automation'], startingPrice: 75000 },
  { slug: 'automation', name: 'Workflow Automation', headline: 'Eliminate busywork', description: 'Connect your stack and automate repetitive workflows across marketing, sales, and ops.', tier: 'B', features: ['Zapier / Make / n8n', 'Custom API integrations', 'CRM automation', 'Report automation', 'AI agent workflows'], startingPrice: 40000 },
  { slug: 'web-development', name: 'Web Development', headline: 'Ship fast, scale faster', description: 'Custom Next.js and full-stack web applications with performance budgets and accessibility baked in.', tier: 'B', features: ['Next.js 15 + App Router', 'Design system integration', 'CMS & e-commerce', 'Performance optimization', 'A/B testing infra'], startingPrice: 100000 },
  { slug: 'software', name: 'Custom Software', headline: 'Engineering teams on demand', description: 'Full-stack engineering squads for product builds, legacy modernization, and platform engineering.', tier: 'B', features: ['Dedicated sprint teams', 'Frontend + Backend + DevOps', 'QA & testing', 'CI/CD pipelines', 'Architecture review'], startingPrice: 150000 },
  { slug: 'security', name: 'Cybersecurity', headline: 'Sleep soundly', description: 'Security audits, compliance (SOC2, ISO27001), penetration testing, and ongoing monitoring.', tier: 'B', features: ['Security audit', 'Penetration testing', 'Compliance prep', 'Cloud hardening', 'Incident response'], startingPrice: 80000 },
  { slug: 'finance', name: 'Finance & Accounting', headline: 'Books that balance themselves', description: 'Full-stack finance operations from bookkeeping to CFO-level insights and fundraising support.', tier: 'B', features: ['Bookkeeping & reconciliation', 'GST / TDS compliance', 'Financial modeling', 'Investor reporting', 'Payroll & reimbursements'], startingPrice: 30000 },
  { slug: 'legal', name: 'Legal Services', headline: 'Contracts that never sleep', description: 'On-demand legal for contracts, IP, disputes, and regulatory matters with fast turnarounds.', tier: 'B', features: ['Contract drafting & review', 'IP registration', 'Compliance advisory', 'Dispute resolution', 'ESOP management'], startingPrice: 35000 },
  { slug: 'customer-service', name: 'Customer Support', headline: 'Delight at every touchpoint', description: 'Omnichannel support operations with trained agents, playbooks, and quality assurance.', tier: 'B', features: ['Email / Chat / Voice', 'Help center management', 'Quality assurance', 'CSAT & NPS tracking', 'Escalation workflows'], startingPrice: 25000 },
  { slug: 'branding', name: 'Brand Strategy', headline: 'Stand out, stay remembered', description: 'Brand positioning, visual identity, and brand architecture that scales across markets.', tier: 'B', features: ['Brand positioning', 'Visual identity', 'Brand guidelines', 'Messaging framework', 'Naming & architecture'], startingPrice: 120000 },
  { slug: 'content-production', name: 'Content Production', headline: 'Studio-grade content, scaled', description: 'Photo, video, copy, and creative production with fast turnaround and brand consistency.', tier: 'A', features: ['Photo & video shoots', 'UGC curation', 'Copywriting', 'Social media assets', 'Editorial content'], startingPrice: 45000 },
  { slug: 'growth', name: 'Growth Experiments', headline: 'Test fast, learn faster', description: 'Structured growth experimentation across channels with rigorous measurement and iteration.', tier: 'B', features: ['Experiment design', 'A/B testing', 'Landing page optimization', 'Channel testing', 'Growth modeling'], startingPrice: 60000 },
];

export const businesses = [
  { id: 'bus-zepto', companyName: 'Zepto', industry: 'Quick Commerce', logo: 'Z' },
  { id: 'bus-blinkit', companyName: 'Blinkit', industry: 'Quick Commerce', logo: 'B' },
  { id: 'bus-boat', companyName: 'Boat Lifestyle', industry: 'Consumer Electronics', logo: 'BL' },
  { id: 'bus-mamaearth', companyName: 'Mamaearth', industry: 'Personal Care', logo: 'M' },
  { id: 'bus-sleepyowl', companyName: 'Sleepy Owl Coffee', industry: 'Food & Beverage', logo: 'SO' },
  { id: 'bus-beardo', companyName: 'Beardo', industry: "Men's Grooming", logo: 'BE' },
  { id: 'bus-wholetruth', companyName: 'The Whole Truth', industry: 'Food & Beverage', logo: 'WT' },
  { id: 'bus-wakefit', companyName: 'Wakefit', industry: 'Home & Furniture', logo: 'W' },
  { id: 'bus-licious', companyName: 'Licious', industry: 'Food Tech', logo: 'L' },
  { id: 'bus-myglamm', companyName: 'MyGlamm', industry: 'Beauty', logo: 'MG' },
  { id: 'bus-sugar', companyName: 'SUGAR Cosmetics', industry: 'Beauty', logo: 'SC' },
  { id: 'bus-plum', companyName: 'Plum Goodness', industry: 'Beauty', logo: 'PG' },
  { id: 'bus-minimalist', companyName: 'Minimalist', industry: 'Beauty', logo: 'MI' },
  { id: 'bus-wow', companyName: 'WOW Skin Science', industry: 'Beauty', logo: 'WS' },
  { id: 'bus-stbotanica', companyName: 'St Botanica', industry: 'Beauty', logo: 'SB' },
];

export const creators = [
  { id: 'cre-1', handle: 'aanyastyle', name: 'Aanya Patel', niche: 'Fashion', followers: 850000, platform: 'Instagram', rating: 4.8, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Aanya' },
  { id: 'cre-2', handle: 'techwithraj', name: 'Raj Malhotra', niche: 'Tech', followers: 1200000, platform: 'YouTube', rating: 4.9, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Raj' },
  { id: 'cre-3', handle: 'foodiepriya', name: 'Priya Sharma', niche: 'Food', followers: 420000, platform: 'Instagram', rating: 4.7, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Priya' },
  { id: 'cre-4', handle: 'fitvikram', name: 'Vikram Singh', niche: 'Fitness', followers: 650000, platform: 'Instagram', rating: 4.6, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Vikram' },
  { id: 'cre-5', handle: 'mommyneha', name: 'Neha Gupta', niche: 'Parenting', followers: 380000, platform: 'YouTube', rating: 4.8, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Neha' },
  { id: 'cre-6', handle: 'wanderarjun', name: 'Arjun Mehta', niche: 'Travel', followers: 920000, platform: 'Instagram', rating: 4.9, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Arjun' },
  { id: 'cre-7', handle: 'gamerkrish', name: 'Krish Iyer', niche: 'Gaming', followers: 2100000, platform: 'YouTube', rating: 4.5, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Krish' },
  { id: 'cre-8', handle: 'financetalks', name: 'Sneha Rao', niche: 'Finance', followers: 540000, platform: 'Instagram', rating: 4.7, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sneha' },
];

export const blogPosts = [
  { slug: 'the-future-of-creator-economy-india', title: 'The Future of the Creator Economy in India', excerpt: 'Why 2024 is the inflection point for creator-led brands.', date: '2024-03-15', author: 'Vikram Sharma', category: 'Industry', readTime: '6 min' },
  { slug: 'ugc-vs-traditional-ads', title: 'UGC vs Traditional Ads: The Data', excerpt: 'We analyzed 500 campaigns. Here is what works.', date: '2024-03-10', author: 'Aanya Patel', category: 'Research', readTime: '8 min' },
  { slug: 'how-zepto-scaled-creator-program', title: 'How Zepto Scaled Their Creator Program 10x', excerpt: 'Inside the playbook that drove 10x growth in 6 months.', date: '2024-03-05', author: 'Rohan Gupta', category: 'Case Study', readTime: '5 min' },
  { slug: 'contract-types-explained', title: 'Project vs Retainer vs Full-Time: Explained', excerpt: 'Choosing the right contract structure for your brand.', date: '2024-02-28', author: 'Vikram Sharma', category: 'Guide', readTime: '4 min' },
  { slug: 'creator-roster-benefits', title: 'Why Top Creators Join the Oreva Roster', excerpt: 'Stable income, faster payments, and better brands.', date: '2024-02-20', author: 'Aanya Patel', category: 'Creators', readTime: '3 min' },
  { slug: 'payment-guarantee', title: 'Oreva Payment Guarantee: No More Late Payouts', excerpt: 'How we solved the biggest pain point in creator payments.', date: '2024-02-15', author: 'Vikram Sharma', category: 'Product', readTime: '4 min' },
  { slug: 'marketing-ops-outsourcing', title: 'When to Outsource Your Marketing Operations', excerpt: 'The decision framework for growth-stage brands.', date: '2024-02-10', author: 'Rohan Gupta', category: 'Strategy', readTime: '7 min' },
  { slug: 'creator-vetting-process', title: "Inside Oreva's Creator Vetting Process", excerpt: 'From 10,000 applicants to 200 vetted creators.', date: '2024-02-05', author: 'Aanya Patel', category: 'Operations', readTime: '5 min' },
  { slug: 'automation-for-creators', title: 'Automation Tools Every Creator Should Use', excerpt: 'Streamline your workflow and focus on content.', date: '2024-01-28', author: 'Aanya Patel', category: 'Tools', readTime: '4 min' },
  { slug: 'building-brand-kit', title: 'Building a Brand Kit That Creators Love', excerpt: 'The difference between good and great briefs.', date: '2024-01-20', author: 'Rohan Gupta', category: 'Guide', readTime: '5 min' },
  { slug: 'roi-of-influencer-marketing', title: 'Measuring ROI of Influencer Marketing', excerpt: 'Beyond vanity metrics: the attribution playbook.', date: '2024-01-15', author: 'Vikram Sharma', category: 'Analytics', readTime: '8 min' },
  { slug: 'oreva-security-practices', title: 'Security Practices at Oreva', excerpt: 'How we protect brand and creator data.', date: '2024-01-10', author: 'Vikram Sharma', category: 'Security', readTime: '4 min' },
];

export const caseStudies = [
  { slug: 'zepto-10x-growth', brand: 'Zepto', title: '10x Creator Program Growth in 6 Months', metric: '10x', metricLabel: 'Creator output', description: 'Zepto partnered with Oreva to scale from 20 to 200 active creators, driving 3M+ app installs through UGC.' },
  { slug: 'boat-product-launch', brand: 'Boat Lifestyle', title: 'Product Launch with Micro-Influencers', metric: '5.2M', metricLabel: 'Reach generated', description: 'A coordinated micro-influencer campaign for Boat\'s new earbuds line drove sell-out in 72 hours.' },
  { slug: 'mamaearth-ugc-scale', brand: 'Mamaearth', title: 'Scaling UGC for a New Skincare Line', metric: '2,400', metricLabel: 'UGC pieces created', description: 'Mamaearth needed authentic content at scale. Oreva delivered 2,400+ UGC assets in 90 days.' },
  { slug: 'sleepyowl-d2c', brand: 'Sleepy Owl', title: 'D2C Subscription Growth via Creators', metric: '340%', metricLabel: 'Subscription growth', description: 'Creator-led content drove a 340% increase in D2C coffee subscriptions over 6 months.' },
  { slug: 'wakefit-mattress-reviews', brand: 'Wakefit', title: 'Mattress Review Content at Scale', metric: '800+', metricLabel: 'Video reviews', description: 'Wakefit generated 800+ authentic mattress review videos through Oreva\'s creator network.' },
  { slug: 'myglamm-tutorials', brand: 'MyGlamm', title: 'Tutorial-First Creator Program', metric: '12M', metricLabel: 'Tutorial views', description: 'MyGlamm\'s tutorial program with Oreva reached 12M views and drove 45% of online sales.' },
  { slug: 'licious-recipe-content', brand: 'Licious', title: 'Recipe Content + Unboxing Videos', metric: '1.5M', metricLabel: 'Recipe saves', description: 'Licious built a recipe content engine with Oreva creators, generating 1.5M recipe saves.' },
  { slug: 'wholetruth-transparency', brand: 'The Whole Truth', title: 'Transparency-First Influencer Campaigns', metric: '98%', metricLabel: 'Positive sentiment', description: 'The Whole Truth\'s honesty-first approach, amplified by Oreva, achieved 98% positive sentiment.' },
];

export const jobPostings = [
  { slug: 'senior-account-manager', title: 'Senior Account Manager', department: 'Client Success', location: 'Mumbai', type: 'Full-time', salaryMin: 1800000, salaryMax: 2400000, description: 'Lead client relationships for top-tier brands.', requirements: ['5+ years in client services', 'Experience with influencer marketing', 'Strong project management skills'], responsibilities: ['Own a portfolio of 10-15 brand accounts', 'Drive upsell and expansion revenue', 'Build quarterly business reviews'], benefits: ['Health insurance', 'ESOPs', 'Flexible WFH'] },
  { slug: 'creator-scout', title: 'Creator Scout', department: 'Talent', location: 'Bangalore', type: 'Full-time', salaryMin: 800000, salaryMax: 1200000, description: 'Discover and onboard exceptional creators.', requirements: ['Deep understanding of social platforms', 'Eye for viral content', 'Relationship building'], responsibilities: ['Source 50+ new creators weekly', 'Run vetting interviews', 'Build niche talent pools'], benefits: ['Health insurance', 'Phone allowance', 'Travel budget'] },
  { slug: 'frontend-engineer', title: 'Frontend Engineer', department: 'Engineering', location: 'Remote', type: 'Full-time', salaryMin: 2000000, salaryMax: 3500000, description: 'Build the next generation of Oreva portals.', requirements: ['4+ years React/Next.js', 'TypeScript expert', 'Design system experience'], responsibilities: ['Lead the admin portal rebuild', 'Optimize Core Web Vitals', 'Mentor junior engineers'], benefits: ['Latest MacBook Pro', 'Learning budget', 'Remote-first'] },
  { slug: 'finance-ops-lead', title: 'Finance Operations Lead', department: 'Finance', location: 'Delhi', type: 'Full-time', salaryMin: 1500000, salaryMax: 2200000, description: 'Run the financial engine behind creator payouts.', requirements: ['CA or MBA Finance', 'Experience with high-volume transactions', 'Stripe/Razorpay knowledge'], responsibilities: ['Oversee monthly payout runs', 'Build financial forecasts', 'Manage auditor relationships'], benefits: ['Health insurance', 'Performance bonus', 'Stock options'] },
  { slug: 'content-strategist', title: 'Content Strategist', department: 'Marketing', location: 'Mumbai', type: 'Full-time', salaryMin: 1000000, salaryMax: 1600000, description: 'Tell the Oreva story across channels.', requirements: ['3+ years B2B content', 'SEO expertise', 'Portfolio of published work'], responsibilities: ['Own the blog and newsletter', 'Produce case studies', 'Manage social media'], benefits: ['Health insurance', 'Creative freedom', 'WFH flexibility'] },
  { slug: 'legal-counsel', title: 'Legal Counsel', department: 'Legal', location: 'Mumbai', type: 'Full-time', salaryMin: 2000000, salaryMax: 3000000, description: 'Navigate the legal landscape of creator contracts.', requirements: ['LLB + 4 years experience', 'Contract law expertise', 'Startup experience preferred'], responsibilities: ['Draft contract templates', 'Handle disputes', 'Advise on regulatory changes'], benefits: ['Health insurance', 'ESOPs', 'Professional development'] },
];

export const pricingPlans = {
  brand: [
    { name: 'Starter', monthly: 50000, annual: 450000, description: 'For brands testing creator marketing', features: ['5 creators/month', 'Basic analytics', 'Email support', 'Standard contracts'] },
    { name: 'Growth', monthly: 125000, annual: 1125000, description: 'For growth-stage brands scaling UGC', features: ['20 creators/month', 'Advanced analytics', 'Priority support', 'Dedicated AM', 'Custom briefs'], popular: true },
    { name: 'Enterprise', monthly: 300000, annual: 2700000, description: 'For large brands with complex needs', features: ['Unlimited creators', 'Custom integrations', '24/7 support', 'Strategy workshop', 'White-glove onboarding'] },
  ],
  creator: [
    { name: 'Free', monthly: 0, annual: 0, description: 'Apply to briefs and get paid', features: ['Apply to open briefs', 'Standard payout (50/50)', 'Basic profile', 'Community access'] },
    { name: 'Roster', monthly: 0, annual: 0, description: 'Join the Oreva roster for premium access', features: ['Roster placement', 'Faster payouts (7-day max)', 'Priority brief matching', 'Tax support', 'Portfolio page'], popular: true },
    { name: 'Premium Roster', monthly: 0, annual: 0, description: 'For elite creators with proven track record', features: ['100% advance option', 'Instant payouts', 'Dedicated AM', 'Brand introductions', 'Exclusive events'] },
  ],
};

export const teamMembers = [
  { name: 'Vikram Sharma', role: 'Founder & CEO', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Vikram' },
  { name: 'Aanya Patel', role: 'Co-founder & CCO', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Aanya' },
  { name: 'Rohan Gupta', role: 'Head of Strategy', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rohan' },
  { name: 'Priya Nair', role: 'Head of Operations', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Priya' },
  { name: 'Arjun Mehta', role: 'CTO', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Arjun' },
  { name: 'Sneha Rao', role: 'Head of Finance', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sneha' },
];

export const partners = Array.from({ length: 20 }, (_, i) => ({
  id: `partner-${i}`,
  name: ['LegalEase', 'SalesForce Partners', 'DesignStudio X', 'CodeCraft', 'FinEdge', 'GrowthRocket', 'FrameStory', 'PR Pulse', 'ShipEase', 'SupportZen', 'TechSecure', 'HR Hub', 'EventElite', 'ResearchWise', 'TranslatePro', 'PrintPerfect', 'InfluencerMap', 'CommunityCrafters', 'AffiliateAce', 'WebinarPro'][i],
  capability: ['Legal', 'Sales', 'Design', 'Dev', 'Finance', 'Marketing', 'Content', 'PR', 'Logistics', 'Support', 'Security', 'HR', 'Events', 'Research', 'Translation', 'Print', 'Influencer', 'Community', 'Affiliate', 'Webinar'][i],
}));
