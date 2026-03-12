import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function PropertyDetails() {
  const { slug } = useParams<{ slug: string }>();
  const propertyName = slug?.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase()) || 'Eco Villa';

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    
    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          interest: `Property Inquiry: ${propertyName} - ${formData.message}`,
          location: 'Property Details Page'
        })
      });
      
      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', phone: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch (error) {
      setStatus('error');
    }
  };

  return (
    <main className="bg-background-light dark:bg-background-dark min-h-screen pt-20">
      {/* Hero Gallery */}
      <section className="relative h-[60vh] w-full bg-slate-900">
        <img 
          src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
          alt="Luxury Property" 
          className="w-full h-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background-light dark:from-background-dark to-transparent"></div>
        <div className="absolute bottom-10 left-0 w-full px-6">
          <div className="max-w-7xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 text-primary font-semibold text-sm mb-4 backdrop-blur-md border border-primary/20">
              <span className="material-symbols-outlined text-sm" style={{ fontFamily: 'Material Symbols Outlined' }}>verified</span>
              Premium Listing
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 dark:text-white mb-2">
              {propertyName}
            </h1>
            <p className="text-2xl text-slate-700 dark:text-slate-300 flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">location_on</span> Sylhet, Bangladesh
            </p>
          </div>
        </div>
      </section>

      {/* Details Section */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-12">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">About This Property</h2>
              <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
                Experience unparalleled luxury in this state-of-the-art eco-villa. Designed with sustainable materials and integrated smart home technology, this property offers a seamless blend of modern convenience and environmental harmony. Enjoy breathtaking views, expansive living spaces, and exclusive access to premium community amenities.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { label: 'Bedrooms', value: '4', icon: 'bed' },
                { label: 'Bathrooms', value: '5', icon: 'shower' },
                { label: 'Area', value: '4,500 sqft', icon: 'square_foot' },
                { label: 'Status', value: 'Available', icon: 'check_circle' },
              ].map((item, i) => (
                <div key={i} className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-primary/10 text-center">
                  <span className="material-symbols-outlined text-primary text-3xl mb-2">{item.icon}</span>
                  <div className="text-xl font-bold text-slate-900 dark:text-white">{item.value}</div>
                  <div className="text-sm text-slate-500">{item.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Pricing & Contact Card */}
          <div className="lg:col-span-1">
            <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-primary/20 shadow-xl sticky top-32">
              <div className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-2">Asking Price</div>
              <div className="text-4xl font-extrabold text-primary mb-8">৳ 4.5 Crore</div>
              
              {status === 'success' ? (
                <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-2xl p-6 text-center">
                  <span className="material-symbols-outlined text-emerald-500 text-4xl mb-2" style={{ fontFamily: 'Material Symbols Outlined' }}>check_circle</span>
                  <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-1">Inquiry Sent!</h4>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Our property expert will contact you soon.</p>
                  <button 
                    onClick={() => setStatus('idle')}
                    className="mt-4 px-4 py-2 bg-primary/10 text-primary rounded-full font-bold hover:bg-primary/20 transition-colors text-sm"
                  >
                    Send Another
                  </button>
                </div>
              ) : (
                <form className="space-y-4" onSubmit={handleSubmit}>
                  <input 
                    type="text" 
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    placeholder="Your Name" 
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:border-primary" 
                  />
                  <input 
                    type="email" 
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    placeholder="Your Email" 
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:border-primary" 
                  />
                  <input 
                    type="tel" 
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    placeholder="Phone Number" 
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:border-primary" 
                  />
                  <textarea 
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    placeholder="I'm interested in this property..." 
                    rows={4} 
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:border-primary"
                  ></textarea>
                  
                  {status === 'error' && (
                    <div className="text-red-500 text-sm font-bold">Failed to send inquiry. Please try again.</div>
                  )}

                  <button 
                    type="submit" 
                    disabled={status === 'submitting'}
                    className="w-full py-4 bg-primary text-white rounded-xl font-bold hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20 disabled:opacity-70 flex justify-center items-center gap-2"
                  >
                    {status === 'submitting' ? 'Sending...' : 'Request Details'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
