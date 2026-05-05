import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, Briefcase, FolderKanban, MessageSquare, CreditCard,
  FileText, Calendar, Settings, Bell, Search, Menu, X, ChevronRight,
  Users, TicketCheck, BarChart3, Shield, LogOut, Star, Wallet,
  CheckSquare, UserCircle, BookOpen, Megaphone,
  Store, Zap, HeartHandshake
} from 'lucide-react';

const portalConfigs: Record<string, { label: string; icon: any; items: { label: string; href: string; icon: any }[] }> = {
  client: {
    label: 'Brand Portal',
    icon: Store,
    items: [
      { label: 'Dashboard', href: '/client/dashboard', icon: LayoutDashboard },
      { label: 'Creators', href: '/client/creators', icon: Users },
      { label: 'Briefs', href: '/client/briefs', icon: Briefcase },
      { label: 'Projects', href: '/client/projects', icon: FolderKanban },
      { label: 'Messages', href: '/client/messages', icon: MessageSquare },
      { label: 'Tickets', href: '/client/tickets', icon: TicketCheck },
      { label: 'Billing', href: '/client/billing', icon: CreditCard },
      { label: 'Documents', href: '/client/documents', icon: FileText },
      { label: 'Calendar', href: '/client/calendar', icon: Calendar },
      { label: 'Reports', href: '/client/reports', icon: BarChart3 },
      { label: 'Team', href: '/client/team', icon: Users },
      { label: 'Settings', href: '/client/settings', icon: Settings },
    ],
  },
  creator: {
    label: 'Creator Portal',
    icon: Star,
    items: [
      { label: 'Dashboard', href: '/creator/dashboard', icon: LayoutDashboard },
      { label: 'Opportunities', href: '/creator/opportunities', icon: Megaphone },
      { label: 'Contracts', href: '/creator/contracts', icon: FileText },
      { label: 'Deliverables', href: '/creator/deliverables', icon: CheckSquare },
      { label: 'Payouts', href: '/creator/payouts', icon: Wallet },
      { label: 'Messages', href: '/creator/messages', icon: MessageSquare },
      { label: 'Calendar', href: '/creator/calendar', icon: Calendar },
      { label: 'Profile', href: '/creator/profile', icon: UserCircle },
      { label: 'Reviews', href: '/creator/reviews', icon: HeartHandshake },
      { label: 'Settings', href: '/creator/settings', icon: Settings },
    ],
  },
  admin: {
    label: 'Admin Console',
    icon: Shield,
    items: [
      { label: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
      { label: 'Businesses', href: '/admin/businesses', icon: Store },
      { label: 'Creators', href: '/admin/creators', icon: Star },
      { label: 'Contracts', href: '/admin/contracts', icon: FileText },
      { label: 'Projects', href: '/admin/projects', icon: FolderKanban },
      { label: 'Tickets', href: '/admin/tickets', icon: TicketCheck },
      { label: 'Payments', href: '/admin/payments', icon: CreditCard },
      { label: 'Payouts', href: '/admin/payouts', icon: Wallet },
      { label: 'Services', href: '/admin/services', icon: Zap },
      { label: 'Partners', href: '/admin/partners', icon: HeartHandshake },
      { label: 'Knowledge', href: '/admin/knowledge', icon: BookOpen },
      { label: 'Blog', href: '/admin/blog', icon: Megaphone },
      { label: 'Careers', href: '/admin/careers', icon: Users },
      { label: 'Audit', href: '/admin/audit', icon: Shield },
      { label: 'Feature Flags', href: '/admin/feature-flags', icon: Zap },
      { label: 'Settings', href: '/admin/settings', icon: Settings },
    ],
  },
};

export default function PortalLayout({ children, portal }: { children: React.ReactNode; portal: string }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const config = portalConfigs[portal];

  return (
    <div className="min-h-screen bg-oreva-surface flex">
      <aside className="hidden lg:flex w-64 flex-col bg-oreva-ink text-white/70 fixed inset-y-0 left-0 z-40">
        <div className="p-6 flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-oreva-violet to-oreva-magenta flex items-center justify-center text-white font-bold text-sm">O</div>
          <div>
            <p className="font-display font-semibold text-white text-sm">Oreva</p>
            <p className="text-xs text-white/40">{config.label}</p>
          </div>
        </div>
        <nav className="flex-1 px-4 space-y-1 overflow-y-auto">
          {config.items.map((item) => {
            const active = location.pathname === item.href;
            return (
              <Link key={item.href} to={item.href} className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${active ? 'bg-white/10 text-white' : 'hover:bg-white/5 hover:text-white/90'}`}>
                <item.icon className="w-4 h-4" />
                <span>{item.label}</span>
                {active && <ChevronRight className="w-4 h-4 ml-auto" />}
              </Link>
            );
          })}
        </nav>
        <div className="p-4 border-t border-white/10">
          <div className="flex items-center gap-3 px-3 py-2">
            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=User" alt="User" className="w-8 h-8 rounded-full bg-white/10" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">Demo User</p>
              <p className="text-xs text-white/40 truncate">demo@oreva.com</p>
            </div>
            <Link to="/login" className="text-white/40 hover:text-white"><LogOut className="w-4 h-4" /></Link>
          </div>
        </div>
      </aside>

      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSidebarOpen(false)} className="fixed inset-0 bg-black/50 z-40 lg:hidden" />
            <motion.aside initial={{ x: -256 }} animate={{ x: 0 }} exit={{ x: -256 }} className="fixed inset-y-0 left-0 w-64 bg-oreva-ink text-white/70 z-50 lg:hidden flex flex-col">
              <div className="p-6 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-oreva-violet to-oreva-magenta flex items-center justify-center text-white font-bold text-sm">O</div>
                  <p className="font-display font-semibold text-white text-sm">Oreva</p>
                </div>
                <button onClick={() => setSidebarOpen(false)}><X className="w-5 h-5" /></button>
              </div>
              <nav className="flex-1 px-4 space-y-1 overflow-y-auto">
                {config.items.map((item) => (
                  <Link key={item.href} to={item.href} onClick={() => setSidebarOpen(false)} className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm hover:bg-white/5">
                    <item.icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </Link>
                ))}
              </nav>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <div className="flex-1 lg:ml-64">
        <header className="sticky top-0 z-30 bg-oreva-surface/80 backdrop-blur-lg border-b border-oreva-ink/5">
          <div className="flex items-center justify-between px-6 py-3">
            <div className="flex items-center gap-3">
              <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 hover:bg-oreva-ink/5 rounded-lg">
                <Menu className="w-5 h-5" />
              </button>
              <div className="hidden md:flex items-center gap-2 px-3 py-2 bg-white rounded-lg border border-oreva-ink/5 w-64">
                <Search className="w-4 h-4 text-oreva-ink/30" />
                <input type="text" placeholder="Search..." className="text-sm bg-transparent outline-none w-full placeholder:text-oreva-ink/30" />
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button className="relative p-2 hover:bg-white rounded-lg transition-colors">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-oreva-magenta rounded-full" />
              </button>
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=User" alt="User" className="w-8 h-8 rounded-full bg-oreva-ink/5" />
            </div>
          </div>
        </header>
        <main className="p-6">{children}</main>
      </div>
    </div>
  );
}
