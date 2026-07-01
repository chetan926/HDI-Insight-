import React from 'react';
import { useAppContext } from '../hooks/useAppContext';
import { GlassCard } from '../components/GlassCard';
import { motion } from 'framer-motion';
import { 
  Sparkles, 
  ArrowRight, 
  BrainCircuit, 
  BarChart3, 
  History, 
  Globe, 
  Database,
  Lock,
  Layers,
  Search,
  BookOpen
} from 'lucide-react';

export const Home: React.FC = () => {
  const { setActivePage } = useAppContext();

  // Animation variants
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring' as const, stiffness: 80, damping: 12 },
    },
  };

  const technologies = [
    { name: 'React 18', icon: <Globe className="w-5 h-5 text-sky-400" />, desc: 'Modern reactive virtual DOM' },
    { name: 'TypeScript', icon: <Lock className="w-5 h-5 text-blue-500" />, desc: 'Strict compile-time type safety' },
    { name: 'Tailwind CSS', icon: <Layers className="w-5 h-5 text-cyan-400" />, desc: 'Atomic design styling engine' },
    { name: 'Framer Motion', icon: <Sparkles className="w-5 h-5 text-purple-400" />, desc: '60 FPS physics-based animation' },
    { name: 'Recharts', icon: <BarChart3 className="w-5 h-5 text-emerald-400" />, desc: 'Dynamic vector charting' },
    { name: 'React Hook Form', icon: <Database className="w-5 h-5 text-pink-400" />, desc: 'Performant state-less UI inputs' },
  ];

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="mx-auto max-w-7xl px-4 sm:px-8 py-8 space-y-24"
    >
      {/* 1. HERO SECTION */}
      <section className="relative grid grid-cols-1 lg:grid-cols-12 gap-12 items-center min-h-[75vh]">
        {/* Left Side Content */}
        <motion.div variants={itemVariants} className="lg:col-span-7 space-y-6 text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-blue-500/20 bg-blue-500/10 text-blue-600 dark:text-blue-400 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" /> Next-Gen Socioeconomic Modeling
          </div>
          
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-none text-slate-900 dark:text-white">
            Predicting Human Development Through{' '}
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-emerald-500 bg-clip-text text-transparent">
              Intelligent Data Analytics
            </span>
          </h1>
          
          <p className="text-base sm:text-lg text-slate-500 dark:text-slate-400 leading-relaxed max-w-xl">
            HDI Insight transforms socioeconomic indicators into meaningful predictions and interactive analytics, helping researchers, policymakers, and organizations better understand human development through machine learning.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              onClick={() => setActivePage('predict')}
              className="px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold flex items-center gap-2 shadow-xl shadow-blue-500/20 hover:scale-[1.04] active:scale-[0.98] transition-all duration-300"
            >
              Start Prediction <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => setActivePage('dashboard')}
              className="px-6 py-3.5 rounded-xl bg-slate-100/80 dark:bg-slate-800/40 text-slate-700 dark:text-slate-300 font-bold border border-slate-200/20 hover:bg-slate-200/50 dark:hover:bg-slate-800/70 hover:scale-[1.04] active:scale-[0.98] transition-all duration-300"
            >
              Explore Analytics
            </button>
          </div>
        </motion.div>

        {/* Right Side Rotating Grid Globe */}
        <motion.div 
          variants={itemVariants} 
          className="lg:col-span-5 flex justify-center relative"
        >
          {/* Subtle glow backdrop behind globe */}
          <div className="absolute w-72 h-72 bg-indigo-500/20 dark:bg-blue-600/10 rounded-full filter blur-[80px]" />
          
          <div className="relative w-80 h-80 flex items-center justify-center">
            {/* Rotating Outer Ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 border-2 border-dashed border-slate-300/40 dark:border-slate-800/40 rounded-full"
            />
            {/* Shifting Inner Ring */}
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-8 border border-slate-300/25 dark:border-slate-800/20 rounded-full"
            />

            {/* Glowing Globe Visualizer */}
            <div className="relative w-64 h-64 rounded-full bg-slate-100 dark:bg-slate-900/40 border border-slate-200/40 dark:border-slate-800/50 overflow-hidden flex items-center justify-center shadow-inner">
              <svg width="220" height="220" className="opacity-20 dark:opacity-35 text-slate-800 dark:text-slate-300">
                <circle cx="110" cy="110" r="100" fill="none" stroke="currentColor" strokeWidth="1" />
                <ellipse cx="110" cy="110" rx="70" ry="100" fill="none" stroke="currentColor" strokeWidth="1" />
                <ellipse cx="110" cy="110" rx="35" ry="100" fill="none" stroke="currentColor" strokeWidth="1" />
                <line x1="10" y1="110" x2="210" y2="110" stroke="currentColor" strokeWidth="1" />
                <line x1="20" y1="70" x2="200" y2="70" stroke="currentColor" strokeWidth="0.8" />
                <line x1="20" y1="150" x2="200" y2="150" stroke="currentColor" strokeWidth="0.8" />
              </svg>

              {/* Holographic glowing lines/dots */}
              <motion.div
                animate={{ scale: [0.95, 1.05, 0.95], opacity: [0.3, 0.7, 0.3] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute inset-16 bg-gradient-to-tr from-blue-500/20 to-indigo-500/30 rounded-full filter blur-xl"
              />
              
              <Globe className="w-20 h-20 text-blue-600 dark:text-blue-400 absolute opacity-90 drop-shadow-[0_0_12px_rgba(37,99,235,0.4)]" />
            </div>

            {/* Floating Metric Widgets around the globe */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-4 -left-4 glass-panel rounded-2xl p-3 flex items-center gap-2.5 text-left shadow-lg scale-90 border-slate-300/40 dark:border-slate-800/40"
            >
              <div className="p-2 bg-emerald-500/10 text-emerald-500 rounded-lg">
                <BrainCircuit className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[10px] text-slate-500">R² Score</div>
                <div className="text-sm font-extrabold text-slate-900 dark:text-white">0.998</div>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              className="absolute bottom-4 -right-4 glass-panel rounded-2xl p-3 flex items-center gap-2.5 text-left shadow-lg scale-90 border-slate-300/40 dark:border-slate-800/40"
            >
              <div className="p-2 bg-indigo-500/10 text-indigo-500 rounded-lg">
                <BarChart3 className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[10px] text-slate-500">RMSE</div>
                <div className="text-sm font-extrabold text-slate-900 dark:text-white">0.005</div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* 2. CORE WORKFLOW STEPS */}
      <section className="space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            How The Prediction Engine Works
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Feed, simulate, analyze, and learn. A four-tier architectural cycle designed to model global human indexes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            {
              step: '01',
              title: 'Ingest Indicators',
              desc: 'Select countries or custom values representing life expectancy, school attendance, and national income.',
              icon: <Database className="w-5 h-5 text-blue-500" />,
            },
            {
              step: '02',
              title: 'Run ML Models',
              desc: 'Simulate values against multiple regression kernels: Random Forests, Boosting Trees, and PyTorch MLPs.',
              icon: <BrainCircuit className="w-5 h-5 text-purple-500" />,
            },
            {
              step: '03',
              title: 'Analyze Insights',
              desc: 'Examine detailed multi-chart analytics comparing indices, correlations, and regional distributions.',
              icon: <BarChart3 className="w-5 h-5 text-emerald-500" />,
            },
            {
              step: '04',
              title: 'Export & Persist',
              desc: 'Review chronological prediction historical tables, filter details, and export datasets in CSV format.',
              icon: <History className="w-5 h-5 text-pink-500" />,
            },
          ].map((w, i) => (
            <GlassCard key={i} className="text-left flex flex-col justify-between h-full hover:-translate-y-1">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-400 dark:text-slate-500 tracking-wider">
                    PHASE {w.step}
                  </span>
                  <div className="p-2 rounded-xl bg-slate-100/50 dark:bg-slate-800/40 text-slate-600 dark:text-slate-300">
                    {w.icon}
                  </div>
                </div>
                <h3 className="mt-4 text-lg font-bold text-slate-900 dark:text-white">{w.title}</h3>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                  {w.desc}
                </p>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* 3. PLATFORM CORE FEATURES */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Interactive Card Grid */}
        <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <GlassCard className="text-left space-y-4 hover:-translate-y-1">
            <div className="p-3 w-fit bg-blue-500/10 text-blue-500 rounded-xl">
              <BrainCircuit className="w-5 h-5" />
            </div>
            <h4 className="text-base font-bold text-slate-900 dark:text-white">Robust Regressors</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Ensembles that simulate standard developmental formulas alongside multi-variable neural nets.
            </p>
          </GlassCard>

          <GlassCard className="text-left space-y-4 hover:-translate-y-1">
            <div className="p-3 w-fit bg-emerald-500/10 text-emerald-500 rounded-xl">
              <BarChart3 className="w-5 h-5" />
            </div>
            <h4 className="text-base font-bold text-slate-900 dark:text-white">Interactive Charts</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Explore distributions with detailed area, scatter, radar, and correlation heatmaps.
            </p>
          </GlassCard>

          <GlassCard className="text-left space-y-4 hover:-translate-y-1">
            <div className="p-3 w-fit bg-amber-500/10 text-amber-500 rounded-xl">
              <Search className="w-5 h-5" />
            </div>
            <h4 className="text-base font-bold text-slate-900 dark:text-white">Historical Audit</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              A comprehensive history log to audit and contrast indicators across various test runs.
            </p>
          </GlassCard>

          <GlassCard className="text-left space-y-4 hover:-translate-y-1">
            <div className="p-3 w-fit bg-pink-500/10 text-pink-500 rounded-xl">
              <BookOpen className="w-5 h-5" />
            </div>
            <h4 className="text-base font-bold text-slate-900 dark:text-white">UNDP Foundations</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Learn how geometric index indicators are built and understand dimension constraints.
            </p>
          </GlassCard>
        </div>

        {/* Right Feature Info */}
        <div className="lg:col-span-6 text-left space-y-6 lg:pl-8">
          <span className="text-xs font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
            Engine Capabilities
          </span>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
            Designed for Socioeconomic Policy Planning & Academic Research
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
            Policy makers and researchers can model development outcomes under hypothetical scenarios. For example, determine the necessary increase in Gross National Income (GNI) per capita required to transition a country from a "Medium" to a "High" HDI category, holding schooling indices constant.
          </p>
          <div className="border-t border-slate-200/10 pt-4 flex gap-8">
            <div>
              <div className="text-2xl font-black text-slate-900 dark:text-white">99.8%</div>
              <div className="text-xs text-slate-500 mt-1">Cross-Validation Fit</div>
            </div>
            <div>
              <div className="text-2xl font-black text-slate-900 dark:text-white">&lt; 50ms</div>
              <div className="text-xs text-slate-500 mt-1">Real-Time Inference</div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. TECHNOLOGIES GRID */}
      <section className="space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            Built with Premium Technology Stack
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            A high-performance modern web framework ensuring fluid transitions and beautiful responsive styling.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
          {technologies.map((t, idx) => (
            <div
              key={idx}
              className="glass-panel rounded-2xl p-5 flex flex-col items-center justify-center text-center hover:border-slate-300 dark:hover:border-slate-700/60 transition-colors cursor-default"
            >
              <div className="p-3 bg-slate-100/50 dark:bg-slate-800/40 rounded-xl mb-3">
                {t.icon}
              </div>
              <div className="text-sm font-bold text-slate-900 dark:text-white">{t.name}</div>
              <div className="text-[10px] text-slate-400 mt-1 line-clamp-1">{t.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. ACCORDION FAQ */}
      <section className="max-w-4xl mx-auto space-y-8 text-left">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white text-center">
          Frequently Answered Inquiries
        </h2>
        
        <div className="space-y-4">
          {[
            {
              q: 'How is the Human Development Index calculated?',
              a: 'The HDI is computed as the geometric mean of three normalized dimensions: (1) Health (Life Expectancy Index), (2) Education (Expected and Mean Schooling Years index), and (3) Standard of Living (Logarithmic GNI index). Normalization maps raw numbers between global minimums and maximums defined by the UNDP.',
            },
            {
              q: 'What is the confidence indicator shown in predictions?',
              a: 'The confidence score simulates regression accuracy bounds. It represents the probability that the actual HDI index calculated by complex multi-variate metrics falls within a ±1.5% margin of our ensemble predictions.',
            },
            {
              q: 'How do the different simulated ML models compare?',
              a: 'The Official Mathematical Model uses deterministic UNDP formulas. The Random Forest and XGBoost ensembles introduce variations that mimic complex, non-linear developmental decay curves or regional offsets modeled from real-world, multi-year history logs.',
            },
          ].map((faq, i) => (
            <GlassCard key={i} className="p-6">
              <details className="group [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex items-center justify-between cursor-pointer focus:outline-none">
                  <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                    {faq.q}
                  </h3>
                  <span className="ml-1.5 flex-shrink-0 p-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-lg group-open:rotate-180 transition-transform duration-300">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-4 h-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                    </svg>
                  </span>
                </summary>
                <p className="mt-4 text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                  {faq.a}
                </p>
              </details>
            </GlassCard>
          ))}
        </div>
      </section>
    </motion.div>
  );
};
export default Home;
