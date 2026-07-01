import React from 'react';
import { GlassCard } from './GlassCard';
import { AnimatedCounter } from './AnimatedCounter';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';
import clsx from 'clsx';

interface StatCardProps {
  title: string;
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  icon: React.ReactNode;
  trend?: string;
  trendDirection?: 'up' | 'down' | 'neutral';
  description?: string;
  delay?: number;
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  decimals = 0,
  prefix = '',
  suffix = '',
  icon,
  trend,
  trendDirection = 'neutral',
  description,
  delay = 0,
}) => {
  return (
    <GlassCard hoverEffect delay={delay} className="flex flex-col justify-between h-full min-h-[160px]">
      <div className="flex items-start justify-between">
        <div>
          <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
            {title}
          </span>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              <AnimatedCounter
                value={value}
                decimals={decimals}
                prefix={prefix}
                suffix={suffix}
              />
            </span>
          </div>
        </div>
        <div className="p-3 rounded-2xl bg-slate-100/50 dark:bg-slate-800/50 text-slate-600 dark:text-slate-300 border border-slate-200/20 dark:border-slate-700/30">
          {icon}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-slate-100/50 dark:border-slate-800/50 pt-3">
        {trend && (
          <span
            className={clsx(
              'inline-flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full border',
              trendDirection === 'up' && 'text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
              trendDirection === 'down' && 'text-rose-600 dark:text-rose-400 bg-rose-500/10 border-rose-500/20',
              trendDirection === 'neutral' && 'text-slate-500 dark:text-slate-400 bg-slate-500/10 border-slate-500/20'
            )}
          >
            {trendDirection === 'up' && <ArrowUpRight className="w-3 h-3" />}
            {trendDirection === 'down' && <ArrowDownRight className="w-3 h-3" />}
            {trend}
          </span>
        )}
        {description && (
          <span className="text-xs text-slate-500 dark:text-slate-400 text-right truncate ml-2">
            {description}
          </span>
        )}
      </div>
    </GlassCard>
  );
};
export default StatCard;
