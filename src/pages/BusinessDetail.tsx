import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import AnimatedLogo from '../components/AnimatedLogo';

const businessData = {
  'logistics': {
    title: 'NAAAS Logistics',
    subtitle: 'Moving the Future',
    description: 'Seamless global supply chains powered by next-generation technology and an unwavering commitment to efficiency. We don\'t just move cargo; we accelerate global commerce.',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80',
    features: [
      { title: 'Global Reach', desc: 'Connecting continents with precision and speed.' },
      { title: 'Smart Tracking', desc: 'AI-powered visibility from origin to destination.' },
      { title: 'Eco-Fleet', desc: 'Transitioning to 100% electric and hybrid transport by 2030.' }
    ]
  },
  'events-marketing': {
    title: 'NAAAS Events & Marketing',
    subtitle: 'Unforgettable Experiences',
    description: 'Crafting premium corporate and luxury events that leave a lasting legacy. We blend high-end aesthetics with flawless execution to elevate your brand.',
    image: 'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80',
    features: [
      { title: 'Luxury Curation', desc: 'Bespoke event design for high-net-worth individuals and enterprises.' },
      { title: 'Digital Amplification', desc: 'Data-driven marketing strategies that dominate the digital space.' },
      { title: 'Flawless Execution', desc: 'Zero-compromise operational excellence.' }
    ]
  },
  'medical-tech': {
    title: 'Medical Tech for Medicines',
    subtitle: 'Precision Healthcare',
    description: 'Pioneering the future of medicine through advanced technological integration. We are building the infrastructure for a healthier, more resilient tomorrow.',
    image: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80',
    features: [
      { title: 'Smart Diagnostics', desc: 'AI-assisted medical imaging and diagnostic tools.' },
      { title: 'Secure Supply Chain', desc: 'Blockchain-verified pharmaceutical distribution.' },
      { title: 'Tele-Health', desc: 'Bridging the gap between rural patients and world-class doctors.' }
    ]
  },
  'real-estate': {
    title: 'NAAAS Real Estate',
    subtitle: 'Redefining the Skyline',
    description: 'Eco-luxury living spaces that blend architectural brilliance with environmental harmony. We build more than structures; we build aspirations.',
    image: 'https://images.unsplash.com/photo-1541888086225-f6740f9e8124?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80',
    features: [
      { title: 'Eco-Luxury', desc: 'Premium living spaces built with sustainable materials.' },
      { title: 'Smart Homes', desc: 'Fully integrated IoT environments for modern living.' },
      { title: 'Prime Locations', desc: 'Strategic land acquisition in high-growth corridors.' }
    ]
  },
  'agriculture': {
    title: 'NAAAS Agriculture',
    subtitle: 'Cultivating Tomorrow',
    description: 'Sustainable farming and smart agri-tech designed to ensure food security while preserving the earth. We are the roots of a thriving ecosystem.',
    image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80',
    features: [
      { title: 'Precision Farming', desc: 'Data-driven agriculture to maximize yield and minimize waste.' },
      { title: 'Organic Focus', desc: '100% chemical-free cultivation processes.' },
      { title: 'Supply Chain Integration', desc: 'From farm to table with total transparency.' }
    ]
  },
  'travel-hospitality': {
    title: 'NAAAS Travel & Hospitality',
    subtitle: 'Sanctuaries of Peace',
    description: 'World-class hospitality blending local culture with global luxury standards. Creating unforgettable experiences in harmony with nature.',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80',
    features: [
      { title: 'Eco-Resorts', desc: 'Luxury retreats built in harmony with their natural surroundings.' },
      { title: 'Bespoke Travel', desc: 'Curated itineraries for the discerning global traveler.' },
      { title: 'Cultural Immersion', desc: 'Authentic local experiences with five-star comfort.' }
    ]
  }
};

export default function BusinessDetail() {
  const { slug } = useParams<{ slug: string }>();
  
  // Type assertion since we know slug will match our keys if routed correctly
  const business = slug ? businessData[slug as keyof typeof businessData] : null;

  if (!business) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background-light dark:bg-background-dark text-slate-900 dark:text-white">
        <div className="text-center">
          <h1 className="text-4xl font-extrabold mb-4">Business Unit Not Found</h1>
          <Link to="/businesses" className="text-primary hover:underline">Return to Portfolio</Link>
        </div>
      </div>
    );
  }

  return (
    <main className="bg-background-light dark:bg-background-dark min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <motion.img
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            src={business.image}
            alt={business.title}
            className="w-full h-full object-cover opacity-60 dark:opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background-light/50 to-background-light dark:via-background-dark/50 dark:to-background-dark"></div>
        </div>
        
        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto mt-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-8"
          >
            <AnimatedLogo />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 text-primary font-semibold text-sm mb-8 backdrop-blur-md border border-primary/20"
          >
            <span className="material-symbols-outlined text-sm" style={{ fontFamily: 'Material Symbols Outlined' }}>star</span>
            Premium Division
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-6xl md:text-8xl font-extrabold tracking-tighter text-slate-900 dark:text-white mb-6"
          >
            {business.title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-2xl md:text-3xl text-primary italic font-medium mb-10"
          >
            {business.subtitle}
          </motion.p>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-32 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-2xl md:text-4xl leading-relaxed font-medium text-slate-800 dark:text-slate-200"
          >
            {business.description}
          </motion.p>
        </div>
      </section>

      {/* Bento Grid Features */}
      <section className="py-24 px-6 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {business.features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-10 rounded-3xl bg-background-light dark:bg-background-dark border border-primary/10 hover:border-primary/30 transition-colors"
              >
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-6">
                  <span className="material-symbols-outlined text-primary text-2xl" style={{ fontFamily: 'Material Symbols Outlined' }}>
                    {index === 0 ? 'public' : index === 1 ? 'memory' : 'eco'}
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">{feature.title}</h3>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-32 px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-8">
            Be Part of the <span className="text-primary italic">Future</span>.
          </h2>
          <p className="text-xl text-slate-600 dark:text-slate-400 mb-12">
            Explore investment opportunities and strategic partnerships with {business.title}.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-primary text-white px-10 py-5 rounded-full font-bold text-lg hover:bg-primary/90 transition-all shadow-xl shadow-primary/25 hover:shadow-2xl hover:shadow-primary/40 hover:-translate-y-1"
          >
            Connect With Us <span className="material-symbols-outlined" style={{ fontFamily: 'Material Symbols Outlined' }}>arrow_forward</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
