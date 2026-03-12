import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { CheckCircle2, Globe, ChevronLeft, ChevronRight, Leaf, Zap, Users } from 'lucide-react';
import AnimatedLogo from '../components/AnimatedLogo';

export default function Home() {
  return (
    <div className="bg-background-light dark:bg-background-dark transition-colors duration-500">
      
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 pt-12 pb-24 lg:pt-20 lg:pb-32 flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
        <div className="flex-1 w-full">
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
            transition={{ delay: 0.1 }}
            className="inline-flex items-center gap-2 bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-primary"></span>
            Precision Concept
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-5xl lg:text-7xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-[1.1] mb-6"
          >
            Redefining <br/>
            <span className="text-primary italic font-serif">Excellence</span> <br/>
            Through <br/>
            Architecture.
          </motion.h1>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="border-l-4 border-primary pl-6 my-8"
          >
            <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed max-w-lg">
              At NAAAS Holding Venture BD LTD, we integrate sustainability into the core of our architectural and investment strategies, ensuring long-term value for our global partners.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap gap-4 mt-10"
          >
            <div className="flex items-center gap-3 bg-white dark:bg-slate-900 px-5 py-3 rounded-xl shadow-sm border border-slate-100 dark:border-slate-800">
              <CheckCircle2 className="text-primary w-5 h-5" />
              <div>
                <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Status</div>
                <div className="text-sm font-bold text-slate-900 dark:text-white">Verified Leadership</div>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-white dark:bg-slate-900 px-5 py-3 rounded-xl shadow-sm border border-slate-100 dark:border-slate-800">
              <Globe className="text-primary w-5 h-5" />
              <div>
                <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Impact</div>
                <div className="text-sm font-bold text-slate-900 dark:text-white">Global Stewardship</div>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="flex-1 w-full relative"
        >
          <div className="relative rounded-[2rem] overflow-hidden shadow-2xl aspect-[4/5] lg:aspect-auto lg:h-[700px]">
            <img 
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
              alt="Modern Architecture" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent flex items-end p-8 lg:p-12">
              <p className="text-white text-xl lg:text-2xl font-serif italic font-medium leading-relaxed">
                "Building a future-proof legacy through architectural precision."
              </p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Milestones Section */}
      <section className="py-24 bg-white dark:bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-white mb-4">Milestones of Excellence</h2>
            <p className="text-slate-600 dark:text-slate-400">A timeline of strategic growth and architectural landmarks that define our presence in the global market.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { year: '2018', title: 'The Inception', desc: 'Established as a precision-focused venture hub in BD, targeting sustainable architectural innovation.' },
              { year: '2020', title: 'Global Expansion', desc: 'Secured major partnerships across the Middle East and Europe, focusing on high-end commercial assets.' },
              { year: '2022', title: 'Eco-Pioneer Award', desc: 'Recognized for integrating Net-Zero standards across all holding portfolios and construction projects.' },
              { year: '2024', title: 'Venture BD LTD', desc: 'Launching the Precision Hub, inviting global investors to the next generation of holding assets.' }
            ].map((milestone, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-background-light dark:bg-slate-900 p-8 rounded-3xl shadow-sm border-t-4 border-primary hover:shadow-md transition-shadow"
              >
                <div className="text-4xl font-extrabold text-primary/20 mb-4">{milestone.year}</div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">{milestone.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed italic">{milestone.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Verified Leadership */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <h2 className="text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-white mb-2">Verified Leadership</h2>
            <p className="text-slate-600 dark:text-slate-400">Governance and precision-led management.</p>
          </div>
          <div className="flex gap-3">
            <button className="w-10 h-10 rounded-full border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-primary/10 hover:text-primary hover:border-primary/30 transition-colors">
              <ChevronLeft size={20} />
            </button>
            <button className="w-10 h-10 rounded-full border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-primary/10 hover:text-primary hover:border-primary/30 transition-colors">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { name: 'Ahmed Al-Sayed', role: 'CHIEF EXECUTIVE OFFICER', img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
            { name: 'Sara Rahman', role: 'CHIEF INVESTMENT OFFICER', img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
            { name: 'Dr. Faisal Karim', role: 'EXECUTIVE BOARD MEMBER', img: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' }
          ].map((leader, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative rounded-3xl overflow-hidden aspect-[3/4] group"
            >
              <img src={leader.img} alt={leader.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent flex flex-col justify-end p-8">
                <div className="text-[10px] font-bold text-primary tracking-widest uppercase mb-1">{leader.role}</div>
                <h3 className="text-2xl font-bold text-white">{leader.name}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-24 bg-[#102219] text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row items-center gap-16">
          
          {/* Image Grid */}
          <div className="flex-1 w-full grid grid-cols-2 gap-4">
            <div className="space-y-4 pt-12">
              <img src="https://images.unsplash.com/photo-1508514177221-188b1c77eca2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Solar Panels" className="w-full h-64 object-cover rounded-2xl grayscale hover:grayscale-0 transition-all duration-500" />
              <img src="https://images.unsplash.com/photo-1513694203232-719a280e022f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Architecture Interior" className="w-full h-80 object-cover rounded-2xl grayscale hover:grayscale-0 transition-all duration-500" />
            </div>
            <div className="space-y-4">
              <img src="https://images.unsplash.com/photo-1459156212016-c812468e2115?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Plant" className="w-full h-80 object-cover rounded-2xl grayscale hover:grayscale-0 transition-all duration-500" />
              <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Modern Building" className="w-full h-64 object-cover rounded-2xl grayscale hover:grayscale-0 transition-all duration-500" />
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 w-full">
            <div className="text-primary font-bold text-xs tracking-widest uppercase mb-4">Our Philosophy</div>
            <h2 className="text-4xl lg:text-5xl font-extrabold mb-6 leading-tight">
              Preserving the Future with <span className="text-primary font-serif italic">Architectural Precision</span>.
            </h2>
            <p className="text-slate-300 text-lg mb-10 leading-relaxed">
              Sustainability isn't just a metric for us; it's our core architectural foundation. We believe that true precision in holding and development must prioritize the environment to remain truly resilient in the global market.
            </p>

            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="mt-1"><Leaf className="text-primary w-6 h-6" /></div>
                <div>
                  <h3 className="text-white font-bold text-lg mb-1">Resource Efficiency</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">Minimizing waste through advanced material selection and structural optimization.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="mt-1"><Zap className="text-primary w-6 h-6" /></div>
                <div>
                  <h3 className="text-white font-bold text-lg mb-1">Energy Innovation</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">Implementing passive design principles and renewable energy integration in every venture.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="mt-1"><Users className="text-primary w-6 h-6" /></div>
                <div>
                  <h3 className="text-white font-bold text-lg mb-1">Social Stewardship</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">Creating spaces that enhance community well-being and long-term livability.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="bg-gradient-to-br from-primary to-primary/80 rounded-[3rem] p-12 lg:p-20 text-center text-white shadow-2xl shadow-primary/20">
          <h2 className="text-4xl lg:text-5xl font-extrabold mb-6">Ready to Invest in Precision?</h2>
          <p className="text-white/90 text-lg lg:text-xl max-w-2xl mx-auto mb-10">
            Join a network of global investors who prioritize excellence, sustainability, and long-term growth.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/contact" className="w-full sm:w-auto bg-white text-primary px-8 py-4 rounded-full font-bold hover:bg-slate-50 transition-colors shadow-lg">
              Contact Investment Relations
            </Link>
            <Link to="/properties" className="w-full sm:w-auto border-2 border-white text-white px-8 py-4 rounded-full font-bold hover:bg-white/10 transition-colors">
              Download Portfolio
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
