import React from 'react';
import { MapPin, Clock, DollarSign, Bookmark, Briefcase } from 'lucide-react';
import { Job } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

interface JobCardProps {
  job: Job;
  onClick: () => void;
  featured?: boolean;
}

const JobCard: React.FC<JobCardProps> = ({ job, onClick, featured }) => {
  const { t } = useLanguage();

  const getTranslatedLocation = (loc: string) => {
    if (loc === 'Remote') return t.filters.remote;
    if (loc.includes('Remote')) return t.filters.remote;
    return loc;
  };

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
    // Check specific patterns first
    if (time.includes('days ago')) return time.replace('days ago', t.time.days_ago);
    if (time.includes('hours ago')) return time.replace('hours ago', t.time.hours_ago);
    if (time.includes('weeks ago')) return time.replace('weeks ago', t.time.week_ago); // Approximate for plural weeks
    if (time.includes('week ago')) return time.replace('week ago', t.time.week_ago);
    if (time.includes('day ago')) return time.replace('day ago', t.time.day_ago);
    if (time.includes('hour ago')) return time.replace('hour ago', t.time.hour_ago);
    if (time === 'Just now') return t.time.just_now;
    return time;
  };

  return (
    <div 
      onClick={onClick}
      className={`
        relative group bg-white rounded-xl p-6 transition-all duration-300 cursor-pointer border
        ${featured ? 'border-primary-200 shadow-md shadow-primary-50' : 'border-slate-100 shadow-sm hover:shadow-md hover:border-primary-200'}
      `}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-4">
          <img 
            src={job.companyLogo} 
            alt={job.companyName} 
            className="w-12 h-12 rounded-lg object-cover border border-slate-100"
          />
          <div>
            <h3 className="text-lg font-semibold text-slate-900 group-hover:text-primary-600 transition-colors">
              {job.title}
            </h3>
            <p className="text-slate-500 text-sm font-medium">{job.companyName}</p>
          </div>
        </div>
        <button className="text-slate-300 hover:text-primary-500 transition-colors">
          <Bookmark className="w-5 h-5" />
        </button>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        {job.tags.slice(0, 3).map((tag, index) => (
          <span key={index} className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-600">
            {tag}
          </span>
        ))}
      </div>

      <div className="flex items-center justify-between text-sm text-slate-500 pt-4 border-t border-slate-50">
        <div className="flex flex-wrap gap-4">
          <div className="flex items-center">
            <MapPin className="w-4 h-4 mr-1.5 text-slate-400" />
            {getTranslatedLocation(job.location)}
          </div>
          <div className="flex items-center">
             <Briefcase className="w-4 h-4 mr-1.5 text-slate-400" />
             {getTranslatedJobType(job.type)}
          </div>
          <div className="flex items-center">
             <DollarSign className="w-4 h-4 mr-1.5 text-slate-400" />
             {job.salaryRange}
          </div>
        </div>
        <div className="flex items-center flex-shrink-0 ml-2">
          <Clock className="w-4 h-4 mr-1.5 text-slate-400" />
          {getTranslatedTime(job.postedAt)}
        </div>
      </div>
    </div>
  );
};

export default JobCard;