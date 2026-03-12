import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function Register() {
  return (
    <main className="flex-grow flex min-h-screen bg-background-light dark:bg-background-dark">
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 pt-24 pb-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          <div className="mb-10">
            <Link to="/" className="inline-block mb-8">
              <span className="material-symbols-outlined text-slate-400 hover:text-primary transition-colors">arrow_back</span>
            </Link>
            <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white mb-2">Create Account</h1>
            <p className="text-slate-600 dark:text-slate-400">Join the NAAAS Investor Portal.</p>
          </div>

          <form className="space-y-5">
            <div>
              <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Full Name</label>
              <input 
                type="text" 
                className="w-full px-5 py-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all" 
                placeholder="John Doe" 
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Email Address</label>
              <input 
                type="email" 
                className="w-full px-5 py-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all" 
                placeholder="you@example.com" 
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Password</label>
              <input 
                type="password" 
                className="w-full px-5 py-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all" 
                placeholder="••••••••" 
              />
            </div>
            <button type="button" className="w-full py-4 bg-primary text-white rounded-xl font-bold hover:bg-primary/90 transition-colors mt-8 shadow-lg shadow-primary/20">
              Create Account
            </button>
          </form>

          <p className="mt-8 text-center text-slate-600 dark:text-slate-400">
            Already have an account? <Link to="/login" className="text-primary font-bold hover:underline">Sign in</Link>
          </p>
        </motion.div>
      </div>

      <div className="hidden lg:block w-1/2 bg-slate-900 relative overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&w=1200&q=80" 
          className="absolute inset-0 w-full h-full object-cover opacity-40" 
          alt="Luxury Event"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent"></div>
        <div className="absolute inset-0 flex items-center justify-center p-16">
          <div className="max-w-lg text-center">
            <h2 className="text-5xl font-extrabold text-white leading-tight mb-6">
              Join the <span className="text-primary italic">Legacy.</span>
            </h2>
            <p className="text-xl text-slate-300">
              Partner with Bangladesh's most visionary eco-luxury conglomerate.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
