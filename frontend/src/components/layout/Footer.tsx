import React from 'react';
import { useAppContext, type PageId } from '../../hooks/useAppContext';
import { Github, Globe, Mail, ChevronRight } from 'lucide-react';
import { Logo } from './Logo';
import toast from 'react-hot-toast';

export const Footer: React.FC = () => {
  const { setActivePage } = useAppContext();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const emailInput = (e.target as HTMLFormElement).elements.namedItem('email') as HTMLInputElement;
    if (emailInput && emailInput.value) {
      toast.success('Successfully subscribed to reports!', {
        id: 'subscribe-toast',
      });
      emailInput.value = '';
    }
  };

  return (
    <footer className="w-full px-4 sm:px-8 py-8 transition-colors duration-300">
      <div className="mx-auto max-w-7xl glass-panel rounded-[24px] px-6 sm:px-10 py-12 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 text-left">
        
        {/* Logo & Description */}
        <div className="md:col-span-5 flex flex-col justify-between">
          <div className="flex flex-col text-left">
            <div className="flex items-center gap-2">
              <Logo size="sm" />
              <span className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
                HDI Insight
              </span>
            </div>
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 mt-1.5">
              Intelligent Human Development Analysis
            </span>
            <p className="mt-4 text-sm text-slate-500 dark:text-slate-400 max-w-md leading-relaxed">
              Empowering evidence-based decision making through machine learning, analytics, and human development insights.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800/40 text-slate-500 hover:text-slate-900 dark:hover:text-white border border-slate-200/10 hover:border-slate-300 dark:hover:border-slate-700 transition-all duration-300"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://portfolio.com"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800/40 text-slate-500 hover:text-slate-900 dark:hover:text-white border border-slate-200/10 hover:border-slate-300 dark:hover:border-slate-700 transition-all duration-300"
              >
                <Globe className="w-4 h-4" />
              </a>
              <a
                href="mailto:contact@hdi.ai"
                className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800/40 text-slate-500 hover:text-slate-900 dark:hover:text-white border border-slate-200/10 hover:border-slate-300 dark:hover:border-slate-700 transition-all duration-300"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h4 className="text-xs font-extrabold uppercase tracking-widest text-slate-400 dark:text-slate-500">
              System Modules
            </h4>
            <ul className="mt-4 space-y-2 text-sm">
              {[
                { label: 'Platform Home', id: 'home' as PageId },
                { label: 'HDI Predictor Simulator', id: 'predict' as PageId },
                { label: 'Analytics Dashboard', id: 'dashboard' as PageId },
                { label: 'Prediction History', id: 'history' as PageId },
                { label: 'ML Model Insights', id: 'model-info' as PageId },
              ].map((link, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => setActivePage(link.id)}
                    className="text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-200"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter Subscribe */}
          <div className="md:col-span-4">
            <h4 className="text-xs font-extrabold uppercase tracking-widest text-slate-400 dark:text-slate-500">
              Subscribe to Insights
            </h4>
            <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
              Receive updates on new predictive models, actual UN statistics, and developmental indicators.
            </p>
            <form onSubmit={handleSubscribe} className="mt-4 flex gap-2">
              <input
                required
                type="email"
                placeholder="email@example.com"
                className="flex-1 px-4 py-2.5 text-sm rounded-xl glass-input outline-none text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-600"
              />
              <button
                type="submit"
                className="p-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold flex items-center justify-center shadow-lg shadow-blue-500/20 hover:scale-[1.04] transition-all duration-300"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>

        {/* Divider & Copyright */}
        <div className="mt-12 pt-6 border-t border-slate-200/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400 dark:text-slate-500">
          <span>&copy; {new Date().getFullYear()} HDI Insight. All rights reserved.</span>
          <div className="flex gap-6">
            <span className="hover:text-slate-600 dark:hover:text-slate-300 cursor-pointer transition-colors">Privacy Policy</span>
            <span className="hover:text-slate-600 dark:hover:text-slate-300 cursor-pointer transition-colors">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
