import AdminLayout from '../../components/layout/AdminLayout';

export default function AdminMedia() {
  return (
    <AdminLayout>
      <header className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">Media Manager</h1>
          <p className="text-slate-500 dark:text-slate-400">Manage press releases and news articles.</p>
        </div>
        <button className="px-6 py-2 bg-primary text-white rounded-full font-bold shadow-lg shadow-primary/20 hover:bg-primary/90 transition-colors flex items-center gap-2">
          <span className="material-symbols-outlined">add</span> New Article
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { title: 'NAAAS Announces New Eco-Resort', status: 'Published' },
          { title: 'Logistics Division Expands Fleet', status: 'Draft' },
          { title: 'Q1 2026 Financial Results', status: 'Published' },
        ].map((item, i) => (
          <div key={i} className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-primary/10 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                item.status === 'Published' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-amber-500/10 text-amber-500'
              }`}>
                {item.status}
              </span>
              <button className="text-slate-400 hover:text-primary"><span className="material-symbols-outlined">more_vert</span></button>
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">{item.title}</h3>
            <div className="flex gap-2">
              <button className="flex-1 py-2 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white rounded-lg font-bold text-sm hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">Edit</button>
              <button className="flex-1 py-2 bg-slate-50 dark:bg-slate-800 text-red-500 rounded-lg font-bold text-sm hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </AdminLayout>
  );
}
