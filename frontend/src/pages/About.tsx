import React from 'react';
import { GlassCard } from '../components/GlassCard';
import { 
  Heart, 
  BookOpen, 
  DollarSign, 
  AlertTriangle,
  Lightbulb
} from 'lucide-react';

export const About: React.FC = () => {
  const dimensions = [
    {
      title: 'Long & Healthy Life',
      sub: 'Health Dimension',
      desc: 'Assessed by life expectancy at birth. A country is normalized against a minimum lifespan of 20 years and a maximum limit of 85 years.',
      metric: 'Life Expectancy Index (LEI)',
      icon: <Heart className="w-5 h-5 text-rose-500" />,
      color: 'border-rose-500/20 bg-rose-500/5',
    },
    {
      title: 'Knowledge Access',
      sub: 'Education Dimension',
      desc: 'Measured by compounding (1) Mean years of schooling (duration adults 25+ completed) and (2) Expected years of schooling (projected durations for enrolling children).',
      metric: 'Education Index (EI)',
      icon: <BookOpen className="w-5 h-5 text-indigo-500" />,
      color: 'border-indigo-500/20 bg-indigo-500/5',
    },
    {
      title: 'Standard of Living',
      sub: 'Wealth Dimension',
      desc: 'Assessed by Gross National Income per capita (PPP $). Normalization scales GNI logarithmically to reflect diminishing utility of high income thresholds.',
      metric: 'Income Index (II)',
      icon: <DollarSign className="w-5 h-5 text-emerald-500" />,
      color: 'border-emerald-500/20 bg-emerald-500/5',
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-8 py-8 space-y-16">
      {/* Title */}
      <div className="text-left space-y-2">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          About Human Development Index
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 max-w-2xl">
          An overview of the UNDP metric designed to benchmark national human capacities rather than GDP indices alone.
        </p>
      </div>

      {/* 1. Core Dimensions Cards */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {dimensions.map((d, idx) => (
          <GlassCard key={idx} className={`text-left space-y-4 border ${d.color}`}>
            <div className="p-3 w-fit rounded-xl bg-white dark:bg-slate-900/60 shadow-sm">
              {d.icon}
            </div>
            <div>
              <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest block">
                {d.sub}
              </span>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-1">{d.title}</h3>
              <p className="mt-2 text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed min-h-[100px]">
                {d.desc}
              </p>
            </div>
            <div className="pt-3 border-t border-slate-200/10 text-xs font-semibold text-slate-600 dark:text-slate-400">
              Indicator: <span className="font-bold text-slate-900 dark:text-white">{d.metric}</span>
            </div>
          </GlassCard>
        ))}
      </section>

      {/* 2. Index formulas */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        
        {/* Math explanation (7 columns) */}
        <div className="lg:col-span-7 space-y-6 text-left">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            Standard UNDP Mathematical Index Formula
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
            The composite HDI is computed as the geometric mean of three dimension indices. The geometric mean ensures index scores are balanced; poor metrics in one dimension cannot be easily compensated for by high scores in another.
          </p>

          <div className="space-y-4 pt-2">
            {[
              {
                title: '1. Life Expectancy Index (LEI)',
                eq: 'LEI = (Actual Life Expectancy - 20) / (85 - 20)',
              },
              {
                title: '2. Education Index (EI)',
                eq: 'EI = (Mean Schooling Index + Expected Schooling Index) / 2\n• Mean Schooling Index = Mean Schooling Years / 15\n• Expected Schooling Index = Expected Schooling Years / 18',
              },
              {
                title: '3. Income Index (II)',
                eq: 'II = (ln(GNI per Capita) - ln(100)) / (ln(75,000) - ln(100))',
              },
              {
                title: '4. Composite HDI Formula',
                eq: 'HDI = ∛(LEI × EI × II)',
              },
            ].map((eqBlock, idx) => (
              <div 
                key={idx} 
                className="p-4.5 rounded-2xl bg-slate-100/50 dark:bg-slate-900/30 border border-slate-200/10 font-mono text-xs sm:text-sm text-slate-800 dark:text-slate-200"
              >
                <div className="font-bold text-blue-600 dark:text-blue-400 mb-1.5 font-sans">
                  {eqBlock.title}
                </div>
                <div className="whitespace-pre-line leading-relaxed">
                  {eqBlock.eq}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Limitations & Advantages (5 columns) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Advantage */}
          <GlassCard className="text-left space-y-4 border-emerald-500/10 bg-emerald-500/5">
            <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
              <Lightbulb className="w-5 h-5 shrink-0" />
              <h4 className="text-sm font-extrabold uppercase tracking-wider">Key Strengths</h4>
            </div>
            <ul className="space-y-2 text-xs text-slate-500 dark:text-slate-400 leading-relaxed list-disc pl-4">
              <li>Broadens the definition of development beyond mere economic output.</li>
              <li>Combines standard educational, health, and economic indicators.</li>
              <li>Enables international benchmarking and analysis over decades.</li>
            </ul>
          </GlassCard>

          {/* Limitations */}
          <GlassCard className="text-left space-y-4 border-rose-500/10 bg-rose-500/5">
            <div className="flex items-center gap-2 text-rose-600 dark:text-rose-400">
              <AlertTriangle className="w-5 h-5 shrink-0" />
              <h4 className="text-sm font-extrabold uppercase tracking-wider">Limitations</h4>
            </div>
            <ul className="space-y-2 text-xs text-slate-500 dark:text-slate-400 leading-relaxed list-disc pl-4">
              <li>Ignores crucial dimensions like inequality, safety, and pollution.</li>
              <li>High-income bounds are capped, obscuring distribution gaps.</li>
              <li>Susceptible to minor inaccuracies or updates in data compilation methods.</li>
            </ul>
          </GlassCard>
        </div>

      </section>
    </div>
  );
};
export default About;
