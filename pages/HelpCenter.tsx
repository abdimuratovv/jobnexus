import React, { useState } from 'react';
import { Search, ChevronDown, ChevronUp, Mail, MessageSquare, FileQuestion, Shield, User, Briefcase, ArrowRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const FAQS = [
  {
    category: "General",
    question: "How do I apply for a job?",
    answer: "To apply for a job, navigate to the Jobs page, click on a job listing to view details, and then click the 'Apply Now' button. You can review your application status in your dashboard."
  },
  {
    category: "General",
    question: "Is JobNexus free for candidates?",
    answer: "Yes, JobNexus is completely free for job seekers. We only charge employers for posting premium job listings and accessing advanced candidate filtering tools."
  },
  {
    category: "Account",
    question: "How do I reset my password?",
    answer: "Go to the login page and click 'Forgot Password'. Follow the instructions sent to your email to reset your password. If you are logged in, you can change it in Settings."
  },
  {
    category: "Employers",
    question: "How much does it cost to post a job?",
    answer: "Basic job postings are free. Premium postings with higher visibility and access to our candidate database start at $99/month. Check our Employers dashboard for current pricing."
  },
  {
    category: "Account",
    question: "Can I edit my application after submitting?",
    answer: "Once an application is submitted, it cannot be edited to ensure fairness. However, you can withdraw your application and submit a new one if the job listing is still active."
  },
  {
    category: "Safety",
    question: "How do I report a suspicious job posting?",
    answer: "If you see a suspicious job posting, please click the 'Report' flag icon on the job details page. Our moderation team reviews all reports within 24 hours."
  }
];

const HelpCenter: React.FC = () => {
  const { t } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredFaqs = FAQS.filter(faq => 
    faq.question.toLowerCase().includes(searchQuery.toLowerCase()) || 
    faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="bg-slate-50 min-h-screen pb-12">
      {/* Hero Search Section */}
      <div className="bg-white border-b border-slate-200 py-16 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">
            How can we help you?
          </h1>
          <p className="text-slate-500 text-lg mb-8">
            Search our knowledge base or browse frequently asked questions.
          </p>
          <div className="relative max-w-2xl mx-auto">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-slate-400" />
            </div>
            <input
              type="text"
              className="block w-full pl-11 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:bg-white transition-all shadow-sm"
              placeholder="Search for answers (e.g., 'password', 'apply', 'pricing')"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Topic Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow cursor-pointer group">
            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center mb-4 group-hover:bg-blue-600 group-hover:text-white transition-colors">
              <User className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">Candidate Guide</h3>
            <p className="text-slate-500 text-sm mb-4">Learn how to create a standout profile, apply for jobs, and prepare for interviews.</p>
            <span className="text-primary-600 text-sm font-medium flex items-center">Read Articles <ArrowRight className="w-4 h-4 ml-1" /></span>
          </div>

          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow cursor-pointer group">
            <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-lg flex items-center justify-center mb-4 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
              <Briefcase className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">Employer Guide</h3>
            <p className="text-slate-500 text-sm mb-4">Tips for posting jobs, managing candidates, and using our recruitment tools effectively.</p>
            <span className="text-primary-600 text-sm font-medium flex items-center">Read Articles <ArrowRight className="w-4 h-4 ml-1" /></span>
          </div>

          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow cursor-pointer group">
            <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-lg flex items-center justify-center mb-4 group-hover:bg-purple-600 group-hover:text-white transition-colors">
              <Shield className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">Trust & Safety</h3>
            <p className="text-slate-500 text-sm mb-4">Guidelines on keeping your account secure and spotting fraudulent job listings.</p>
            <span className="text-primary-600 text-sm font-medium flex items-center">Read Articles <ArrowRight className="w-4 h-4 ml-1" /></span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* FAQs */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {filteredFaqs.length > 0 ? (
                filteredFaqs.map((faq, index) => (
                  <div key={index} className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
                    <button
                      className="w-full px-6 py-4 text-left flex justify-between items-center focus:outline-none hover:bg-slate-50 transition-colors"
                      onClick={() => setOpenIndex(openIndex === index ? null : index)}
                    >
                      <span className="font-semibold text-slate-800">{faq.question}</span>
                      {openIndex === index ? (
                        <ChevronUp className="w-5 h-5 text-slate-400" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-slate-400" />
                      )}
                    </button>
                    {openIndex === index && (
                      <div className="px-6 pb-4 pt-0">
                        <div className="h-px bg-slate-100 mb-4"></div>
                        <p className="text-slate-600 leading-relaxed">{faq.answer}</p>
                      </div>
                    )}
                  </div>
                ))
              ) : (
                <div className="text-center py-12 bg-white rounded-xl border border-slate-200 border-dashed">
                  <FileQuestion className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                  <p className="text-slate-500">No matching help articles found.</p>
                </div>
              )}
            </div>
          </div>

          {/* Contact Support */}
          <div>
            <div className="bg-indigo-900 rounded-2xl p-8 text-white relative overflow-hidden shadow-xl">
               <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 bg-indigo-700 rounded-full blur-3xl opacity-50"></div>
               <div className="absolute bottom-0 left-0 -ml-8 -mb-8 w-32 h-32 bg-primary-600 rounded-full blur-3xl opacity-50"></div>
               
               <div className="relative z-10">
                 <h3 className="text-xl font-bold mb-2">Still need help?</h3>
                 <p className="text-indigo-200 mb-8 text-sm">Our support team is available 24/7 to assist you with any issues.</p>
                 
                 <div className="space-y-4">
                   <button className="w-full flex items-center justify-center px-4 py-3 bg-white text-indigo-900 rounded-lg font-semibold hover:bg-indigo-50 transition-colors shadow-sm">
                     <MessageSquare className="w-5 h-5 mr-2" />
                     Start Live Chat
                   </button>
                   <button className="w-full flex items-center justify-center px-4 py-3 bg-indigo-800 text-white border border-indigo-700 rounded-lg font-semibold hover:bg-indigo-700 transition-colors">
                     <Mail className="w-5 h-5 mr-2" />
                     Email Support
                   </button>
                 </div>
               </div>
            </div>

            <div className="mt-6 bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
               <h4 className="font-bold text-slate-900 mb-2">Community Forum</h4>
               <p className="text-sm text-slate-500 mb-4">Join the conversation with other professionals and employers.</p>
               <button className="text-primary-600 text-sm font-medium hover:underline">Visit Community →</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HelpCenter;