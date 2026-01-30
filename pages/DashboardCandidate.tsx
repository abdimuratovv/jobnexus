import React, { useState } from 'react';
import { 
  Briefcase, FileText, Bookmark, Bell, Settings, LogOut, 
  MoreVertical, Upload, User, MapPin, DollarSign, Download, Trash2, Filter,
  Users, CheckCircle
} from 'lucide-react';
import { MOCK_APPLICATIONS, MOCK_JOBS } from '../constants';
import { useLanguage } from '../contexts/LanguageContext';

type DashboardTab = 'OVERVIEW' | 'APPLICATIONS' | 'RESUME' | 'SAVED' | 'SETTINGS';

const DashboardCandidate: React.FC = () => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<DashboardTab>('OVERVIEW');
  const [appFilter, setAppFilter] = useState('All');

  const stats = [
    { 
      label: t.dash.applications || 'Applications', 
      value: MOCK_APPLICATIONS.length.toString(), 
      color: 'bg-blue-500',
      icon: FileText
    },
    { 
      label: t.dash.interviewing || 'Interviews', 
      value: MOCK_APPLICATIONS.filter(a => a.status === 'Interviewing').length.toString(), 
      color: 'bg-purple-500',
      icon: Users
    },
    { 
      label: 'Offers', 
      value: MOCK_APPLICATIONS.filter(a => a.status === 'Offer').length.toString(), 
      color: 'bg-emerald-500',
      icon: CheckCircle
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Applied': return 'bg-blue-100 text-blue-700 border border-blue-200';
      case 'Interviewing': return 'bg-purple-100 text-purple-700 border border-purple-200';
      case 'Offer': return 'bg-emerald-100 text-emerald-700 border border-emerald-200';
      case 'Rejected': return 'bg-red-100 text-red-700 border border-red-200';
      default: return 'bg-slate-100 text-slate-700 border border-slate-200';
    }
  };

  const filteredApplications = MOCK_APPLICATIONS.filter(app => 
    appFilter === 'All' || app.status === appFilter
  );

  const renderSidebarItem = (id: DashboardTab, label: string, Icon: React.ElementType) => (
    <button 
      onClick={() => setActiveTab(id)}
      className={`flex w-full items-center px-4 py-3 text-sm font-medium rounded-lg transition-all duration-200 ${
        activeTab === id 
          ? 'bg-primary-50 text-primary-700 shadow-sm' 
          : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
      }`}
    >
      <Icon className={`w-5 h-5 mr-3 ${activeTab === id ? 'text-primary-600' : 'text-slate-400'}`} /> 
      {label}
    </button>
  );

  const ApplicationsTable = ({ limit }: { limit?: number }) => {
    const data = limit ? filteredApplications.slice(0, limit) : filteredApplications;
    
    return (
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4">
          <h3 className="font-bold text-lg text-slate-900">{limit ? t.dash.recent_apps : t.dash.my_apps}</h3>
          {!limit && (
            <div className="flex items-center space-x-2">
               <Filter className="w-4 h-4 text-slate-400" />
               <select 
                  className="text-sm border-slate-200 rounded-lg text-slate-600 focus:ring-primary-500 border p-2 bg-slate-50 outline-none"
                  value={appFilter}
                  onChange={(e) => setAppFilter(e.target.value)}
               >
                  <option value="All">All Status</option>
                  <option value="Applied">Applied</option>
                  <option value="Interviewing">Interviewing</option>
                  <option value="Offer">Offer</option>
                  <option value="Rejected">Rejected</option>
               </select>
            </div>
          )}
        </div>
        <div className="overflow-x-auto">
          {data.length > 0 ? (
            <table className="w-full text-left text-sm text-slate-600">
              <thead className="bg-slate-50 text-xs uppercase font-semibold text-slate-500">
                <tr>
                  <th className="px-6 py-4">{t.dash.job_role}</th>
                  <th className="px-6 py-4">{t.dash.date_applied}</th>
                  <th className="px-6 py-4">{t.dash.status}</th>
                  <th className="px-6 py-4 text-right">{t.dash.actions}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {data.map((app) => (
                  <tr key={app.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <div className="w-10 h-10 rounded-lg bg-indigo-100 text-indigo-600 flex items-center justify-center mr-3 flex-shrink-0 font-bold">
                          {app.companyName.charAt(0)}
                        </div>
                        <div>
                          <div className="font-semibold text-slate-900">{app.jobTitle}</div>
                          <div className="text-xs text-slate-500">{app.companyName}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 font-medium text-slate-500">{app.dateApplied}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${getStatusColor(app.status)}`}>
                        {app.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="p-2 text-slate-400 hover:text-primary-600 rounded-full hover:bg-slate-100 transition-colors">
                        <MoreVertical className="w-5 h-5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="p-8 text-center text-slate-500">
              No applications found matching your filter.
            </div>
          )}
        </div>
        {limit && filteredApplications.length > limit && (
          <div className="p-4 border-t border-slate-100 bg-slate-50 text-center">
            <button 
              onClick={() => setActiveTab('APPLICATIONS')}
              className="text-sm font-medium text-primary-600 hover:text-primary-700 hover:underline"
            >
              {t.common.view_all}
            </button>
          </div>
        )}
      </div>
    );
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'OVERVIEW':
        return (
          <div className="space-y-6">
            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {stats.map((stat, i) => {
                const bgClass = stat.color.replace('500', '100');
                const textClass = stat.color.replace('bg-', 'text-').replace('500', '600');
                
                return (
                  <div key={i} className="bg-white rounded-xl p-6 shadow-sm border border-slate-200 flex items-center justify-between relative overflow-hidden group hover:shadow-md transition-shadow">
                    <div className="relative z-10">
                      <p className="text-sm font-medium text-slate-500">{stat.label}</p>
                      <p className="text-3xl font-bold text-slate-900 mt-2">{stat.value}</p>
                    </div>
                    <div className={`w-12 h-12 rounded-xl ${bgClass} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                      <stat.icon className={`w-6 h-6 ${textClass}`} />
                    </div>
                    <div className={`absolute right-0 top-0 w-24 h-24 ${stat.color} opacity-5 rounded-bl-full -mr-4 -mt-4`}></div>
                  </div>
                );
              })}
            </div>

            {/* Recent Apps */}
            <ApplicationsTable limit={3} />

            {/* Recommended */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-bold text-lg text-slate-900">{t.dash.recommended}</h3>
                <button className="text-primary-600 text-sm font-medium hover:underline">{t.common.view_all}</button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {MOCK_JOBS.slice(0, 2).map(job => (
                  <div key={job.id} className="p-4 border border-slate-100 rounded-xl hover:border-primary-200 hover:shadow-sm transition-all cursor-pointer bg-slate-50/50">
                     <div className="flex items-start justify-between">
                        <div className="flex items-center space-x-3">
                          <img src={job.companyLogo} alt={job.companyName} className="w-10 h-10 rounded-lg object-cover" />
                          <div>
                            <h4 className="font-semibold text-slate-900 text-sm">{job.title}</h4>
                            <p className="text-xs text-slate-500">{job.companyName}</p>
                          </div>
                        </div>
                        <button className="text-primary-600 text-xs font-medium px-3 py-1.5 bg-primary-50 rounded-lg hover:bg-primary-100 transition-colors">
                          {t.common.apply_now}
                        </button>
                     </div>
                     <div className="mt-3 flex items-center space-x-4 text-xs text-slate-500">
                        <span className="flex items-center"><MapPin className="w-3 h-3 mr-1" /> {job.location}</span>
                        <span className="flex items-center"><DollarSign className="w-3 h-3 mr-1" /> {job.salaryRange}</span>
                     </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'APPLICATIONS':
        return <ApplicationsTable />;

      case 'RESUME':
        return (
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8">
            <h2 className="text-xl font-bold text-slate-900 mb-6">{t.dash.my_resume}</h2>
            
            <div className="border-2 border-dashed border-slate-300 rounded-xl p-8 text-center hover:bg-slate-50 transition-colors cursor-pointer group">
              <div className="w-16 h-16 bg-primary-50 text-primary-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <Upload className="w-8 h-8" />
              </div>
              <h3 className="font-semibold text-slate-900">Upload New Resume</h3>
              <p className="text-sm text-slate-500 mt-2 max-w-xs mx-auto">Drag and drop your PDF or DOCX file here, or click to browse files.</p>
            </div>

            <div className="mt-8">
              <h3 className="font-semibold text-slate-900 mb-4">Current Resume</h3>
              <div className="flex items-center justify-between p-4 border border-slate-200 rounded-xl bg-slate-50">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-red-100 text-red-600 rounded-lg flex items-center justify-center">
                    <FileText className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-medium text-slate-900">John_Doe_CV_2024.pdf</p>
                    <p className="text-xs text-slate-500">Uploaded on Oct 15, 2023 • 2.4 MB</p>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <button className="p-2 text-slate-500 hover:text-primary-600 hover:bg-white rounded-lg transition-colors">
                    <Download className="w-5 h-5" />
                  </button>
                  <button className="p-2 text-slate-500 hover:text-red-600 hover:bg-white rounded-lg transition-colors">
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        );

      case 'SAVED':
        return (
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <h2 className="text-xl font-bold text-slate-900 mb-6">{t.dash.saved_jobs}</h2>
            <div className="space-y-4">
              {MOCK_JOBS.slice(0, 3).map(job => (
                 <div key={job.id} className="flex flex-col md:flex-row md:items-center justify-between p-4 border border-slate-100 rounded-xl hover:border-primary-200 hover:shadow-sm transition-all">
                    <div className="flex items-center space-x-4 mb-4 md:mb-0">
                      <img src={job.companyLogo} alt={job.companyName} className="w-12 h-12 rounded-lg object-cover border border-slate-100" />
                      <div>
                        <h4 className="font-bold text-slate-900">{job.title}</h4>
                        <p className="text-sm text-slate-500">{job.companyName} • {job.location}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                       <span className="text-sm font-medium text-slate-600 bg-slate-100 px-3 py-1 rounded-full">{job.type}</span>
                       <button className="px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-lg hover:bg-primary-700 transition-colors">
                         {t.common.apply_now}
                       </button>
                       <button className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                         <Trash2 className="w-5 h-5" />
                       </button>
                    </div>
                 </div>
              ))}
            </div>
          </div>
        );

      case 'SETTINGS':
        return (
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8">
            <h2 className="text-xl font-bold text-slate-900 mb-6">{t.dash.settings}</h2>
            <form className="max-w-2xl space-y-6">
              <div className="flex items-center space-x-6 mb-8">
                <div className="w-24 h-24 rounded-full bg-slate-200 flex items-center justify-center text-3xl font-bold text-slate-500 relative">
                  JD
                  <button type="button" className="absolute bottom-0 right-0 p-1.5 bg-primary-600 text-white rounded-full shadow-lg hover:bg-primary-700 border-2 border-white">
                    <Upload className="w-4 h-4" />
                  </button>
                </div>
                <div>
                   <h3 className="font-medium text-slate-900">Profile Picture</h3>
                   <p className="text-sm text-slate-500">PNG, JPG up to 5MB</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">First Name</label>
                  <input type="text" defaultValue="John" className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">Last Name</label>
                  <input type="text" defaultValue="Doe" className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none" />
                </div>
              </div>

              <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">Email Address</label>
                  <input type="email" defaultValue="john.doe@example.com" className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none" />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">Professional Title</label>
                  <input type="text" defaultValue="Senior React Developer" className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none" />
                </div>

                <div className="pt-4 flex justify-end">
                  <button type="button" className="px-6 py-2 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700 shadow-md">
                    Save Changes
                  </button>
                </div>
            </form>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row gap-8">
          
          {/* Sidebar */}
          <aside className="w-full md:w-64 flex-shrink-0">
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden sticky top-24">
              <div className="p-6 border-b border-slate-100 bg-gradient-to-br from-slate-50 to-white">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-500 to-indigo-600 flex items-center justify-center text-white font-bold text-lg shadow-md shadow-primary-500/20">
                    JD
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 leading-tight">John Doe</h3>
                    <p className="text-xs text-slate-500 font-medium">React Developer</p>
                  </div>
                </div>
              </div>
              <nav className="p-4 space-y-1">
                {renderSidebarItem('OVERVIEW', t.dash.overview, Briefcase)}
                {renderSidebarItem('APPLICATIONS', t.dash.my_apps, FileText)}
                {renderSidebarItem('RESUME', t.dash.my_resume, User)}
                {renderSidebarItem('SAVED', t.dash.saved_jobs, Bookmark)}
                {renderSidebarItem('SETTINGS', t.dash.settings, Settings)}
                
                <div className="border-t border-slate-100 my-2 pt-2 mt-4">
                   <button 
                     onClick={() => alert('Signed out!')}
                     className="flex w-full items-center px-4 py-3 text-sm font-medium rounded-lg text-red-600 hover:bg-red-50 transition-colors"
                   >
                    <LogOut className="w-5 h-5 mr-3" /> {t.dash.sign_out}
                  </button>
                </div>
              </nav>
            </div>
          </aside>

          {/* Content Area */}
          <div className="flex-1 min-w-0">
            {renderContent()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardCandidate;