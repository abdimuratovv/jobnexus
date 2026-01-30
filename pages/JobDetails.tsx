import React from 'react';
import { ArrowLeft, Share2, Bookmark, MapPin, DollarSign, Clock, Briefcase, CheckCircle } from 'lucide-react';
import { MOCK_JOBS } from '../constants';
import { ViewState } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

interface JobDetailsProps {
  jobId: string;
  onNavigate: (page: ViewState) => void;
}

const JobDetails: React.FC<JobDetailsProps> = ({ jobId, onNavigate }) => {
  const { t } = useLanguage();
  const job = MOCK_JOBS.find(j => j.id === jobId) || MOCK_JOBS[0]; // Fallback for dev

  const getTranslatedJobType = (type: string) => {
    switch (type) {
      case 'Full Time': return t.filters.full_time;
      case 'Part Time': return t.filters.part_time;
      case 'Contract': return t.filters.contract;
      case 'Remote': return t.filters.remote;
      case 'Internship': return t.filters.internship;
      default: return type;
    }
  };

  const getTranslatedTime = (time: string) => {
    if (time.includes('days ago')) return time.replace('days ago', t.time.days_ago);
    if (time.includes('hours ago')) return time.replace('hours ago', t.time.hours_ago);
    if (time.includes('week ago')) return time.replace('week ago', t.time.week_ago);
    if (time.includes('weeks ago')) return time.replace('weeks ago', t.time.week_ago); 
    if (time.includes('day ago')) return time.replace('day ago', t.time.day_ago);
    if (time.includes('hour ago')) return time.replace('hour ago', t.time.hour_ago);
    return time;
  };

  return (
    <div className="bg-slate-50 min-h-screen py-8">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back Nav */}
        <button 
          onClick={() => onNavigate('JOBS')}
          className="flex items-center text-slate-500 hover:text-slate-900 mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          {t.common.back_jobs}
        </button>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Main Job Content */}
          <div className="flex-1 space-y-6">
            
            {/* Header Card */}
            <div className="bg-white rounded-xl p-8 border border-slate-200 shadow-sm relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-primary-50 rounded-bl-full opacity-50 -mr-8 -mt-8"></div>
               
               <div className="relative z-10 flex flex-col md:flex-row md:items-start gap-6">
                 <img src={job.companyLogo} alt={job.companyName} className="w-20 h-20 rounded-xl border border-slate-100 shadow-sm bg-white object-cover" />
                 
                 <div className="flex-1">
                   <div className="flex justify-between items-start">
                     <div>
                       <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2">{job.title}</h1>
                       <div className="flex items-center text-primary-600 font-medium mb-4">
                         <span className="hover:underline cursor-pointer">{job.companyName}</span>
                       </div>
                     </div>
                     <div className="flex gap-2">
                       <button className="p-2 text-slate-400 hover:text-primary-600 hover:bg-primary-50 rounded-full transition-colors">
                         <Share2 className="w-5 h-5" />
                       </button>
                       <button className="p-2 text-slate-400 hover:text-primary-600 hover:bg-primary-50 rounded-full transition-colors">
                         <Bookmark className="w-5 h-5" />
                       </button>
                     </div>
                   </div>

                   <div className="flex flex-wrap gap-y-3 gap-x-6 text-sm text-slate-500">
                      <span className="flex items-center bg-slate-50 px-3 py-1 rounded-full border border-slate-100">
                        <MapPin className="w-4 h-4 mr-2 text-slate-400" /> {job.location === 'Remote' ? t.filters.remote : job.location}
                      </span>
                      <span className="flex items-center bg-slate-50 px-3 py-1 rounded-full border border-slate-100">
                        <Briefcase className="w-4 h-4 mr-2 text-slate-400" /> {getTranslatedJobType(job.type)}
                      </span>
                      <span className="flex items-center bg-slate-50 px-3 py-1 rounded-full border border-slate-100">
                        <DollarSign className="w-4 h-4 mr-2 text-slate-400" /> {job.salaryRange}
                      </span>
                      <span className="flex items-center bg-slate-50 px-3 py-1 rounded-full border border-slate-100">
                        <Clock className="w-4 h-4 mr-2 text-slate-400" /> {getTranslatedTime(job.postedAt)}
                      </span>
                   </div>
                 </div>
               </div>
            </div>

            {/* Description */}
            <div className="bg-white rounded-xl p-8 border border-slate-200 shadow-sm">
              <h2 className="text-xl font-bold text-slate-900 mb-6">{t.common.desc}</h2>
              <div className="prose prose-slate max-w-none text-slate-600">
                <p className="mb-4">{job.description}</p>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                </p>
                
                <h3 className="text-lg font-bold text-slate-900 mt-8 mb-4">{t.common.responsibilities}</h3>
                <ul className="space-y-2 list-none pl-0">
                  {[1,2,3].map(i => (
                    <li key={i} className="flex items-start">
                      <div className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-primary-500 mt-2 mr-3"></div>
                      <span>Collaborate with cross-functional teams to define, design, and ship new features.</span>
                    </li>
                  ))}
                </ul>

                <h3 className="text-lg font-bold text-slate-900 mt-8 mb-4">{t.common.requirements}</h3>
                <ul className="space-y-3">
                  {job.requirements.map((req, i) => (
                    <li key={i} className="flex items-start bg-slate-50 p-3 rounded-lg border border-slate-100">
                      <CheckCircle className="w-5 h-5 text-emerald-500 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-slate-700">{req}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Sidebar CTA */}
          <div className="lg:w-80 flex-shrink-0 space-y-6">
            <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm sticky top-24">
              <h3 className="font-bold text-slate-900 mb-2">{t.common.apply_now}?</h3>
              <p className="text-sm text-slate-500 mb-6">Read the requirements carefully before applying.</p>
              
              <button 
                className="w-full bg-primary-600 hover:bg-primary-700 text-white font-bold py-3 px-4 rounded-xl shadow-lg shadow-primary-500/30 transition-all transform hover:-translate-y-0.5 mb-3"
                onClick={() => alert('Application flow would start here')}
              >
                {t.common.apply_now}
              </button>
              <button className="w-full bg-white hover:bg-slate-50 text-slate-700 font-bold py-3 px-4 rounded-xl border border-slate-200 transition-colors">
                {t.common.save_later}
              </button>

              <div className="mt-6 pt-6 border-t border-slate-100">
                <h4 className="font-semibold text-sm text-slate-900 mb-3">{t.common.job_tags}</h4>
                <div className="flex flex-wrap gap-2">
                  {job.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 bg-slate-100 text-slate-600 text-xs rounded-full font-medium">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Safety Card */}
            <div className="bg-indigo-900 rounded-xl p-6 text-white shadow-lg relative overflow-hidden">
               <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-700 rounded-full blur-2xl opacity-50 -mr-6 -mt-6"></div>
               <h4 className="font-bold relative z-10 mb-2">{t.common.safety_tip}</h4>
               <p className="text-indigo-200 text-sm relative z-10">
                 {t.common.safety_msg}
               </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobDetails;