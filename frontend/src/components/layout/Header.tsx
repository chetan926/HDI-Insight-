import React, { useState, useEffect } from 'react';
import { useAppContext, type PageId } from '../../hooks/useAppContext';
import { fetchHealth } from '../../api/health';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon, Menu, X } from 'lucide-react';
import { Logo } from './Logo';
import clsx from 'clsx';

export const Header: React.FC = () => {
  const { theme, toggleTheme, activePage, setActivePage } = useAppContext();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isBackendOnline, setIsBackendOnline] = useState<'checking' | 'online' | 'offline'>('checking');

  useEffect(() => {
    const checkStatus = async () => {
      try {
        const res = await fetchHealth();
        if (res && res.status === 'healthy') {
          setIsBackendOnline('online');
        } else {
          setIsBackendOnline('offline');
        }
      } catch (err) {
        setIsBackendOnline('offline');
      }
    };
    checkStatus();
    const interval = setInterval(checkStatus, 30000);
    return () => clearInterval(interval);
  }, []);

  const navItems: { id: PageId; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'predict', label: 'Predictor' },
    { id: 'dashboard', label: 'Analytics' },
    { id: 'history', label: 'History' },
    { id: 'model-info', label: 'Model Info' },
    { id: 'about', label: 'About HDI' },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 w-full px-4 sm:px-8 py-4 transition-all duration-300">
        <div className="mx-auto max-w-7xl glass-panel rounded-2xl sm:rounded-[20px] px-4 sm:px-6 py-3 flex items-center justify-between">
          
          {/* Logo */}
          <div 
            onClick={() => setActivePage('home')}
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <Logo size="sm" className="group-hover:scale-105 transition-transform duration-200" />
            <div className="flex flex-col text-left">
              <span className="text-sm font-bold tracking-tight text-slate-800 dark:text-slate-100 leading-none">
                HDI Insight
              </span>
              <span className="text-[9px] text-slate-500 dark:text-slate-400 mt-0.5 leading-none font-medium">
                Intelligent Human Development Analysis
              </span>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                   key={item.id}
                  onClick={() => setActivePage(item.id)}
                  className={clsx(
                    'relative px-4 py-2 text-sm font-semibold transition-colors duration-200 rounded-xl',
                    isActive
                      ? 'text-blue-600 dark:text-blue-500'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  )}
                >
                  <span className="relative z-10">{item.label}</span>
                  {isActive && (
                    <motion.div
                      layoutId="activeNavTab"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 bg-slate-100 dark:bg-slate-800/60 rounded-xl border border-slate-200/30 dark:border-slate-700/30 -z-0"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Action Bar */}
          <div className="flex items-center gap-2">
            {/* Backend Status Badge */}
            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100/50 dark:bg-slate-800/50 border border-slate-200/10 text-xs font-semibold">
              {isBackendOnline === 'checking' && (
                <>
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-pulse" />
                  <span className="text-slate-500 dark:text-slate-400">Syncing...</span>
                </>
              )}
              {isBackendOnline === 'online' && (
                <>
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-emerald-600 dark:text-emerald-400">Backend Online</span>
                </>
              )}
              {isBackendOnline === 'offline' && (
                <>
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse" />
                  <span className="text-rose-600 dark:text-rose-400">Backend Offline</span>
                </>
              )}
            </div>

            {/* Theme Toggle */}
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={toggleTheme}
              className="p-2.5 rounded-xl bg-slate-100/50 dark:bg-slate-800/50 text-slate-600 dark:text-slate-300 border border-slate-200/20 dark:border-slate-700/20 hover:bg-slate-200/50 dark:hover:bg-slate-800 transition-colors"
              aria-label="Toggle Theme"
            >
              {theme === 'dark' ? (
                <motion.div
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  transition={{ type: 'spring' }}
                >
                  <Sun className="w-4 h-4 text-amber-400" />
                </motion.div>
              ) : (
                <motion.div
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  transition={{ type: 'spring' }}
                >
                  <Moon className="w-4 h-4 text-indigo-600" />
                </motion.div>
              )}
            </motion.button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2.5 rounded-xl bg-slate-100/50 dark:bg-slate-800/50 text-slate-600 dark:text-slate-300 border border-slate-200/20 dark:border-slate-700/20 hover:bg-slate-200/50 dark:hover:bg-slate-800 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-4 top-[84px] z-30 md:hidden glass-panel rounded-2xl p-4 flex flex-col gap-1.5 shadow-2xl"
          >
            {navItems.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActivePage(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={clsx(
                    'w-full text-left px-4 py-3 rounded-xl text-sm font-semibold transition-all flex items-center justify-between',
                    isActive
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/50'
                  )}
                >
                  {item.label}
                  {isActive && <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
export default Header;
