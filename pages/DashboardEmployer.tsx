import React, { useState } from 'react';
import { 
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  AreaChart, Area
} from 'recharts';
import { 
  Plus, Users, Eye, CheckSquare, Search, ArrowLeft, Save, 
  Filter, Calendar, MoreHorizontal, Mail, Phone, Briefcase
} from 'lucide-react';
import { MOCK_JOBS } from '../constants';
import { useLanguage } from '../contexts/LanguageContext';

const data = [
  { name: 'Mon', views: 400, applicants: 24 },
  { name: 'Tue', views: 300, applicants: 13 },
  { name: 'Wed', views: 500, applicants: 38 },
  { name: 'Thu', views: 280, applicants: 10 },
  { name: 'Fri', views: 590, applicants: 45 },
  { name: 'Sat', views: 200, applicants: 8 },
  { name: 'Sun', views: 150, applicants: 5 },
];

const MOCK_JOB_APPLICANTS = [
  { id: 1, name: 'Sarah Wilson', status: 'Applied', date: '2023-10-24', email: 'sarah.w@example.com', avatar: 'SW', phone: '+1 (555) 123-4567' },
  { id: 2, name: 'Michael Chen', status: 'Interviewing', date: '2023-10-22', email: 'm.chen@example.com', avatar: 'MC', phone: '+1 (555) 987-6543' },
  { id: 3, name: 'Jessica Davis', status: 'Offer', date: '2023-10-20', email: 'jess.d@example.com', avatar: 'JD', phone: '+1 (555) 456-7890' },
  { id: 4, name: 'David Kim', status: 'Rejected', date: '2023-10-18', email: 'kim.d@example.com', avatar: 'DK', phone: '+1 (555) 234-5678' },
  { id: 5, name: 'Emily Johnson', status: 'Applied', date: '2023-10-25', email: 'emily.j@example.com', avatar: 'EJ', phone: '+1 (555) 876-5432' },
  { id: 6, name: 'Robert Taylor', status: 'Applied', date: '2023-10-23', email: 'rob.t@example.com', avatar: 'RT', phone: '+1 (555) 345-6789' },
];

