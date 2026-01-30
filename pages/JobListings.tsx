import React, { useState } from 'react';
import { Filter, Search, ChevronDown, Check } from 'lucide-react';
import JobCard from '../components/JobCard';
import { MOCK_JOBS } from '../constants';
import { ViewState } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

interface JobListingsProps {
  onNavigate: (page: ViewState, id?: string) => void;
}

const JobListings: React.FC<JobListingsProps> = ({ onNavigate }) => {
  const { t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  
  // State for filters: { type: ['Full Time'], level: [], salary: [] }
  const [selectedFilters, setSelectedFilters] = useState<Record<string, string[]>>({
    type: [],
    level: [],
    salary: []
  });

  const toggleFilter = (category: string, value: string) => {
    setSelectedFilters(prev => {
      const current = prev[category] || [];
      const updated = current.includes(value)
        ? current.filter(item => item !== value)
        : [...current, value];
      return { ...prev, [category]: updated };
    });
  };

  const clearAllFilters = () => {
    setSelectedFilters({
      type: [],
      level: [],
      salary: []
    });
    setSearchTerm('');
  };

  // Filter sections using translations
  // We use fixed values for logic, and translated labels for display
  const filterSections = [
    { 
      id: 'type',
      title: t.common.job_type, 
      options: [
        { value: 'Full Time', label: t.filters.full_time },
        { value: 'Part Time', label: t.filters.part_time },
        { value: 'Contract', label: t.filters.contract },
        { value: 'Remote', label: t.filters.remote },
        { value: 'Internship', label: t.filters.internship }
      ] 
    },
    { 
      id: 'level',
      title: t.common.exp_level, 
      options: [
        { value: 'Entry Level', label: t.filters.entry_level },
        { value: 'Mid Level', label: t.filters.mid_level },
        { value: 'Senior Level', label: t.filters.senior_level },
        { value: 'Director', label: t.filters.director },
        { value: 'Executive', label: t.filters.executive }
      ] 
    },
    { 
      id: 'salary',
      title: t.common.salary_range, 
      options: [
        { value: '$50k - $80k', label: '$50k - $80k' },
        { value: '$80k - $120k', label: '$80k - $120k' },
        { value: '$120k - $150k', label: '$120k - $150k' },
        { value: '$150k+', label: '$150k+' }
      ] 
    },
  ];

  // Filtering Logic
  const filteredJobs = MOCK_JOBS.filter(job => {
    // 1. Search Term Filter
    const matchesSearch = 
      searchTerm === '' ||
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
      job.companyName.toLowerCase().includes(searchTerm.toLowerCase());
    
    // 2. Job Type Filter
    // If no types are selected, show all. Otherwise, check if job.type is in the selected list.
    const selectedTypes = selectedFilters['type'];
    const matchesType = selectedTypes.length === 0 || selectedTypes.includes(job.type);

    // Note: 'level' and 'salary' are visually toggleable but not strictly filtered 
    // because MOCK_JOBS doesn't have structured data for these fields to filter reliably.
    // In a real app, you would check job.experienceLevel or job.salaryRange against selection.
    
    return matchesSearch && matchesType;
  });

  return (
    <div className="bg-slate-50 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Mobile Filter Toggle */}
        <div className="md:hidden mb-4">
          <button className="w-full flex items-center justify-center space-x-2 bg-white p-3 rounded-lg border border-slate-200 shadow-sm text-slate-700 font-medium">
            <Filter className="w-5 h-5" />
            <span>{t.common.filters_sort}</span>
          </button>
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar Filters */}
          <aside className="hidden md:block w-64 flex-shrink-0 space-y-8">
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold text-slate-900">{t.common.filters}</h3>
                <button 
                  onClick={clearAllFilters}
                  className="text-xs text-primary-600 font-medium hover:underline"
                >
                  {t.common.clear_all}
                </button>
              </div>

              <div className="space-y-6">
                {filterSections.map((section) => (
                  <div key={section.id} className="border-b border-slate-100 last:border-0 pb-6 last:pb-0">
                    <h4 className="font-semibold text-sm text-slate-900 mb-3">{section.title}</h4>
                    <div className="space-y-2">
                      {section.options.map((option, optIdx) => {
                        const isSelected = selectedFilters[section.id].includes(option.value);
                        return (
                          <label key={optIdx} className="flex items-center cursor-pointer group select-none">
                            <input 
                              type="checkbox" 
                              className="hidden"
                              checked={isSelected}
                              onChange={() => toggleFilter(section.id, option.value)}
                            />
                            <div className={`relative flex items-center justify-center w-5 h-5 border-2 rounded transition-colors ${isSelected ? 'bg-primary-600 border-primary-600' : 'border-slate-300 bg-white group-hover:border-primary-500'}`}>
                               {isSelected && <Check className="w-3 h-3 text-white" />}
                            </div>
                            <span className={`ml-3 text-sm transition-colors ${isSelected ? 'text-slate-900 font-medium' : 'text-slate-600 group-hover:text-slate-900'}`}>
                              {option.label}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1">
            {/* Search Header */}
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm mb-6 flex flex-col sm:flex-row gap-4">
               <div className="flex-1 relative">
                 <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                 <input 
                    type="text"
                    placeholder={t.common.search_listings}
                    className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                 />
               </div>
               <div className="sm:w-48 relative">
                 <select className="w-full appearance-none pl-4 pr-10 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 text-slate-700 cursor-pointer">
                    <option>{t.common.sort_relevant}</option>
                    <option>{t.common.sort_newest}</option>
                    <option>{t.common.sort_salary}</option>
                 </select>
                 <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4 pointer-events-none" />
               </div>
            </div>

            {/* Results Info */}
            <div className="flex items-center justify-between mb-4">
               <h2 className="text-lg font-bold text-slate-900">
                 {t.common.showing} {filteredJobs.length} {t.common.jobs}
               </h2>
               <span className="text-sm text-slate-500">{t.common.based_prefs}</span>
            </div>

            {/* Job List */}
            <div className="space-y-4">
              {filteredJobs.length > 0 ? (
                filteredJobs.map(job => (
                  <JobCard 
                    key={job.id} 
                    job={job} 
                    onClick={() => onNavigate('JOB_DETAIL', job.id)} 
                  />
                ))
              ) : (
                <div className="text-center py-12 bg-white rounded-xl border border-slate-200 border-dashed">
                  <p className="text-slate-500">No jobs found matching your criteria.</p>
                  <button onClick={clearAllFilters} className="mt-2 text-primary-600 font-medium hover:underline">
                    Clear filters
                  </button>
                </div>
              )}
            </div>

            {/* Pagination */}
            {filteredJobs.length > 0 && (
              <div className="mt-8 flex justify-center">
                 <nav className="flex space-x-2">
                   <button className="px-3 py-1 rounded border border-slate-300 text-slate-500 bg-white hover:bg-slate-50">{t.common.prev}</button>
                   <button className="px-3 py-1 rounded bg-primary-600 text-white font-medium">1</button>
                   <button className="px-3 py-1 rounded border border-slate-300 text-slate-600 bg-white hover:bg-slate-50">2</button>
                   <button className="px-3 py-1 rounded border border-slate-300 text-slate-600 bg-white hover:bg-slate-50">3</button>
                   <span className="px-2 py-1 text-slate-400">...</span>
                   <button className="px-3 py-1 rounded border border-slate-300 text-slate-500 bg-white hover:bg-slate-50">{t.common.next}</button>
                 </nav>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobListings;