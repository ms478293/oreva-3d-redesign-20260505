import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Eye, EyeOff } from 'lucide-react';

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen bg-mesh flex items-center justify-center p-6">
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md relative z-10">
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-oreva-violet to-oreva-magenta flex items-center justify-center text-white font-bold text-xl mx-auto mb-4">O</div>
          <h1 className="font-display text-3xl font-bold text-white">Welcome back</h1>
          <p className="text-white/60 mt-2">Log in to your Oreva account</p>
        </div>

        <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-8">
          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label className="block text-sm font-medium text-white/80 mb-1">Email</label>
              <input type="email" className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 focus:border-oreva-violet focus:outline-none" placeholder="you@company.com" />
            </div>
            <div>
              <label className="block text-sm font-medium text-white/80 mb-1">Password</label>
              <div className="relative">
                <input type={showPassword ? 'text' : 'password'} className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 focus:border-oreva-violet focus:outline-none pr-12" placeholder="••••••••" />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white/60">
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-white/60">
                <input type="checkbox" className="rounded" /> Remember me
              </label>
              <Link to="/forgot-password" className="text-oreva-violet hover:underline">Forgot password?</Link>
            </div>
            <button type="submit" className="w-full py-3 bg-white text-oreva-ink font-semibold rounded-full hover:bg-white/90 transition-colors flex items-center justify-center gap-2">
              Log in <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-white/10 text-center">
            <p className="text-sm text-white/60">Demo accounts:</p>
            <div className="mt-2 space-y-1 text-xs text-white/40">
              <p>owner@oreva.demo / oreva-demo-2024</p>
              <p>brand@zepto.demo / oreva-demo-2024</p>
              <p>creator@aanya.demo / oreva-demo-2024</p>
            </div>
          </div>
        </div>

        <p className="text-center text-sm text-white/60 mt-6">
          Don't have an account? <Link to="/signup" className="text-white hover:underline">Sign up</Link>
        </p>
      </motion.div>
    </div>
  );
}