export default function DashboardEmployer() {
  const { t } = useLanguage();
  const [activeView, setActiveView] = useState<'OVERVIEW' | 'POST_JOB' | 'APPLICANTS'>('OVERVIEW');
  const [selectedJobTitle, setSelectedJobTitle] = useState('');
  
  // Applicant Filter/Sort State
  const [applicantFilter, setApplicantFilter] = useState('All');
  const [applicantSort, setApplicantSort] = useState<'Newest' | 'Oldest'>('Newest');

  const [formData, setFormData] = useState({
    title: '',
    company: 'TechNova',
    location: '',
    salaryRange: '',
    type: 'Full Time',
    description: '',
    skills: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Submitting Job:', formData);
    alert('Job posted successfully! Your listing is now live.');
    setActiveView('OVERVIEW');
    setFormData({
        title: '',
        company: 'TechNova',
        location: '',
        salaryRange: '',
        type: 'Full Time',
        description: '',
        skills: ''
    });
  };

  const handleManageApplicants = (jobTitle: string) => {
    setSelectedJobTitle(jobTitle);
    setActiveView('APPLICANTS');
    // Reset filters
    setApplicantFilter('All');
    setApplicantSort('Newest');
  };

  const getFilteredApplicants = () => {
    let result = [...MOCK_JOB_APPLICANTS];
    
    // Filter
    if (applicantFilter !== 'All') {
      result = result.filter(app => app.status === applicantFilter);
    }

    // Sort
    result.sort((a, b) => {
      const dateA = new Date(a.date).getTime();
      const dateB = new Date(b.date).getTime();
      return applicantSort === 'Newest' ? dateB - dateA : dateA - dateB;
    });

    return result;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Applied': return 'bg-blue-100 text-blue-700';
      case 'Interviewing': return 'bg-purple-100 text-purple-700';
      case 'Offer': return 'bg-emerald-100 text-emerald-700';
      case 'Rejected': return 'bg-red-100 text-red-700';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  if (activeView === 'POST_JOB') {
    return (
      <div className="bg-slate-50 min-h-screen py-8">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <button 
            onClick={() => setActiveView('OVERVIEW')}
            className="flex items-center text-slate-500 hover:text-slate-900 mb-6 transition-colors font-medium"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            {t.dash.back_dash}
          </button>

          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-8 py-6 border-b border-slate-100 bg-slate-50/50">
               <h2 className="text-xl font-bold text-slate-900">{t.dash.post_vacancy_title}</h2>
               <p className="text-sm text-slate-500 mt-1">{t.dash.post_vacancy_sub}</p>
            </div>
            
            <form onSubmit={handleSubmit} className="p-8 space-y-6">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-900">{t.dash.form_title}</label>
                  <input 
                    type="text" 
                    name="title"
                    required
                    value={formData.title}
                    onChange={handleInputChange}
                    placeholder="e.g. Senior Product Designer"
                    className="w-full px-4 py-2 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-900">{t.dash.form_company}</label>
                  <input 
                    type="text" 
                    name="company"
                    required
                    value={formData.company}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-900">{t.dash.form_location}</label>
                  <input 
                    type="text" 
                    name="location"
                    required
                    value={formData.location}
                    onChange={handleInputChange}
                    placeholder="e.g. San Francisco, CA or Remote"
                    className="w-full px-4 py-2 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                  />
                </div>
                <div className="space-y-2">
                   <label className="text-sm font-semibold text-slate-900">{t.dash.form_type}</label>
                   <select 
                      name="type"
                      value={formData.type}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                   >
                      <option>Full Time</option>
                      <option>Part Time</option>
                      <option>Contract</option>
                      <option>Remote</option>
                      <option>Internship</option>
                   </select>
                </div>
              </div>

              <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-900">{t.dash.form_salary}</label>
                  <input 
                    type="text" 
                    name="salaryRange"
                    value={formData.salaryRange}
                    onChange={handleInputChange}
                    placeholder="e.g. $120k - $150k"
                    className="w-full px-4 py-2 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                  />
              </div>

              <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-900">{t.dash.form_desc}</label>
                  <textarea 
                    name="description"
                    required
                    rows={6}
                    value={formData.description}
                    onChange={handleInputChange}
                    placeholder="Describe the role..."
                    className="w-full px-4 py-2 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all resize-y"
                  />
              </div>

              <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-900">{t.dash.form_skills}</label>
                  <textarea 
                    name="skills"
                    rows={3}
                    value={formData.skills}
                    onChange={handleInputChange}
                    placeholder="e.g. React, TypeScript..."
                    className="w-full px-4 py-2 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all resize-y"
                  />
              </div>

              <div className="pt-4 flex items-center justify-end space-x-4 border-t border-slate-100">
                  <button 
                    type="button"
                    onClick={() => setActiveView('OVERVIEW')}
                    className="px-6 py-2.5 rounded-lg border border-slate-300 text-slate-700 font-medium hover:bg-slate-50 transition-colors"
                  >
                    {t.dash.cancel}
                  </button>
                  <button 
                    type="submit"
                    className="flex items-center px-6 py-2.5 rounded-lg bg-primary-600 text-white font-medium hover:bg-primary-700 shadow-lg shadow-primary-500/30 transition-all"
                  >
                    <Save className="w-4 h-4 mr-2" />
                    {t.dash.publish}
                  </button>
              </div>

            </form>
          </div>
        </div>
      </div>
    );
  }

  if (activeView === 'APPLICANTS') {
    const filteredApplicants = getFilteredApplicants();

    return (
      <div className="bg-slate-50 min-h-screen py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <button 
            onClick={() => setActiveView('OVERVIEW')}
            className="flex items-center text-slate-500 hover:text-slate-900 mb-6 transition-colors font-medium"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            {t.dash.back_dash}
          </button>

          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
             <div>
               <h1 className="text-2xl font-bold text-slate-900">Applicants</h1>
               <p className="text-slate-500">For role: <span className="font-semibold text-slate-700">{selectedJobTitle}</span></p>
             </div>
             <div className="flex items-center space-x-3">
               <button className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50">
                 Export CSV
               </button>
             </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            {/* Filters Header */}
            <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex flex-col sm:flex-row items-center justify-between gap-4">
               <div className="flex items-center space-x-2 w-full sm:w-auto">
                 <Filter className="w-4 h-4 text-slate-500" />
                 <span className="text-sm font-medium text-slate-700">Status:</span>
                 <select 
                   value={applicantFilter}
                   onChange={(e) => setApplicantFilter(e.target.value)}
                   className="bg-white border border-slate-200 text-slate-700 text-sm rounded-lg focus:ring-primary-500 focus:border-primary-500 block p-2 outline-none"
                 >
                   <option value="All">All Status</option>
                   <option value="Applied">Applied</option>
                   <option value="Interviewing">Interviewing</option>
                   <option value="Offer">Offer</option>
                   <option value="Rejected">Rejected</option>
                 </select>
               </div>
               
               <div className="flex items-center space-x-2 w-full sm:w-auto">
                 <Calendar className="w-4 h-4 text-slate-500" />
                 <span className="text-sm font-medium text-slate-700">Sort by Date:</span>
                 <select 
                   value={applicantSort}
                   onChange={(e) => setApplicantSort(e.target.value as 'Newest' | 'Oldest')}
                   className="bg-white border border-slate-200 text-slate-700 text-sm rounded-lg focus:ring-primary-500 focus:border-primary-500 block p-2 outline-none"
                 >
                   <option value="Newest">Newest First</option>
                   <option value="Oldest">Oldest First</option>
                 </select>
               </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-slate-600">
                <thead className="bg-slate-50 text-xs uppercase font-semibold text-slate-500">
                  <tr>
                    <th className="px-6 py-4">Candidate</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4">Applied Date</th>
                    <th className="px-6 py-4">Contact</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredApplicants.length > 0 ? (
                    filteredApplicants.map((applicant) => (
                      <tr key={applicant.id} className="hover:bg-slate-50 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center">
                            <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold mr-3">
                              {applicant.avatar}
                            </div>
                            <div>
                              <div className="font-semibold text-slate-900">{applicant.name}</div>
                              <div className="text-xs text-slate-500">Rating: 4.8/5.0</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${getStatusColor(applicant.status)}`}>
                            {applicant.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 font-medium text-slate-500">
                          {applicant.date}
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex flex-col space-y-1">
                            <div className="flex items-center text-xs text-slate-500">
                              <Mail className="w-3 h-3 mr-1.5" /> {applicant.email}
                            </div>
                            <div className="flex items-center text-xs text-slate-500">
                              <Phone className="w-3 h-3 mr-1.5" /> {applicant.phone}
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-right">
                           <div className="flex justify-end space-x-2">
                             <button className="p-2 text-slate-400 hover:text-primary-600 hover:bg-slate-100 rounded-lg transition-colors" title="View Profile">
                               <Eye className="w-4 h-4" />
                             </button>
                             <button className="p-2 text-slate-400 hover:text-primary-600 hover:bg-slate-100 rounded-lg transition-colors" title="More Actions">
                               <MoreHorizontal className="w-4 h-4" />
                             </button>
                           </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={5} className="px-6 py-8 text-center text-slate-500">
                        No applicants found matching your filters.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">{t.dash.overview}</h1>
            <p className="text-slate-500">{t.dash.welcome}, TechNova Hiring Team</p>
          </div>
          <button 
            onClick={() => setActiveView('POST_JOB')}
            className="flex items-center bg-primary-600 hover:bg-primary-700 text-white px-5 py-2.5 rounded-lg shadow-lg shadow-primary-500/30 transition-all"
          >
            <Plus className="w-5 h-5 mr-2" /> {t.dash.post_new}
          </button>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
           <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
             <div className="flex justify-between items-start">
               <div>
                 <p className="text-sm font-medium text-slate-500">{t.dash.active_jobs}</p>
                 <h3 className="text-3xl font-bold text-slate-900 mt-2">12</h3>
               </div>
               <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                 <Briefcase className="w-5 h-5" />
               </div>
             </div>
           </div>
           <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
             <div className="flex justify-between items-start">
               <div>
                 <p className="text-sm font-medium text-slate-500">{t.dash.total_applicants}</p>
                 <h3 className="text-3xl font-bold text-slate-900 mt-2">1,248</h3>
               </div>
               <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg">
                 <Users className="w-5 h-5" />
               </div>
             </div>
           </div>
           <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
             <div className="flex justify-between items-start">
               <div>
                 <p className="text-sm font-medium text-slate-500">{t.dash.views}</p>
                 <h3 className="text-3xl font-bold text-slate-900 mt-2">8.5k</h3>
               </div>
               <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
                 <Eye className="w-5 h-5" />
               </div>
             </div>
           </div>
           <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
             <div className="flex justify-between items-start">
               <div>
                 <p className="text-sm font-medium text-slate-500">{t.dash.interviewing}</p>
                 <h3 className="text-3xl font-bold text-slate-900 mt-2">18</h3>
               </div>
               <div className="p-2 bg-purple-50 text-purple-600 rounded-lg">
                 <CheckSquare className="w-5 h-5" />
               </div>
             </div>
           </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
           {/* Chart */}
           <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
             <h3 className="font-bold text-slate-900 mb-6">{t.dash.analytics}</h3>
             <div className="h-72">
               <ResponsiveContainer width="100%" height="100%">
                 <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                   <defs>
                     <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                       <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                       <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                     </linearGradient>
                   </defs>
                   <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                   <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                   <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                   <Tooltip 
                      contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                   />
                   <Area type="monotone" dataKey="views" stroke="#3b82f6" fillOpacity={1} fill="url(#colorViews)" />
                   <Area type="monotone" dataKey="applicants" stroke="#10b981" fill="#10b981" />
                 </AreaChart>
               </ResponsiveContainer>
             </div>
           </div>

           {/* Recent Applicants Feed */}
           <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
             <h3 className="font-bold text-slate-900 mb-4">{t.dash.recent_applicants}</h3>
             <div className="space-y-4">
                {[1,2,3,4,5].map((item) => (
                   <div key={item} className="flex items-center space-x-3 p-3 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer">
                      <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center font-bold text-slate-500">
                         {['JD', 'AS', 'MR', 'LK', 'OP'][item-1]}
                      </div>
                      <div className="flex-1">
                         <h4 className="text-sm font-semibold text-slate-900">Candidate Name</h4>
                         <p className="text-xs text-slate-500">Applied for: Senior React Engineer</p>
                      </div>
                      <button className="text-primary-600 text-xs font-medium">{t.dash.review}</button>
                   </div>
                ))}
             </div>
             <button className="w-full mt-4 text-center text-sm text-slate-500 hover:text-slate-900 font-medium">{t.dash.view_all_app}</button>
           </div>
        </div>

        {/* Active Jobs Table */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
           <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row justify-between sm:items-center gap-4">
              <h3 className="font-bold text-lg text-slate-900">{t.dash.manage_jobs}</h3>
              <div className="relative">
                 <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                 <input type="text" placeholder={t.common.search_listings} className="pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-primary-500" />
              </div>
           </div>
           <div className="overflow-x-auto">
             <table className="w-full text-left text-sm text-slate-600">
               <thead className="bg-slate-50 text-xs uppercase font-semibold text-slate-500">
                 <tr>
                   <th className="px-6 py-4">{t.dash.job_title}</th>
                   <th className="px-6 py-4">{t.dash.status}</th>
                   <th className="px-6 py-4">{t.dash.posted_date}</th>
                   <th className="px-6 py-4">{t.dash.applications}</th>
                   <th className="px-6 py-4 text-right">{t.dash.actions}</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-slate-100">
                 {MOCK_JOBS.slice(0, 3).map((job) => (
                   <tr key={job.id} className="hover:bg-slate-50 transition-colors">
                     <td className="px-6 py-4 font-medium text-slate-900">{job.title}</td>
                     <td className="px-6 py-4"><span className="px-2 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-medium">Active</span></td>
                     <td className="px-6 py-4">{job.postedAt}</td>
                     <td className="px-6 py-4 font-medium">
                       <button 
                         onClick={() => handleManageApplicants(job.title)}
                         className="text-primary-600 hover:underline flex items-center"
                       >
                         24 <Users className="w-3 h-3 ml-1" />
                       </button>
                     </td>
                     <td className="px-6 py-4 text-right">
                       <button className="text-primary-600 hover:underline mr-3">{t.dash.edit}</button>
                       <button className="text-slate-400 hover:text-red-500">{t.dash.close}</button>
                     </td>
                   </tr>
                 ))}
               </tbody>
             </table>
           </div>
        </div>

      </div>
    );
}