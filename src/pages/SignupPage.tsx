import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Eye, EyeOff, Building2, Camera } from 'lucide-react';

export default function SignupPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState<'brand' | 'creator'>('brand');

  return (
    <div className="min-h-screen bg-mesh flex items-center justify-center p-6">
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-lg relative z-10">
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-oreva-violet to-oreva-magenta flex items-center justify-center text-white font-bold text-xl mx-auto mb-4">O</div>
          <h1 className="font-display text-3xl font-bold text-white">Create your account</h1>
          <p className="text-white/60 mt-2">Join 500+ brands and 10,000+ creators</p>
        </div>

        <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-8">
          <div className="flex gap-3 mb-6">
            <button onClick={() => setRole('brand')} className={`flex-1 py-3 rounded-xl font-medium text-sm flex items-center justify-center gap-2 transition-colors ${role === 'brand' ? 'bg-white text-oreva-ink' : 'bg-white/5 text-white/60 hover:bg-white/10'}`}>
              <Building2 className="w-4 h-4" /> Brand
            </button>
            <button onClick={() => setRole('creator')} className={`flex-1 py-3 rounded-xl font-medium text-sm flex items-center justify-center gap-2 transition-colors ${role === 'creator' ? 'bg-white text-oreva-ink' : 'bg-white/5 text-white/60 hover:bg-white/10'}`}>
              <Camera className="w-4 h-4" /> Creator
            </button>
          </div>

          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-white/80 mb-1">First name</label>
                <input type="text" className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 focus:border-oreva-violet focus:outline-none" placeholder="Vikram" />
              </div>
              <div>
                <label className="block text-sm font-medium text-white/80 mb-1">Last name</label>
                <input type="text" className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 focus:border-oreva-violet focus:outline-none" placeholder="Sharma" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-white/80 mb-1">Email</label>
              <input type="email" className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 focus:border-oreva-violet focus:outline-none" placeholder="you@company.com" />
            </div>
            {role === 'brand' && (
              <div>
                <label className="block text-sm font-medium text-white/80 mb-1">Company name</label>
                <input type="text" className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 focus:border-oreva-violet focus:outline-none" placeholder="Acme Inc" />
              </div>
            )}
            {role === 'creator' && (
              <div>
                <label className="block text-sm font-medium text-white/80 mb-1">Creator handle</label>
                <input type="text" className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 focus:border-oreva-violet focus:outline-none" placeholder="@yourhandle" />
              </div>
            )}
            <div>
              <label className="block text-sm font-medium text-white/80 mb-1">Password</label>
              <div className="relative">
                <input type={showPassword ? 'text' : 'password'} className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 focus:border-oreva-violet focus:outline-none pr-12" placeholder="Min 8 characters" />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white/60">
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>
            <button type="submit" className="w-full py-3 bg-white text-oreva-ink font-semibold rounded-full hover:bg-white/90 transition-colors flex items-center justify-center gap-2">
              Create account <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>

        <p className="text-center text-sm text-white/60 mt-6">
          Already have an account? <Link to="/login" className="text-white hover:underline">Log in</Link>
        </p>
      </motion.div>
    </div>
  );
}
