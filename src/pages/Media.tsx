import { motion } from 'framer-motion';
import AnimatedLogo from '../components/AnimatedLogo';

export default function Media() {
  return (
    <main className="flex-grow pt-32 pb-20 px-6 bg-background-light dark:bg-background-dark min-h-screen">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="mb-8">
            <AnimatedLogo />
          </div>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-6">
            <span className="material-symbols-outlined text-sm" style={{ fontFamily: 'Material Symbols Outlined' }}>newspaper</span>
            News & Updates
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-6">
            Press & <span className="text-primary italic">Media</span>
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 mb-16 max-w-2xl">
            Stay updated with the latest announcements, press releases, and milestones from NAAAS Holding Venture BD LTD.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { title: 'NAAAS Announces New Eco-Resort in Sylhet', category: 'Press Release', date: 'March 12, 2026', img: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80' },
            { title: 'Logistics Division Expands Fleet with 100 EVs', category: 'Company News', date: 'February 28, 2026', img: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80' },
            { title: 'Q1 2026 Financial Results Exceed Expectations', category: 'Investor Relations', date: 'February 15, 2026', img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80' },
            { title: 'Medical Tech Partnership with Global Pharma', category: 'Partnerships', date: 'January 30, 2026', img: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=800&q=80' },
            { title: 'Awarded "Best Sustainable Developer 2025"', category: 'Awards', date: 'December 10, 2025', img: 'https://images.unsplash.com/photo-1541888086225-f6740f9e8124?auto=format&fit=crop&w=800&q=80' },
            { title: 'New Agricultural Tech Initiative Launched', category: 'Innovation', date: 'November 22, 2025', img: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=800&q=80' },
          ].map((item, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="rounded-3xl overflow-hidden bg-white dark:bg-slate-900 border border-primary/10 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5 transition-all group flex flex-col"
            >
              <div className="h-48 overflow-hidden relative">
                <img src={item.img} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-xs font-bold text-primary bg-primary/10 px-3 py-1 rounded-full">{item.category}</span>
                  <span className="text-xs text-slate-500">{item.date}</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex-grow">{item.title}</h3>
                <button className="inline-flex items-center gap-2 text-primary font-bold hover:gap-3 transition-all">
                  Read Article <span className="material-symbols-outlined text-sm" style={{ fontFamily: 'Material Symbols Outlined' }}>arrow_forward</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
}
