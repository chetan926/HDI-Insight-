import React, { useState, useEffect } from 'react';
import { GlassCard } from '../components/GlassCard';
import { fetchModelInfo } from '../api/model';
import type { ModelInfoResponse } from '../api/model';
import { 
  GitCommit, 
  Settings2, 
  Network, 
  Database,
  Shuffle,
  BarChart,
  Terminal,
  RefreshCw,
  ShieldAlert
} from 'lucide-react';
import { motion } from 'framer-motion';

export const ModelInfo: React.FC = () => {
  const [modelInfo, setModelInfo] = useState<ModelInfoResponse | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [hasError, setHasError] = useState<boolean>(false);

  useEffect(() => {
    const loadModelInfo = async () => {
      try {
        setIsLoading(true);
        const data = await fetchModelInfo();
        setModelInfo(data);
        setHasError(false);
      } catch (err) {
        console.error('Failed to load model specifications from API.', err);
        setHasError(true);
      } finally {
        setIsLoading(false);
      }
    };
    loadModelInfo();
  }, []);

  if (isLoading) {
    return (
      <div className="mx-auto max-w-7xl px-4 sm:px-8 py-8 flex flex-col items-center justify-center min-h-[60vh] space-y-4">
        <RefreshCw className="w-10 h-10 text-blue-500 animate-spin" />
        <h2 className="text-lg font-bold text-slate-800 dark:text-white">Loading ML model specifications...</h2>
      </div>
    );
  }

  if (hasError || !modelInfo) {
    return (
      <div className="mx-auto max-w-7xl px-4 sm:px-8 py-8 flex flex-col items-center justify-center min-h-[60vh] space-y-4">
        <div className="p-4 bg-slate-100 dark:bg-slate-800 rounded-full text-slate-400">
          <ShieldAlert className="w-12 h-12 text-rose-500" />
        </div>
        <h2 className="text-xl font-bold text-slate-800 dark:text-white">Failed to Load Model Info</h2>
        <p className="text-sm text-slate-500 max-w-sm text-center">
          Make sure the Flask API server is running at localhost:5000 and the model has finished training.
        </p>
      </div>
    );
  }

  const {
    algorithm,
    dataset,
    r2,
    mae,
    rmse,
    features,
    training_date: trainingDate,
    dataset_size: datasetSize,
    pipeline,
    logs,
  } = modelInfo;

  const getPipelineIcon = (title: string) => {
    const t = title.toLowerCase();
    if (t.includes('ingest') || t.includes('data')) return <Database className="w-5 h-5" />;
    if (t.includes('scaling') || t.includes('clean') || t.includes('preprocess')) return <Shuffle className="w-5 h-5" />;
    if (t.includes('ensemble') || t.includes('train') || t.includes('model')) return <Network className="w-5 h-5" />;
    return <Terminal className="w-5 h-5" />;
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-8 py-8 space-y-12">
      {/* Title */}
      <div className="text-left space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Model Specifications
          </h1>
          <span className="text-xs font-bold text-slate-500 bg-slate-100 dark:bg-slate-800 border border-slate-200/10 px-2.5 py-1 rounded-lg">
            {algorithm}
          </span>
        </div>
        <p className="text-sm text-slate-500 dark:text-slate-400 max-w-2xl">
          Trained on dataset <strong className="text-slate-700 dark:text-slate-300 font-bold">{dataset}</strong> ({datasetSize.toLocaleString()} rows). Compiled on {trainingDate}.
        </p>
      </div>

      {/* 1. Evaluation metrics grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { title: 'R² (Fit Score)', desc: 'Coefficient of determination', val: r2, suffix: '' },
          { title: 'Mean Absolute Error', desc: 'Average prediction deviation', val: parseFloat((mae * 1000).toFixed(3)), suffix: 'e-3' },
          { title: 'Root Mean Squared Error', desc: 'Standard deviation of residuals', val: parseFloat((rmse * 1000).toFixed(3)), suffix: 'e-3' },
          { title: 'Inference Accuracy', desc: 'Validation probability fit', val: parseFloat(((1 - mae) * 100).toFixed(1)), suffix: '%' },
        ].map((m, idx) => (
          <GlassCard key={idx} className="flex flex-col items-center justify-center p-6 text-center space-y-3">
            <span className="text-xs font-extrabold uppercase tracking-widest text-slate-400 dark:text-slate-500">
              {m.title}
            </span>
            <div className="relative w-24 h-24 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="48" cy="48" r="40" stroke="rgba(255,255,255,0.05)" strokeWidth="6" fill="none" className="text-slate-200 dark:text-slate-800/40" />
                <motion.circle
                  cx="48"
                  cy="48"
                  r="40"
                  stroke="#2563EB"
                  strokeWidth="6"
                  fill="none"
                  strokeDasharray={2 * Math.PI * 40}
                  initial={{ strokeDashoffset: 2 * Math.PI * 40 }}
                  animate={{ strokeDashoffset: 2 * Math.PI * 40 * (1 - (m.suffix === '%' ? m.val / 100 : (m.suffix === 'e-3' ? m.val / 10 : m.val))) }}
                  transition={{ duration: 1.2, ease: 'easeOut' }}
                  strokeLinecap="round"
                />
              </svg>
              <span className="absolute text-sm font-extrabold text-slate-900 dark:text-white">
                {m.val}{m.suffix}
              </span>
            </div>
            <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">
              {m.desc}
            </p>
          </GlassCard>
        ))}
      </div>

      {/* 2. Pipeline Visualization & Feature Importance */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Pipeline (7 columns) */}
        <div className="lg:col-span-7 space-y-6">
          <GlassCard className="text-left space-y-6">
            <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 flex items-center gap-1.5">
              <Settings2 className="w-4 h-4 text-blue-500" /> Operational Pipeline Flow
            </h3>

            {/* Pipeline graph cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 relative">
              {pipeline.map((p, idx) => (
                <div 
                  key={idx}
                  className="p-5 rounded-2xl bg-slate-100/40 dark:bg-slate-800/20 border border-slate-200/10 flex items-start gap-4 hover:border-slate-300 dark:hover:border-slate-700/60 transition-all"
                >
                  <div className="p-3 bg-blue-500/10 text-blue-500 rounded-xl">
                    {getPipelineIcon(p.title)}
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] bg-slate-200 dark:bg-slate-800 text-slate-500 dark:text-slate-400 w-4 h-4 rounded-full flex items-center justify-center font-bold">
                        {p.step}
                      </span>
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white">{p.title}</h4>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      {p.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>

        {/* Feature Importance (5 columns) */}
        <div className="lg:col-span-5 space-y-6">
          <GlassCard className="text-left space-y-6">
            <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 flex items-center gap-1.5">
              <BarChart className="w-4 h-4 text-emerald-500" /> Indicator Feature Weights
            </h3>

            <div className="space-y-4">
              {features.map((f, idx) => (
                <div key={idx} className="space-y-1.5">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-slate-600 dark:text-slate-300">{f.name}</span>
                    <span className="text-slate-900 dark:text-white font-bold">{f.weight}%</span>
                  </div>
                  <div className="w-full h-2 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                    <motion.div
                      className={`h-full ${f.color}`}
                      initial={{ width: 0 }}
                      animate={{ width: `${f.weight}%` }}
                      transition={{ duration: 1, ease: 'easeOut', delay: idx * 0.1 }}
                    />
                  </div>
                </div>
              ))}
            </div>
            
            <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-relaxed pt-2 border-t border-slate-200/10">
              Weights represent Shapley additive explanation (SHAP) averages, indicating how indices shape predicted HDI scores.
            </p>
          </GlassCard>
        </div>

      </div>

      {/* 3. Training & versioning timeline */}
      <section className="max-w-4xl mx-auto space-y-6 text-left">
        <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 text-center">
          Model Compilation Log Timeline
        </h3>

        <div className="relative pl-6 border-l-2 border-slate-200 dark:border-slate-800 space-y-8">
          {logs.map((log, idx) => (
            <div key={idx} className="relative">
              {/* Bullet Node */}
              <div className="absolute -left-[31px] top-1 bg-white dark:bg-slate-900 p-1 rounded-full border-2 border-blue-500 text-blue-500">
                <GitCommit className="w-3.5 h-3.5" />
              </div>
              
              <div className="space-y-1">
                <div className="flex flex-wrap items-baseline gap-2.5">
                  <span className="text-xs font-bold text-slate-400 dark:text-slate-500">{log.date}</span>
                  <span className="text-[10px] font-bold text-blue-500 bg-blue-500/10 px-2 py-0.5 rounded-full border border-blue-500/20">
                    {log.version}
                  </span>
                </div>
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                  {log.event}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
export default ModelInfo;
