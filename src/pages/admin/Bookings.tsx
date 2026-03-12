import AdminLayout from '../../components/layout/AdminLayout';

export default function AdminBookings() {
  return (
    <AdminLayout>
      <header className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">Bookings</h1>
          <p className="text-slate-500 dark:text-slate-400">Manage property tours and consultations.</p>
        </div>
      </header>

      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-primary/10 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400 text-sm">
                <th className="p-4 font-semibold">Client</th>
                <th className="p-4 font-semibold">Property</th>
                <th className="p-4 font-semibold">Date & Time</th>
                <th className="p-4 font-semibold">Status</th>
                <th className="p-4 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {[
                { name: 'Rahim Uddin', prop: 'Sylhet Eco Villa', date: 'Mar 15, 2026 - 10:00 AM', status: 'Confirmed' },
                { name: 'Salma Begum', prop: 'Dhaka Tech Park', date: 'Mar 16, 2026 - 2:30 PM', status: 'Pending' },
              ].map((booking, i) => (
                <tr key={i} className="border-b border-primary/5 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                  <td className="p-4 font-semibold text-slate-900 dark:text-white">{booking.name}</td>
                  <td className="p-4 text-slate-600 dark:text-slate-400">{booking.prop}</td>
                  <td className="p-4 text-slate-600 dark:text-slate-400">{booking.date}</td>
                  <td className="p-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                      booking.status === 'Confirmed' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-amber-500/10 text-amber-500'
                    }`}>
                      {booking.status}
                    </span>
                  </td>
                  <td className="p-4 flex gap-2">
                    <button className="text-emerald-500 hover:underline font-bold text-sm">Approve</button>
                    <button className="text-red-500 hover:underline font-bold text-sm">Cancel</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
}
