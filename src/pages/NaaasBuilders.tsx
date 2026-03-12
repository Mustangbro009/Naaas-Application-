import { motion } from 'framer-motion';
import { Building, CheckCircle2, Users, FileText, HardHat } from 'lucide-react';
import AnimatedLogo from '../components/AnimatedLogo';

export default function NaaasBuilders() {
  return (
    <div className="bg-background-light dark:bg-background-dark transition-colors duration-500 min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
            alt="Construction"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-slate-900/70 dark:bg-slate-900/80"></div>
        </div>
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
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
            className="inline-flex items-center gap-2 bg-primary/20 text-primary px-4 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase mb-6 backdrop-blur-sm border border-primary/30"
          >
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
            Our Story
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white tracking-tight mb-6"
          >
            Naaas Builders & <span className="text-primary italic font-serif">Construction</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-slate-300 font-medium tracking-wide"
          >
            Residence For All - Moderate Costing Standard Living
          </motion.p>
        </div>
      </section>

      {/* Welcome & Core Values */}
      <section className="py-24 bg-white dark:bg-slate-900 transition-colors duration-500">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="text-primary font-bold text-xs tracking-widest uppercase mb-4">Welcome</div>
            <h2 className="text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-white mb-6">Building the Future of Bangladesh</h2>
            <p className="text-slate-600 dark:text-slate-400 mb-10 leading-relaxed text-lg">
              NAAAS BUILDERS & CONSTRUCTION, a registered member of RJSC and a reliable name for its clients for more than a years. After its establishment, it already completed and delivered more than 32 projects, consisting of modern-day luxury, facilities and artistic designs. And with several ongoing projects, it is repeatedly trying to deliver customers with all their needs and expectations.
            </p>
            
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-3">
              <span className="w-8 h-1 bg-primary rounded-full"></span>
              Our Core Values
            </h3>
            <div className="space-y-6">
              {[
                { title: 'Quality', desc: 'The management assures that every project follows internationally standard quality for work.' },
                { title: 'Commitment', desc: 'We always perform every commitment to our landowners, clients and all the other stakeholders in business.' },
                { title: 'Efficiency', desc: 'Providing a safe and growth-oriented environment for a higher efficiency of employees.' },
                { title: 'Productivity', desc: 'Getting the maximum productivity without any settlement regarding worker safety.' }
              ].map((value, i) => (
                <div key={i} className="flex gap-4">
                  <div className="bg-primary/10 p-2 rounded-xl shrink-0 h-fit">
                    <CheckCircle2 className="text-primary w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-bold text-slate-900 dark:text-white block mb-1">{value.title}</span>
                    <span className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">{value.desc}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="relative rounded-[2rem] overflow-hidden shadow-2xl aspect-[4/5]">
              <img
                src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                alt="Building Project"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent"></div>
            </div>
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-primary/20 blur-[80px] rounded-full -z-10"></div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-slate-50 dark:bg-slate-900/50 transition-colors duration-500">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white dark:bg-slate-900 p-10 lg:p-12 rounded-[2rem] shadow-sm border border-slate-100 dark:border-slate-800 hover:shadow-xl transition-shadow duration-500">
            <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-8">
              <HardHat className="text-primary w-7 h-7" />
            </div>
            <h3 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-6">Mission</h3>
            <p className="text-slate-600 dark:text-slate-400 mb-8 leading-relaxed text-lg">
              The company's mission is to enhance the living experience of customers by providing world-class and contemporary apartments. It assures an energetic and imaginative work environment for its employees.
            </p>
            <ul className="space-y-4 text-slate-600 dark:text-slate-400">
              <li className="flex items-center gap-3"><div className="w-2 h-2 bg-primary rounded-full"></div> Perfectly flexible payment system</li>
              <li className="flex items-center gap-3"><div className="w-2 h-2 bg-primary rounded-full"></div> Providing regular development updates</li>
              <li className="flex items-center gap-3"><div className="w-2 h-2 bg-primary rounded-full"></div> Customizable interior planning</li>
              <li className="flex items-center gap-3"><div className="w-2 h-2 bg-primary rounded-full"></div> Arranging all resources required</li>
            </ul>
          </div>
          <div className="bg-slate-900 dark:bg-slate-950 text-white p-10 lg:p-12 rounded-[2rem] shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 blur-[80px] rounded-full"></div>
            <div className="relative z-10">
              <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center mb-8 backdrop-blur-sm border border-white/10">
                <Users className="text-primary w-7 h-7" />
              </div>
              <h3 className="text-3xl font-extrabold text-white mb-6">Vision</h3>
              <p className="text-slate-300 leading-relaxed text-lg">
                The vision of NAAAS Builders & Construction is to be one of the most successful real estate companies in the country. It blends the latest techniques in construction with full-time staffs of well-trained real estate professionals who are continuously aiming remarkably to serve both clients and landowners.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-24 bg-white dark:bg-slate-900 transition-colors duration-500">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <div className="text-primary font-bold text-xs tracking-widest uppercase mb-4">Expertise</div>
            <h2 className="text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-white">Our Services</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              'Real Estate & Developer',
              'Hotel resort construction & management',
              'Construction Supervision & Cost Analysis',
              'Structural & Architecture Design',
              'Land Use Planning & Area Master Planing',
              'Consultant Engineering',
              'Sub Soil Investigation Piling',
              'Survey Work',
              'Project Management'
            ].map((service, i) => (
              <div key={i} className="flex items-center gap-4 p-6 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-800 hover:border-primary/30 hover:shadow-md transition-all group">
                <div className="w-12 h-12 bg-white dark:bg-slate-900 rounded-xl flex items-center justify-center shrink-0 shadow-sm group-hover:bg-primary/10 transition-colors">
                  <Building className="text-primary w-6 h-6" />
                </div>
                <span className="font-bold text-slate-700 dark:text-slate-300 group-hover:text-primary transition-colors">{service}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Notable Projects */}
      <section className="py-24 bg-slate-900 dark:bg-slate-950 text-white relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/20 via-transparent to-transparent opacity-50"></div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <div className="text-primary font-bold text-xs tracking-widest uppercase mb-4">Portfolio Highlights</div>
            <h2 className="text-3xl lg:text-4xl font-extrabold text-white">Notable Projects</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-[2rem]">
              <h3 className="text-xl font-bold mb-6 text-center text-slate-300">Completed</h3>
              <ul className="space-y-3">
                {['Green House', 'Raj Residency', 'A-1 Braraka Towar', 'Royel Towar-1', 'Italy Towar', 'Jononi Towar', 'Mahir Towar', 'Salim Towar'].map((p, i) => (
                  <li key={i} className="bg-white/5 hover:bg-white/10 transition-colors py-3 px-4 rounded-xl text-center text-sm font-medium text-slate-300">{p}</li>
                ))}
              </ul>
            </div>
            <div className="bg-primary/10 backdrop-blur-sm border border-primary/20 p-8 rounded-[2rem] transform md:-translate-y-4 shadow-2xl shadow-primary/10">
              <h3 className="text-xl font-bold mb-6 text-center text-primary">Under Construction</h3>
              <ul className="space-y-3">
                {['NAAAS Valley City 2.0', 'North East Nursing College', 'North East Specialized Hospital', 'Bashundhara Sky Line', 'Bashundhara City Tower', 'North East University'].map((p, i) => (
                  <li key={i} className="bg-primary/20 hover:bg-primary/30 transition-colors text-white font-bold py-3 px-4 rounded-xl text-center text-sm">{p}</li>
                ))}
              </ul>
            </div>
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-[2rem]">
              <h3 className="text-xl font-bold mb-6 text-center text-slate-300">Upcoming</h3>
              <ul className="space-y-3">
                {['Rajshahi Condominium City', 'NAAAS HARMONY (5 STAR HOTEL & RESORT)'].map((p, i) => (
                  <li key={i} className="bg-white/5 hover:bg-white/10 transition-colors py-3 px-4 rounded-xl text-center text-sm font-medium text-slate-300">{p}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
