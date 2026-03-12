import { motion } from 'framer-motion';
import { ShieldCheck, FileText, RefreshCw, UserCheck, Video, ArrowRight, CheckCircle2 } from 'lucide-react';
import AnimatedLogo from '../components/AnimatedLogo';

export default function NRBInvestors() {
  return (
    <div className="bg-background-light dark:bg-background-dark transition-colors duration-500 min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
            alt="Sylhet Cityscape"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-slate-900/80 dark:bg-slate-950/90"></div>
        </div>
        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <AnimatedLogo />
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 bg-primary/20 text-primary px-4 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase mb-8 backdrop-blur-sm border border-primary/30"
          >
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
            Global Opportunities
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-white tracking-tight mb-6 leading-[1.1]"
          >
            Your Homeland Is Growing. <br />
            <span className="text-primary italic font-serif">Invest Before The World Catches On.</span>
          </motion.h1>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-2xl md:text-3xl font-bold text-slate-300 mb-8"
          >
            আপনার মাতৃভূমি এগিয়ে যাচ্ছে। বিনিয়োগ করুন আজই।
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-xl text-slate-400 mb-12 max-w-3xl mx-auto leading-relaxed"
          >
            Naaas Holding Venture BD Ltd gives NRB investors in the UK, USA, UAE, and Malaysia safe, legally transparent, high-yield entry into Sylhet's fastest-growing property market.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a
              href="#packages"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-primary text-white px-8 py-4 rounded-full font-bold hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20"
            >
              View Investment Packages <ArrowRight size={20} />
            </a>
            <a
              href="https://wa.me/+8801410761298?text=Hello%20Naaas%20Holding%2C%20I%20am%20interested%20in%20investing."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border-2 border-white/20 text-white px-8 py-4 rounded-full font-bold hover:bg-white/10 transition-colors backdrop-blur-sm"
            >
              WhatsApp Us Now
            </a>
          </motion.div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 py-6 overflow-x-auto transition-colors duration-500">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between gap-8 min-w-max text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
          <div className="flex items-center gap-3"><ShieldCheck className="text-primary w-5 h-5" /> RJSC Registered Company</div>
          <div className="flex items-center gap-3"><FileText className="text-primary w-5 h-5" /> Transparent Title Deeds</div>
          <div className="flex items-center gap-3"><RefreshCw className="text-primary w-5 h-5" /> Repatriation-Friendly Returns</div>
          <div className="flex items-center gap-3"><UserCheck className="text-primary w-5 h-5" /> Local Caretaker Service</div>
          <div className="flex items-center gap-3"><Video className="text-primary w-5 h-5" /> Live Property Video Tours</div>
        </div>
      </section>

      {/* 5-Step Remote Investment Process */}
      <section className="py-24 bg-slate-50 dark:bg-slate-900/50 transition-colors duration-500">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20 max-w-3xl mx-auto">
            <div className="text-primary font-bold text-xs tracking-widest uppercase mb-4">How It Works</div>
            <h2 className="text-3xl lg:text-5xl font-extrabold text-slate-900 dark:text-white mb-6">The 5-Step Remote Investment Process</h2>
            <p className="text-xl text-slate-600 dark:text-slate-400">Secure, transparent, and designed specifically for NRBs.</p>
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-start relative gap-12 md:gap-4">
            <div className="hidden md:block absolute top-10 left-0 w-full h-0.5 bg-slate-200 dark:bg-slate-800 -z-10"></div>
            {[
              { step: '01', title: 'Free Consultation', desc: 'Video Call' },
              { step: '02', title: 'Select Property', desc: 'Virtual Tour' },
              { step: '03', title: 'Legal Verification', desc: 'Our Lawyer + Your Lawyer' },
              { step: '04', title: 'Secure Transfer', desc: 'Bank Wire / bKash via Local Rep' },
              { step: '05', title: 'Earn Returns', desc: 'Rental Income or Capital Gain' },
            ].map((s, i) => (
              <div key={i} className="flex flex-col items-center text-center w-full md:w-1/5 relative group">
                <div className="w-20 h-20 bg-white dark:bg-slate-900 text-primary rounded-2xl flex items-center justify-center font-extrabold text-2xl mb-6 shadow-xl border border-slate-100 dark:border-slate-800 group-hover:bg-primary group-hover:text-white transition-colors duration-500">
                  {s.step}
                </div>
                <h3 className="font-bold text-slate-900 dark:text-white text-lg mb-2">{s.title}</h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Investment Packages */}
      <section id="packages" className="py-24 bg-white dark:bg-slate-900 transition-colors duration-500">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <div className="text-primary font-bold text-xs tracking-widest uppercase mb-4">Opportunities</div>
            <h2 className="text-3xl lg:text-5xl font-extrabold text-slate-900 dark:text-white mb-6">Investment Packages</h2>
            <p className="text-xl text-slate-600 dark:text-slate-400">Tailored opportunities for every investment goal.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'Entry', type: 'Land Plots', price: '৳25L - ৳50L', return: '12-15% Capital Gain', loc: 'Sylhet Outskirts' },
              { name: 'Growth', type: 'Residential Apartments', price: '৳50L - ৳1Cr', return: '6-8% Rental Yield', loc: 'Sylhet City Center' },
              { name: 'Premium', type: 'Commercial Units', price: '৳1Cr+', return: '8-12% Rental Yield', loc: 'Prime Commercial Zones' },
            ].map((pkg, i) => (
              <div key={i} className="bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 rounded-[2rem] p-10 hover:shadow-2xl hover:border-primary/30 transition-all duration-500 relative overflow-hidden group flex flex-col">
                <div className="absolute top-0 right-0 bg-primary text-white px-6 py-2 rounded-bl-2xl font-bold text-sm uppercase tracking-wider shadow-sm">
                  {pkg.name}
                </div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4 mt-4">{pkg.type}</h3>
                <div className="text-4xl font-black text-primary mb-8">{pkg.price}</div>
                
                <ul className="space-y-4 mb-10 flex-1">
                  <li className="flex items-center gap-3 text-slate-600 dark:text-slate-400">
                    <div className="bg-primary/10 p-1.5 rounded-lg">
                      <CheckCircle2 className="text-primary w-5 h-5" />
                    </div>
                    Est. Return: {pkg.return}
                  </li>
                  <li className="flex items-center gap-3 text-slate-600 dark:text-slate-400">
                    <div className="bg-primary/10 p-1.5 rounded-lg">
                      <CheckCircle2 className="text-primary w-5 h-5" />
                    </div>
                    Location: {pkg.loc}
                  </li>
                </ul>

                <a
                  href={`https://wa.me/+8801410761298?text=I%20am%20interested%20in%20the%20${pkg.name}%20Package`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full text-center bg-slate-900 dark:bg-white text-white dark:text-slate-900 py-4 rounded-xl font-bold hover:bg-primary dark:hover:bg-primary hover:text-white transition-colors mt-auto"
                >
                  Get Details
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
