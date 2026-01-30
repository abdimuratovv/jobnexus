import React, { useState } from 'react';
import { Menu, X, Briefcase, User, Bell, Globe, Check } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { Language } from '../utils/translations';
import { MOCK_NOTIFICATIONS } from '../constants';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  onNavigate: (page: any) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeTab, onNavigate }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS);
  const { language, setLanguage, t } = useLanguage();

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const handleNotificationClick = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans text-slate-900">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            {/* Logo */}
            <div 
              className="flex items-center cursor-pointer" 
              onClick={() => onNavigate('HOME')}
            >
              <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center mr-2 shadow-lg shadow-primary-500/30">
                <Briefcase className="text-white w-5 h-5" />
              </div>
              <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary-700 to-primary-500">
                JobNexus
              </span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <button 
                onClick={() => onNavigate('HOME')}
                className={`text-sm font-medium transition-colors ${activeTab === 'HOME' ? 'text-primary-600' : 'text-slate-600 hover:text-slate-900'}`}
              >
                {t.nav.home}
              </button>
              <button 
                onClick={() => onNavigate('JOBS')}
                className={`text-sm font-medium transition-colors ${activeTab === 'JOBS' ? 'text-primary-600' : 'text-slate-600 hover:text-slate-900'}`}
              >
                {t.nav.findJobs}
              </button>
              <button 
                onClick={() => onNavigate('DASHBOARD_EMPLOYER')}
                className={`text-sm font-medium transition-colors ${activeTab === 'DASHBOARD_EMPLOYER' ? 'text-primary-600' : 'text-slate-600 hover:text-slate-900'}`}
              >
                {t.nav.employers}
              </button>
              <button 
                 onClick={() => onNavigate('DASHBOARD_ADMIN')}
                 className={`text-sm font-medium transition-colors ${activeTab === 'DASHBOARD_ADMIN' ? 'text-primary-600' : 'text-slate-600 hover:text-slate-900'}`}
              >
                {t.nav.admin}
              </button>
            </div>

            {/* Right Actions */}
            <div className="hidden md:flex items-center space-x-4">
              
              {/* Language Selector */}
              <div className="relative">
                <button 
                  onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
                  className="flex items-center space-x-1 text-slate-500 hover:text-primary-600 transition-colors focus:outline-none"
                >
                  <Globe className="w-4 h-4" />
                  <span className="text-sm font-medium uppercase">{language}</span>
                </button>
                
                {isLangMenuOpen && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setIsLangMenuOpen(false)}></div>
                    <div className="absolute right-0 top-full mt-2 w-32 bg-white rounded-lg shadow-xl border border-slate-100 p-1 z-50">
                      <button onClick={() => { setLanguage('en'); setIsLangMenuOpen(false); }} className={`block w-full text-left px-3 py-2 text-sm rounded-md ${language === 'en' ? 'bg-primary-50 text-primary-600' : 'text-slate-600 hover:bg-slate-50'}`}>English</button>
                      <button onClick={() => { setLanguage('ru'); setIsLangMenuOpen(false); }} className={`block w-full text-left px-3 py-2 text-sm rounded-md ${language === 'ru' ? 'bg-primary-50 text-primary-600' : 'text-slate-600 hover:bg-slate-50'}`}>Русский</button>
                      <button onClick={() => { setLanguage('uz'); setIsLangMenuOpen(false); }} className={`block w-full text-left px-3 py-2 text-sm rounded-md ${language === 'uz' ? 'bg-primary-50 text-primary-600' : 'text-slate-600 hover:bg-slate-50'}`}>O'zbek</button>
                      <button onClick={() => { setLanguage('kaa'); setIsLangMenuOpen(false); }} className={`block w-full text-left px-3 py-2 text-sm rounded-md ${language === 'kaa' ? 'bg-primary-50 text-primary-600' : 'text-slate-600 hover:bg-slate-50'}`}>Qaraqalpaq</button>
                    </div>
                  </>
                )}
              </div>

              {/* Notification Dropdown */}
              <div className="relative">
                <button 
                  onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
                  className="p-2 text-slate-500 hover:text-primary-600 transition-colors relative focus:outline-none"
                  title={t.nav.notifications}
                >
                  <Bell className="w-5 h-5" />
                  {unreadCount > 0 && (
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
                  )}
                </button>

                {isNotificationsOpen && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setIsNotificationsOpen(false)}></div>
                    <div className="absolute right-0 top-full mt-2 w-80 sm:w-96 bg-white rounded-xl shadow-xl border border-slate-100 z-50 overflow-hidden transform origin-top-right transition-all">
                      <div className="px-4 py-3 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                        <h3 className="font-semibold text-slate-900 text-sm">Notifications</h3>
                        {unreadCount > 0 && (
                          <button 
                            onClick={markAsRead} 
                            className="text-xs text-primary-600 hover:text-primary-700 font-medium flex items-center hover:underline"
                          >
                            <Check className="w-3 h-3 mr-1" /> Mark all read
                          </button>
                        )}
                      </div>
                      <div className="max-h-[24rem] overflow-y-auto custom-scrollbar">
                        {notifications.length > 0 ? (
                          notifications.map(notification => (
                            <div 
                              key={notification.id} 
                              onClick={() => handleNotificationClick(notification.id)}
                              className={`p-4 border-b border-slate-50 hover:bg-slate-50 transition-colors cursor-pointer relative ${!notification.read ? 'bg-blue-50/40' : ''}`}
                            >
                              <div className="flex justify-between items-start mb-1">
                                <h4 className={`text-sm ${!notification.read ? 'font-semibold text-slate-900' : 'font-medium text-slate-700'}`}>
                                  {notification.title}
                                </h4>
                                <span className="text-xs text-slate-400 whitespace-nowrap ml-2">{notification.time}</span>
                              </div>
                              <p className="text-xs text-slate-500 leading-relaxed pr-2">{notification.message}</p>
                              {!notification.read && (
                                <span className="absolute left-0 top-0 bottom-0 w-1 bg-primary-500"></span>
                              )}
                            </div>
                          ))
                        ) : (
                          <div className="p-8 text-center">
                            <Bell className="w-8 h-8 text-slate-200 mx-auto mb-2" />
                            <p className="text-slate-500 text-sm">No notifications</p>
                          </div>
                        )}
                      </div>
                      <div className="p-2 bg-slate-50 border-t border-slate-100 text-center">
                        <button className="text-xs text-slate-600 hover:text-primary-600 font-medium py-1 w-full">
                          View all history
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>
              
              <div className="h-6 w-px bg-slate-200 mx-2"></div>
              
              <button 
                onClick={() => onNavigate('DASHBOARD_CANDIDATE')}
                className="flex items-center space-x-2 text-slate-700 hover:text-primary-700"
              >
                <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center overflow-hidden border border-slate-300">
                   <User className="w-5 h-5 text-slate-500" />
                </div>
                <span className="text-sm font-medium">{t.nav.myAccount}</span>
              </button>
              <button 
                className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all shadow-md shadow-primary-500/20"
                onClick={() => onNavigate('DASHBOARD_EMPLOYER')}
              >
                {t.nav.postJob}
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-slate-500 hover:text-slate-900 p-2"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-slate-200">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <button onClick={() => { onNavigate('HOME'); setIsMobileMenuOpen(false); }} className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-primary-600 hover:bg-slate-50">{t.nav.home}</button>
              <button onClick={() => { onNavigate('JOBS'); setIsMobileMenuOpen(false); }} className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-primary-600 hover:bg-slate-50">{t.nav.findJobs}</button>
              <button onClick={() => { onNavigate('DASHBOARD_CANDIDATE'); setIsMobileMenuOpen(false); }} className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-primary-600 hover:bg-slate-50">{t.nav.myAccount}</button>
              <button onClick={() => { onNavigate('DASHBOARD_EMPLOYER'); setIsMobileMenuOpen(false); }} className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-primary-600 hover:bg-slate-50">{t.nav.employers}</button>
              
              <div className="border-t border-slate-100 pt-2 mt-2">
                 <p className="px-3 text-xs font-semibold text-slate-400 uppercase mb-2">Language</p>
                 <div className="flex space-x-2 px-3">
                    <button onClick={() => setLanguage('en')} className={`px-2 py-1 text-sm rounded ${language === 'en' ? 'bg-primary-100 text-primary-700' : 'bg-slate-100'}`}>EN</button>
                    <button onClick={() => setLanguage('ru')} className={`px-2 py-1 text-sm rounded ${language === 'ru' ? 'bg-primary-100 text-primary-700' : 'bg-slate-100'}`}>RU</button>
                    <button onClick={() => setLanguage('uz')} className={`px-2 py-1 text-sm rounded ${language === 'uz' ? 'bg-primary-100 text-primary-700' : 'bg-slate-100'}`}>UZ</button>
                    <button onClick={() => setLanguage('kaa')} className={`px-2 py-1 text-sm rounded ${language === 'kaa' ? 'bg-primary-100 text-primary-700' : 'bg-slate-100'}`}>QR</button>
                 </div>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 pt-12 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
            <div className="col-span-2 md:col-span-1">
              <div className="flex items-center mb-4">
                <div className="w-6 h-6 bg-primary-600 rounded flex items-center justify-center mr-2">
                  <Briefcase className="text-white w-3 h-3" />
                </div>
                <span className="text-lg font-bold text-slate-900">JobNexus</span>
              </div>
              <p className="text-slate-500 text-sm leading-relaxed">
                {t.hero.subtitle}
              </p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-4">{t.footer.candidates}</h3>
              <ul className="space-y-3">
                <li>
                  <button onClick={() => onNavigate('JOBS')} className="text-slate-500 hover:text-primary-600 text-sm text-left transition-colors">
                    {t.nav.findJobs}
                  </button>
                </li>
                <li>
                  <button onClick={() => onNavigate('DASHBOARD_CANDIDATE')} className="text-slate-500 hover:text-primary-600 text-sm text-left transition-colors">
                    {t.dash.my_resume}
                  </button>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-4">{t.footer.employers}</h3>
              <ul className="space-y-3">
                <li>
                  <button onClick={() => onNavigate('DASHBOARD_EMPLOYER')} className="text-slate-500 hover:text-primary-600 text-sm text-left transition-colors">
                    {t.nav.postJob}
                  </button>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-4">{t.footer.support}</h3>
              <ul className="space-y-3">
                <li>
                  <button onClick={() => onNavigate('HELP_CENTER')} className="text-slate-500 hover:text-primary-600 text-sm text-left transition-colors">
                    Help Center
                  </button>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-100 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-slate-400 text-sm">© 2024 JobNexus Inc. {t.footer.rights}</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;