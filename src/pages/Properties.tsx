import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Maximize, Search, Filter, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import AnimatedLogo from '../components/AnimatedLogo';

export default function Properties() {
  const [filter, setFilter] = useState('All');

  const properties = [
    {
      id: 1,
      title: 'Naaas Valley City 2.0',
      location: 'Dhupagul, Sylhet',
      type: 'Land',
      price: '৳ 1,00,00,000',
      area: '462 Decimal',
      status: 'Available',
      image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
    },
    {
      id: 2,
      title: 'North East Nursing College',
      location: 'Chondipur, Sylhet',
      type: 'Commercial',
      price: '৳ 8,00,00,000',
      area: '12,000 sqft',
      status: 'Under Construction',
      image: 'https://images.unsplash.com/photo-1541888086225-f6740f9e8124?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
    },
    {
      id: 3,
      title: 'Rajshahi Garden City',
      location: 'Rajshahi',
      type: 'Residential',
      price: '৳ 65,00,000',
      area: '1,500 sqft',
      status: 'Upcoming',
      image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
    },
    {
      id: 4,
      title: 'Bashundhara Sky Line',
      location: 'Bashundhara, Dhaka',
      type: 'Residential',
      price: '৳ 1,20,00,000',
      area: '2,200 sqft',
      status: 'Upcoming',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
    },
    {
      id: 5,
      title: 'North East Specialized Hospital',
      location: 'Chondipur, Sylhet',
      type: 'Commercial',
      price: '৳ 10,00,00,000',
      area: '14,000 sqft',
      status: 'Under Construction',
      image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
    },
    {
      id: 6,
      title: 'North East University',
      location: 'Hetimgonj, Sylhet',
      type: 'Commercial',
      price: '৳ 9,50,00,000',
      area: '34,000 sqft',
      status: 'Under Construction',
      image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
    }
  ];

  const filteredProperties = filter === 'All' ? properties : properties.filter(p => p.type === filter);

  return (
    <div className="bg-background-light dark:bg-background-dark transition-colors duration-500 min-h-screen">
      {/* Header */}
      <section className="relative py-24 px-6 overflow-hidden bg-slate-900 dark:bg-slate-950">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
            alt="Cityscape"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 to-slate-900 dark:to-slate-950"></div>
        </div>
        <div className="max-w-7xl mx-auto text-center relative z-10">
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
            className="inline-flex items-center gap-2 bg-primary/20 text-primary px-4 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase mb-6 backdrop-blur-sm border border-primary/30"
          >
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
            Portfolio
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight mb-6"
          >
            Exclusive <span className="text-primary italic font-serif">Properties</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed"
          >
            Discover premium real estate, commercial spaces, and land investments in Sylhet and beyond.
          </motion.p>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="max-w-7xl mx-auto px-6 py-8 -mt-8 relative z-20">
        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl shadow-lg flex flex-col md:flex-row items-center justify-between gap-4 border border-slate-100 dark:border-slate-800 transition-colors duration-500">
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-hide">
            <div className="bg-primary/10 p-2 rounded-xl shrink-0 mr-2">
              <Filter className="text-primary w-5 h-5" />
            </div>
            {['All', 'Residential', 'Commercial', 'Land'].map((type) => (
              <button
                key={type}
                onClick={() => setFilter(type)}
                className={`px-6 py-2.5 rounded-xl font-bold text-sm whitespace-nowrap transition-all ${
                  filter === type 
                    ? 'bg-primary text-white shadow-md shadow-primary/20' 
                    : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
          <div className="relative w-full md:w-80">
            <input
              type="text"
              placeholder="Search locations..."
              className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
            />
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
          </div>
        </div>
      </section>

      {/* Property Grid */}
      <section className="max-w-7xl mx-auto px-6 pb-24 pt-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProperties.map((property, i) => (
            <motion.div
              key={property.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white dark:bg-slate-900 rounded-[2rem] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-slate-100 dark:border-slate-800 group flex flex-col"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={property.image}
                  alt={property.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute top-4 right-4 bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm px-4 py-1.5 rounded-full text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider shadow-sm">
                  {property.status}
                </div>
                <div className="absolute top-4 left-4 bg-primary text-white px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider shadow-sm">
                  {property.type}
                </div>
              </div>
              
              <div className="p-8 flex-1 flex flex-col">
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3 line-clamp-1 group-hover:text-primary transition-colors">{property.title}</h3>
                <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 mb-6 text-sm">
                  <MapPin className="w-4 h-4 text-primary" /> {property.location}
                </div>
                
                <div className="flex items-center justify-between py-5 border-t border-b border-slate-100 dark:border-slate-800 mb-8 mt-auto">
                  <div className="font-black text-2xl text-primary">{property.price}</div>
                  <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-sm font-bold bg-slate-50 dark:bg-slate-800 px-3 py-1.5 rounded-lg">
                    <Maximize className="w-4 h-4 text-primary" /> {property.area}
                  </div>
                </div>
                
                <Link 
                  to={`/properties/${property.id}`}
                  className="w-full bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-bold py-4 rounded-xl hover:bg-primary hover:text-white transition-colors flex items-center justify-center gap-2 group-hover:bg-primary group-hover:text-white"
                >
                  View Details <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
