import React from 'react';
import { useAppContext } from '../hooks/useAppContext';
import { GlassCard } from '../components/GlassCard';
import { AlertCircle, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';

export const NotFound: React.FC = () => {
  const { setActivePage } = useAppContext();

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-8 py-16 flex flex-col items-center justify-center min-h-[70vh]">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: 'spring', duration: 0.6 }}
        className="w-full max-w-md text-center"
      >
        <GlassCard className="p-10 flex flex-col items-center space-y-6">
          <div className="p-4 bg-rose-500/10 text-rose-500 rounded-full animate-bounce">
            <AlertCircle className="w-12 h-12" />
          </div>
          
          <div className="space-y-2">
            <h1 className="text-5xl font-black tracking-tight text-slate-900 dark:text-white">
              404
            </h1>
            <h2 className="text-lg font-bold text-slate-700 dark:text-slate-200">
              Dimensional Profile Lost
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              The socioeconomic index profile or path you are trying to query does not exist in our regression systems.
            </p>
          </div>

          <button
            onClick={() => setActivePage('home')}
            className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold flex items-center justify-center gap-2 shadow-lg shadow-blue-500/25 transition-all hover:scale-[1.03] active:scale-[0.98]"
          >
            <ArrowLeft className="w-4 h-4" /> Return Dashboard Home
          </button>
        </GlassCard>
      </motion.div>
    </div>
  );
};
export default NotFound;
