import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import AdminLayout from '../../components/layout/AdminLayout';

interface Lead {
  id: number;
  name: string;
  location: string;
  interest: string;
  status: string;
  created_at: string;
}

export default function AdminDashboard() {
  const [recentLeads, setRecentLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLeads = async () => {
      try {
        const res = await fetch('/api/leads');
        if (res.ok) {
          const data = await res.json();
          setRecentLeads(data.slice(0, 5)); // Only show top 5 recent leads
        }
      } catch (error) {
        console.error('Failed to fetch leads:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchLeads();
  }, []);

  return (
    <AdminLayout>
      <header className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">Overview</h1>
          <p className="text-slate-500 dark:text-slate-400">Welcome back. Here's what's happening today.</p>
        </div>
        <button className="px-6 py-2 bg-primary text-white rounded-full font-bold shadow-lg shadow-primary/20 hover:bg-primary/90 transition-colors flex items-center gap-2">
          <span className="material-symbols-outlined">add</span> New Property
        </button>
      </header>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {[
          { label: 'Total Revenue', value: '৳ 42.5M', trend: '+12.5%', icon: 'payments' },
          { label: 'Active Leads', value: '1,248', trend: '+5.2%', icon: 'monitoring' },
          { label: 'Properties Sold', value: '84', trend: '+18.1%', icon: 'domain' },
          { label: 'NRB Investors', value: '312', trend: '+22.4%', icon: 'public' },
        ].map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-primary/10 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <span className="material-symbols-outlined text-primary">{stat.icon}</span>
              </div>
              <span className="text-xs font-bold text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded-full">{stat.trend}</span>
            </div>
            <h3 className="text-slate-500 dark:text-slate-400 text-sm font-semibold mb-1">{stat.label}</h3>
            <div className="text-3xl font-extrabold text-slate-900 dark:text-white">{stat.value}</div>
          </motion.div>
        ))}
      </div>

      {/* Recent Leads Table */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-primary/10 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-primary/10 flex justify-between items-center">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">Recent NRB Leads</h2>
          <Link to="/admin/leads" className="text-primary font-semibold text-sm hover:underline">View All</Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400 text-sm">
                <th className="p-4 font-semibold">Name</th>
                <th className="p-4 font-semibold">Location</th>
                <th className="p-4 font-semibold">Interest</th>
                <th className="p-4 font-semibold">Status</th>
                <th className="p-4 font-semibold">Date</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {loading ? (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-slate-500">Loading recent leads...</td>
                </tr>
              ) : recentLeads.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-slate-500">No recent leads found.</td>
                </tr>
              ) : (
                recentLeads.map((lead) => (
                  <tr key={lead.id} className="border-b border-primary/5 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <td className="p-4 font-semibold text-slate-900 dark:text-white">{lead.name}</td>
                    <td className="p-4 text-slate-600 dark:text-slate-400">{lead.location}</td>
                    <td className="p-4 text-slate-600 dark:text-slate-400">{lead.interest}</td>
                    <td className="p-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                        lead.status === 'Hot' ? 'bg-red-500/10 text-red-500' :
                        lead.status === 'New' ? 'bg-primary/10 text-primary' :
                        lead.status === 'Contacted' ? 'bg-blue-500/10 text-blue-500' :
                        'bg-slate-500/10 text-slate-500 dark:text-slate-400'
                      }`}>
                        {lead.status}
                      </span>
                    </td>
                    <td className="p-4 text-slate-500 text-xs">
                      {new Date(lead.created_at).toLocaleDateString()}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
}