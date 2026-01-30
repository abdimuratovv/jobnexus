import React from 'react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar 
} from 'recharts';
import { Shield, AlertCircle, Users, FileText } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const growthData = [
  { name: 'Jan', jobs: 65, users: 120 },
  { name: 'Feb', jobs: 89, users: 150 },
  { name: 'Mar', jobs: 120, users: 200 },
  { name: 'Apr', jobs: 160, users: 350 },
  { name: 'May', jobs: 210, users: 480 },
  { name: 'Jun', jobs: 280, users: 600 },
];

const DashboardAdmin: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="bg-slate-100 min-h-screen py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <header className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 flex items-center">
              <Shield className="w-6 h-6 mr-2 text-primary-600" />
              {t.dash.admin_panel}
            </h1>
            <p className="text-slate-500 text-sm mt-1">{t.dash.sys_monitor}</p>
          </div>
          <div className="flex space-x-3">
             <span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-bold border border-emerald-200">{t.dash.system_healthy}</span>
          </div>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
           <div className="bg-white p-5 rounded-lg border border-slate-200 shadow-sm">
             <p className="text-xs font-bold text-slate-400 uppercase tracking-wide">{t.dash.total_users}</p>
             <h2 className="text-2xl font-bold text-slate-800 mt-1">24,593</h2>
             <span className="text-xs text-emerald-500 font-medium flex items-center mt-2">
               +12% {t.dash.this_month}
             </span>
           </div>
           <div className="bg-white p-5 rounded-lg border border-slate-200 shadow-sm">
             <p className="text-xs font-bold text-slate-400 uppercase tracking-wide">{t.dash.active_jobs}</p>
             <h2 className="text-2xl font-bold text-slate-800 mt-1">1,842</h2>
             <span className="text-xs text-emerald-500 font-medium flex items-center mt-2">
               +5% {t.dash.this_month}
             </span>
           </div>
           <div className="bg-white p-5 rounded-lg border border-slate-200 shadow-sm">
             <p className="text-xs font-bold text-slate-400 uppercase tracking-wide">{t.dash.revenue}</p>
             <h2 className="text-2xl font-bold text-slate-800 mt-1">$124.5k</h2>
             <span className="text-xs text-emerald-500 font-medium flex items-center mt-2">
               +18% {t.dash.this_month}
             </span>
           </div>
           <div className="bg-white p-5 rounded-lg border border-slate-200 shadow-sm border-l-4 border-l-orange-500">
             <p className="text-xs font-bold text-slate-400 uppercase tracking-wide">{t.dash.pending_reports}</p>
             <h2 className="text-2xl font-bold text-slate-800 mt-1">15</h2>
             <span className="text-xs text-orange-500 font-medium flex items-center mt-2">
               {t.dash.requires_attention}
             </span>
           </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Main Chart */}
          <div className="lg:col-span-2 bg-white p-6 rounded-lg border border-slate-200 shadow-sm">
            <h3 className="font-bold text-slate-800 mb-6">{t.dash.platform_growth}</h3>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={growthData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip 
                     contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #e2e8f0' }}
                  />
                  <Line type="monotone" dataKey="users" stroke="#3b82f6" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                  <Line type="monotone" dataKey="jobs" stroke="#10b981" strokeWidth={3} dot={{ r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Quick Actions / Moderation Queue */}
          <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm">
             <h3 className="font-bold text-slate-800 mb-4">{t.dash.mod_queue}</h3>
             <div className="space-y-3">
               {[1, 2, 3, 4].map((i) => (
                 <div key={i} className="flex items-start p-3 bg-slate-50 rounded border border-slate-100">
                   <AlertCircle className="w-5 h-5 text-orange-500 mr-2 flex-shrink-0 mt-0.5" />
                   <div>
                     <p className="text-sm font-medium text-slate-900">{t.dash.suspicious}</p>
                     <p className="text-xs text-slate-500 mb-2">{t.dash.reported_by} 3 {t.dash.total_users.toLowerCase()}</p>
                     <div className="flex space-x-2">
                       <button className="text-xs bg-white border border-slate-200 px-2 py-1 rounded hover:bg-slate-100">{t.dash.review}</button>
                       <button className="text-xs bg-red-50 text-red-600 border border-red-100 px-2 py-1 rounded hover:bg-red-100">{t.dash.delete}</button>
                     </div>
                   </div>
                 </div>
               ))}
             </div>
          </div>
        </div>

        {/* User Table */}
        <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden">
           <div className="px-6 py-4 border-b border-slate-100">
             <h3 className="font-bold text-slate-800">{t.dash.recent_users}</h3>
           </div>
           <table className="w-full text-left text-sm text-slate-600">
             <thead className="bg-slate-50 text-xs uppercase font-semibold text-slate-500">
               <tr>
                 <th className="px-6 py-3">{t.dash.user}</th>
                 <th className="px-6 py-3">{t.dash.role}</th>
                 <th className="px-6 py-3">{t.dash.status}</th>
                 <th className="px-6 py-3">{t.dash.date}</th>
                 <th className="px-6 py-3 text-right">{t.dash.actions}</th>
               </tr>
             </thead>
             <tbody className="divide-y divide-slate-100">
               {[1,2,3,4,5].map((u) => (
                 <tr key={u}>
                   <td className="px-6 py-3 font-medium text-slate-900">User_{u}</td>
                   <td className="px-6 py-3">{u % 2 === 0 ? 'Employer' : 'Candidate'}</td>
                   <td className="px-6 py-3"><span className="text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded text-xs font-medium">{t.dash.verified}</span></td>
                   <td className="px-6 py-3">Oct 24, 2023</td>
                   <td className="px-6 py-3 text-right">
                     <button className="text-primary-600 hover:underline">{t.dash.manage}</button>
                   </td>
                 </tr>
               ))}
             </tbody>
           </table>
        </div>

      </div>
    </div>
  );
};

export default DashboardAdmin;