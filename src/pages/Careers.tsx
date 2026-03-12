import { motion } from 'framer-motion';
import AnimatedLogo from '../components/AnimatedLogo';

export default function Careers() {
  return (
    <main className="flex-grow pt-32 pb-20 px-6 bg-background-light dark:bg-background-dark min-h-screen">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <div className="mb-8">
            <AnimatedLogo />
          </div>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-6">
            <span className="material-symbols-outlined text-sm" style={{ fontFamily: 'Material Symbols Outlined' }}>work</span>
            Careers
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-6">
            Join the <span className="text-primary italic">Future</span>
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400">
            Build a legacy with Bangladesh's fastest-growing eco-luxury conglomerate. We are looking for visionaries, creators, and leaders.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-24">
          <div className="lg:col-span-1 space-y-8">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Why NAAAS?</h2>
            {[
              { title: 'Innovation First', desc: 'Work with cutting-edge tech and sustainable practices.' },
              { title: 'Global Impact', desc: 'Projects that shape the future of Bangladesh and beyond.' },
              { title: 'Premium Culture', desc: 'An environment that rewards excellence and creativity.' }
            ].map((perk, i) => (
              <div key={i} className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-primary" style={{ fontFamily: 'Material Symbols Outlined' }}>check</span>
                </div>
                <div>
                  <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-1">{perk.title}</h4>
                  <p className="text-slate-600 dark:text-slate-400">{perk.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-2 space-y-6">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-8">Open Positions</h2>
            {[
              { title: 'Senior Architect', dept: 'Real Estate', loc: 'Sylhet, BD', type: 'Full Time' },
              { title: 'Investment Advisor', dept: 'NRB Relations', loc: 'London, UK', type: 'Full Time' },
              { title: 'Project Manager', dept: 'Logistics', loc: 'Dhaka, BD', type: 'Contract' },
              { title: 'Marketing Director', dept: 'Events & Media', loc: 'Sylhet, BD', type: 'Full Time' },
            ].map((job, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-primary/10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 hover:border-primary/50 hover:shadow-lg transition-all"
              >
                <div>
                  <div className="text-sm font-bold text-primary mb-2">{job.dept}</div>
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">{job.title}</h3>
                  <div className="flex items-center gap-4 text-slate-500 text-sm">
                    <span className="flex items-center gap-1"><span className="material-symbols-outlined text-sm">location_on</span> {job.loc}</span>
                    <span className="flex items-center gap-1"><span className="material-symbols-outlined text-sm">schedule</span> {job.type}</span>
                  </div>
                </div>
                <button className="w-full md:w-auto px-8 py-3 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white rounded-full font-bold hover:bg-primary hover:text-white transition-colors">
                  Apply Now
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
