import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Truck, Calendar, Stethoscope, Building2, Sprout, Plane, Leaf, ShieldCheck, Globe2 } from 'lucide-react';
import AnimatedLogo from '../components/AnimatedLogo';

const divisions = [
  {
    id: 'logistics',
    name: 'Sustainable Logistics',
    description: 'Implementing carbon-neutral supply chains and AI-optimized delivery networks to minimize environmental impact.',
    icon: Truck,
    image: 'https://images.unsplash.com/photo-1586528116311-ad8ed7c663c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    color: 'from-blue-500/20 to-transparent',
    iconColor: 'text-blue-500'
  },
  {
    id: 'events',
    name: 'Elite Events',
    description: 'Curating high-end sustainable experiences that blend luxury with zero-waste principles and cultural heritage.',
    icon: Calendar,
    image: 'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    color: 'from-purple-500/20 to-transparent',
    iconColor: 'text-purple-500'
  },
  {
    id: 'medtech',
    name: 'Future MedTech',
    description: 'Tech-driven healthcare solutions focused on regenerative medicine and eco-friendly medical manufacturing.',
    icon: Stethoscope,
    image: 'https://images.unsplash.com/photo-1530497610245-94d3c16cda28?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    color: 'from-rose-500/20 to-transparent',
    iconColor: 'text-rose-500'
  },
  {
    id: 'real-estate',
    name: 'Eco-Real Estate',
    description: 'Developing green architectural landmarks that integrate renewable energy and biometric circularity systems.',
    icon: Building2,
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    color: 'from-primary/20 to-transparent',
    iconColor: 'text-primary'
  },
  {
    id: 'agriculture',
    name: 'Organic Agriculture',
    description: 'Precision farming and vertical agriculture designed for global food security and regenerative soil health.',
    icon: Sprout,
    image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    color: 'from-green-500/20 to-transparent',
    iconColor: 'text-green-500'
  },
  {
    id: 'travel',
    name: 'Luxury Travel',
    description: 'Redefining high-end tourism through eco-conscious global journeys and sustainable ultra-luxury hospitality.',
    icon: Plane,
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    color: 'from-amber-500/20 to-transparent',
    iconColor: 'text-amber-500'
  }
];

export default function Divisions() {
  return (
    <main className="bg-background-light dark:bg-background-dark transition-colors duration-500 min-h-screen flex-grow">
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent dark:from-primary/10"></div>
          <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-primary/10 blur-[120px] rounded-full mix-blend-multiply dark:mix-blend-screen"></div>
          <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-blue-500/10 blur-[120px] rounded-full mix-blend-multiply dark:mix-blend-screen"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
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
            className="inline-flex items-center gap-2 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border border-slate-200 dark:border-slate-800 text-primary px-4 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase mb-8 shadow-sm"
          >
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
            FUTURE-PROOF INNOVATION
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl lg:text-7xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-[1.1] mb-6 max-w-4xl mx-auto"
          >
            Areas of <span className="text-primary italic font-serif">Expansion</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg lg:text-xl text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl mx-auto mb-10"
          >
            Discover NAAAS Holding Venture BD LTD's diverse portfolio of businesses, each committed to redefining industry standards through sustainable practices and technological innovation.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link to="/properties" className="w-full sm:w-auto bg-primary text-white px-8 py-4 rounded-full font-bold hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20">
              Download Portfolio
            </Link>
            <Link to="/about" className="w-full sm:w-auto bg-white dark:bg-slate-900 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-800 px-8 py-4 rounded-full font-bold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
              View Sustainability Report
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Divisions Grid */}
      <section className="py-20 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {divisions.map((division, index) => {
            const Icon = division.icon;
            return (
              <motion.div
                key={division.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group bg-white dark:bg-slate-900 rounded-[2rem] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-slate-100 dark:border-slate-800 flex flex-col"
              >
                <div className="relative h-64 overflow-hidden">
                  <div className={`absolute inset-0 bg-gradient-to-b ${division.color} z-10 opacity-60 group-hover:opacity-40 transition-opacity duration-500`}></div>
                  <img 
                    src={division.image} 
                    alt={division.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute top-6 left-6 z-20 bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm p-3 rounded-2xl shadow-sm">
                    <Icon className={`w-6 h-6 ${division.iconColor}`} />
                  </div>
                </div>
                
                <div className="p-8 flex-1 flex flex-col">
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-primary transition-colors">
                    {division.name}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-8 flex-1">
                    {division.description}
                  </p>
                  
                  <Link 
                    to={`/businesses/${division.id}`}
                    className="inline-flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white group-hover:text-primary transition-colors mt-auto"
                  >
                    Explore Division
                    <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Brand Promise Section */}
      <section className="py-24 bg-slate-50 dark:bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-white dark:bg-slate-900 rounded-[3rem] p-8 lg:p-16 shadow-xl border border-slate-100 dark:border-slate-800 flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            <div className="flex-1 w-full">
              <div className="text-primary font-bold text-xs tracking-widest uppercase mb-4">Our Commitment</div>
              <h2 className="text-3xl lg:text-5xl font-extrabold text-slate-900 dark:text-white mb-6 leading-tight">
                Eco-Luxury <span className="text-primary font-serif italic">Perfection</span>
              </h2>
              <p className="text-slate-600 dark:text-slate-400 text-lg mb-8 leading-relaxed">
                Across all our divisions, we maintain an unwavering commitment to blending premium quality with environmental responsibility. Our approach ensures that luxury and sustainability are not mutually exclusive, but rather mutually reinforcing.
              </p>
              
              <ul className="space-y-6">
                <li className="flex items-start gap-4">
                  <div className="bg-primary/10 p-2 rounded-xl mt-1">
                    <Leaf className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white mb-1">Carbon Neutrality</h4>
                    <p className="text-sm text-slate-600 dark:text-slate-400">Striving for net-zero emissions across all operational sectors by 2030.</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="bg-primary/10 p-2 rounded-xl mt-1">
                    <ShieldCheck className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white mb-1">Technological Edge</h4>
                    <p className="text-sm text-slate-600 dark:text-slate-400">Leveraging AI and smart systems to optimize resource usage and enhance efficiency.</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="bg-primary/10 p-2 rounded-xl mt-1">
                    <Globe2 className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white mb-1">Social Responsibility</h4>
                    <p className="text-sm text-slate-600 dark:text-slate-400">Investing in local communities and ensuring fair labor practices globally.</p>
                  </div>
                </li>
              </ul>
            </div>
            
            <div className="flex-1 w-full relative">
              <div className="relative rounded-[2rem] overflow-hidden aspect-square lg:aspect-[4/5] shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                  alt="Eco Luxury" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent flex items-end p-8">
                  <div className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl w-full">
                    <p className="text-white font-medium text-lg italic">"Sustainability is the ultimate luxury."</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}
