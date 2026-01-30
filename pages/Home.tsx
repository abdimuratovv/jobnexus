import React from 'react';
import { Search, MapPin, Briefcase, ArrowRight, TrendingUp, Users, Building } from 'lucide-react';
import JobCard from '../components/JobCard';
import { MOCK_JOBS, CATEGORIES } from '../constants';
import { ViewState } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

interface HomeProps {
  onNavigate: (page: ViewState, id?: string) => void;
}

const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  const { t } = useLanguage();

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-white pt-16 pb-20 lg:pt-24 lg:pb-28 overflow-hidden">
        {/* Abstract Background Element */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-primary-50 blur-3xl opacity-50"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-72 h-72 rounded-full bg-indigo-50 blur-3xl opacity-50"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary-50 text-primary-600 text-sm font-medium mb-6 animate-fade-in-up">
            <span className="flex h-2 w-2 rounded-full bg-primary-600 mr-2"></span>
            {t.hero.tag}
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 mb-6 leading-tight">
            {t.hero.title_start} <span className="text-primary-600">{t.hero.title_highlight_1}</span> <br />
            {t.hero.title_middle} <span className="text-indigo-600">{t.hero.title_highlight_2}</span>
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-slate-500 mb-10">
            {t.hero.subtitle}
          </p>

          {/* Search Box */}
          <div className="max-w-4xl mx-auto bg-white p-3 rounded-2xl shadow-xl shadow-slate-200/60 border border-slate-100 flex flex-col md:flex-row gap-3">
            <div className="flex-1 flex items-center px-4 bg-slate-50 rounded-xl">
              <Search className="w-5 h-5 text-slate-400 mr-3" />
              <input 
                type="text" 
                placeholder={t.hero.search_placeholder} 
                className="w-full bg-transparent border-none focus:ring-0 text-slate-900 placeholder-slate-400 py-3 outline-none"
              />
            </div>
            <div className="flex-1 flex items-center px-4 bg-slate-50 rounded-xl border-l-0 md:border-l border-white md:border-slate-200">
              <MapPin className="w-5 h-5 text-slate-400 mr-3" />
              <input 
                type="text" 
                placeholder={t.hero.location_placeholder} 
                className="w-full bg-transparent border-none focus:ring-0 text-slate-900 placeholder-slate-400 py-3 outline-none"
              />
            </div>
            <button 
              onClick={() => onNavigate('JOBS')}
              className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-3 rounded-xl font-semibold transition-all shadow-lg shadow-primary-500/30 flex items-center justify-center whitespace-nowrap"
            >
              {t.hero.search_button}
            </button>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-2 gap-8 md:grid-cols-4 border-t border-slate-100 pt-10">
            <div>
              <div className="text-3xl font-bold text-slate-900">25k+</div>
              <div className="text-sm text-slate-500 mt-1">{t.hero.stat_jobs}</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-slate-900">10k+</div>
              <div className="text-sm text-slate-500 mt-1">{t.hero.stat_companies}</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-slate-900">1M+</div>
              <div className="text-sm text-slate-500 mt-1">{t.hero.stat_candidates}</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-slate-900">98%</div>
              <div className="text-sm text-slate-500 mt-1">{t.hero.stat_hiring}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-8">
             <div>
               <h2 className="text-3xl font-bold text-slate-900">{t.common.popular_categories}</h2>
               <p className="text-slate-500 mt-2">{t.common.explore_cats}</p>
             </div>
             <button onClick={() => onNavigate('JOBS')} className="text-primary-600 font-medium hover:text-primary-700 flex items-center">
               {t.common.view_all} <ArrowRight className="w-4 h-4 ml-1" />
             </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {CATEGORIES.map((cat, idx) => (
              <div key={idx} className="group bg-slate-50 hover:bg-white border border-slate-100 hover:border-primary-200 p-6 rounded-xl transition-all hover:shadow-lg cursor-pointer text-center">
                <div className="w-12 h-12 mx-auto bg-white group-hover:bg-primary-50 rounded-full flex items-center justify-center mb-4 shadow-sm group-hover:shadow-none transition-colors">
                  <Briefcase className="w-6 h-6 text-slate-400 group-hover:text-primary-600 transition-colors" />
                </div>
                <h3 className="font-semibold text-slate-900 group-hover:text-primary-700">{cat.name}</h3>
                <p className="text-xs text-slate-400 mt-1">{cat.count} {t.common.jobs}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Jobs */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-bold text-slate-900">{t.common.featured_opps}</h2>
            <p className="text-slate-500 mt-4">{t.common.picked_jobs}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {MOCK_JOBS.slice(0, 4).map((job) => (
              <JobCard 
                key={job.id} 
                job={job} 
                onClick={() => onNavigate('JOB_DETAIL', job.id)}
                featured={true}
              />
            ))}
          </div>

          <div className="text-center mt-12">
             <button 
                onClick={() => onNavigate('JOBS')}
                className="inline-flex items-center justify-center px-6 py-3 border border-slate-200 rounded-lg text-slate-700 font-medium bg-white hover:bg-slate-50 transition-colors shadow-sm"
             >
               {t.common.load_more}
             </button>
          </div>
        </div>
      </section>
      
      {/* CTA */}
      <section className="py-20 bg-slate-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary-900 to-slate-900 opacity-90"></div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">{t.common.ready_step}</h2>
          <p className="text-slate-300 text-lg mb-8 max-w-2xl mx-auto">
            {t.common.join_text}
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
             <button 
               onClick={() => onNavigate('JOBS')}
               className="px-8 py-3 bg-primary-600 hover:bg-primary-500 text-white rounded-lg font-bold shadow-lg shadow-primary-900/50 transition-all transform hover:-translate-y-1"
             >
               {t.common.find_job}
             </button>
             <button 
                onClick={() => onNavigate('DASHBOARD_EMPLOYER')}
                className="px-8 py-3 bg-white hover:bg-slate-100 text-slate-900 rounded-lg font-bold shadow-lg transition-all transform hover:-translate-y-1"
             >
               {t.common.post_vacancy}
             </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;