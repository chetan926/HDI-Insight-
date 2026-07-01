import React, { useState, useEffect } from 'react';
import { StatCard } from '../components/StatCard';
import { GlassCard } from '../components/GlassCard';
import { fetchAnalytics } from '../api/analytics';
import type { AnalyticsSummary } from '../api/analytics';
import { 
  TrendingUp, 
  Users, 
  Award, 
  Hash, 
  ShieldAlert,
  Activity,
  Layers,
  RefreshCw
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ScatterChart,
  Scatter,
  ZAxis,
  Cell
} from 'recharts';

export const Dashboard: React.FC = () => {
  const [analytics, setAnalytics] = useState<AnalyticsSummary | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [hasError, setHasError] = useState<boolean>(false);

  useEffect(() => {
    const loadAnalytics = async () => {
      try {
        setIsLoading(true);
        const data = await fetchAnalytics();
        setAnalytics(data);
        setHasError(false);
      } catch (err) {
        console.error('Failed to fetch analytics from API.', err);
        setHasError(true);
      } finally {
        setIsLoading(false);
      }
    };
    loadAnalytics();
  }, []);

  if (isLoading) {
    return (
      <div className="mx-auto max-w-7xl px-4 sm:px-8 py-8 flex flex-col items-center justify-center min-h-[60vh] space-y-4">
        <RefreshCw className="w-10 h-10 text-blue-500 animate-spin" />
        <h2 className="text-lg font-bold text-slate-800 dark:text-white">Analyzing socioeconomic datasets...</h2>
      </div>
    );
  }

  if (hasError || !analytics) {
    return (
      <div className="mx-auto max-w-7xl px-4 sm:px-8 py-8 flex flex-col items-center justify-center min-h-[60vh] space-y-4">
        <div className="p-4 bg-slate-100 dark:bg-slate-800 rounded-full text-slate-400">
          <ShieldAlert className="w-12 h-12 text-rose-500" />
        </div>
        <h2 className="text-xl font-bold text-slate-800 dark:text-white">Analytics Fetch Failed</h2>
        <p className="text-sm text-slate-500 max-w-sm text-center">
          Make sure the Flask API server is running at localhost:5000 and the Kaggle dataset is fully initialized.
        </p>
      </div>
    );
  }

  const {
    average_hdi: avgHdi,
    highest_hdi: maxHdi,
    highest_country: maxCountry,
    lowest_hdi: minHdi,
    lowest_country: minCountry,
    total_predictions: totalRuns,
    trend_data: trendData,
    radar_data: radarData,
    scatter_data: scatterData,
    bar_data: barData,
  } = analytics;

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-8 py-8 space-y-8">
      {/* Title */}
      <div className="text-left space-y-2">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Analytics Console
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 max-w-2xl">
          Historical distribution analysis and correlation insights derived from running simulated profiles.
        </p>
      </div>

      {/* 1. Statistics Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Average Predicted HDI"
          value={avgHdi}
          decimals={3}
          icon={<Activity className="w-5 h-5 text-blue-500" />}
          trend="Baseline"
          trendDirection="neutral"
          description="Global average index"
          delay={0}
        />
        <StatCard
          title="Highest HDI Simulated"
          value={maxHdi}
          decimals={3}
          icon={<Award className="w-5 h-5 text-emerald-500" />}
          trend={maxCountry || 'Peak'}
          trendDirection="up"
          description="Optimal development run"
          delay={0.1}
        />
        <StatCard
          title="Lowest HDI Simulated"
          value={minHdi}
          decimals={3}
          icon={<ShieldAlert className="w-5 h-5 text-rose-500" />}
          trend={minCountry || 'Floor'}
          trendDirection="down"
          description="Least developed run"
          delay={0.2}
        />
        <StatCard
          title="Inferences Executed"
          value={totalRuns}
          decimals={0}
          icon={<Hash className="w-5 h-5 text-purple-500" />}
          trend={`+${totalRuns} runs`}
          trendDirection="up"
          description="History sample volume"
          delay={0.3}
        />
      </div>

      {/* 2. Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Chart 1: Area Trend (6 columns) */}
        <div className="lg:col-span-8">
          <GlassCard className="text-left space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 flex items-center gap-1.5">
              <TrendingUp className="w-4 h-4 text-blue-500" /> Progression Trend Log
            </h3>
            <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trendData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorHdi" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3F5C3A" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#3F5C3A" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-slate-200)" strokeOpacity={0.4} vertical={false} />
                  <XAxis dataKey="name" stroke="var(--color-slate-400)" fontSize={10} tickLine={false} />
                  <YAxis domain={[0.3, 1.0]} stroke="var(--color-slate-400)" fontSize={10} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      background: 'var(--color-surface)',
                      border: '1px solid var(--color-slate-200)',
                      borderRadius: '12px',
                    }}
                    labelStyle={{ color: 'var(--color-slate-500)', fontWeight: 'bold' }}
                    itemStyle={{ color: 'var(--color-slate-800)' }}
                  />
                  <Area
                    type="monotone"
                    dataKey="hdi"
                    stroke="#3F5C3A"
                    strokeWidth={2.5}
                    fillOpacity={1}
                    fill="url(#colorHdi)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>
        </div>

        {/* Chart 2: Radar Balance (4 columns) */}
        <div className="lg:col-span-4">
          <GlassCard className="text-left space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-purple-500" /> Dimension Balance Ratio
            </h3>
            <div className="h-80 w-full flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                  <PolarGrid stroke="var(--color-slate-200)" strokeOpacity={0.6} />
                  <PolarAngleAxis dataKey="subject" stroke="var(--color-slate-500)" fontSize={10} />
                  <PolarRadiusAxis angle={30} domain={[0, 1.0]} stroke="var(--color-slate-400)" fontSize={8} />
                  <Radar
                    name="Mean Indices"
                    dataKey="A"
                    stroke="#71717A"
                    fill="#71717A"
                    fillOpacity={0.35}
                  />
                  <Tooltip
                    contentStyle={{
                      background: 'var(--color-surface)',
                      border: '1px solid var(--color-slate-200)',
                      borderRadius: '12px',
                    }}
                    itemStyle={{ color: 'var(--color-slate-800)' }}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>
        </div>

        {/* Chart 3: Scatter Income vs Longevity (6 columns) */}
        <div className="lg:col-span-6">
          <GlassCard className="text-left space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 flex items-center gap-1.5">
              <Users className="w-4 h-4 text-emerald-500" /> Wealth vs. Longevity Correlation
            </h3>
            <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <ScatterChart margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                  <CartesianGrid stroke="var(--color-slate-200)" strokeOpacity={0.4} />
                  <XAxis
                    type="number"
                    dataKey="x"
                    name="GNI per capita"
                    unit="$"
                    stroke="var(--color-slate-400)"
                    fontSize={10}
                    tickLine={false}
                  />
                  <YAxis
                    type="number"
                    dataKey="y"
                    name="Life Expectancy"
                    unit=" yrs"
                    domain={[40, 90]}
                    stroke="var(--color-slate-400)"
                    fontSize={10}
                    tickLine={false}
                  />
                  <ZAxis type="number" dataKey="z" range={[80, 450]} name="HDI x1000" />
                  <Tooltip
                    cursor={{ strokeDasharray: '3 3' }}
                    contentStyle={{
                      background: 'var(--color-surface)',
                      border: '1px solid var(--color-slate-200)',
                      borderRadius: '12px',
                    }}
                    itemStyle={{ color: 'var(--color-slate-800)' }}
                  />
                  <Scatter name="Simulations" data={scatterData} fill="#3F5C3A">
                    {scatterData.map((entry, index) => {
                      // Color based on HDI
                      let color = '#B54A4A'; // Low
                      if (entry.hdi >= 0.8) color = '#3F5C3A';
                      else if (entry.hdi >= 0.7) color = '#4E8A5B';
                      else if (entry.hdi >= 0.55) color = '#B68A3B';
                      return <Cell key={`cell-${index}`} fill={color} fillOpacity={0.7} />;
                    })}
                  </Scatter>
                </ScatterChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>
        </div>

        {/* Chart 4: Bar Category Distribution (6 columns) */}
        <div className="lg:col-span-6">
          <GlassCard className="text-left space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 flex items-center gap-1.5">
              <Award className="w-4 h-4 text-amber-500" /> Predicted HDI Tier Distributions
            </h3>
            <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={barData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-slate-200)" strokeOpacity={0.4} vertical={false} />
                  <XAxis dataKey="name" stroke="var(--color-slate-400)" fontSize={10} tickLine={false} />
                  <YAxis stroke="var(--color-slate-400)" fontSize={10} allowDecimals={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      background: 'var(--color-surface)',
                      border: '1px solid var(--color-slate-200)',
                      borderRadius: '12px',
                    }}
                    itemStyle={{ color: 'var(--color-slate-800)' }}
                  />
                  <Bar dataKey="count" radius={[10, 10, 0, 0]} barSize={40}>
                    {barData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>
        </div>

      </div>
    </div>
  );
};
export default Dashboard;
