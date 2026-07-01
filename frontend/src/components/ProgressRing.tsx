import React from 'react';
import { motion } from 'framer-motion';
import { getHDICategoryColor } from '../utils/hdiCalc';
import clsx from 'clsx';

interface ProgressRingProps {
  value: number; // 0 to 1
  size?: number;
  strokeWidth?: number;
  label?: string;
  className?: string;
}

export const ProgressRing: React.FC<ProgressRingProps> = ({
  value,
  size = 180,
  strokeWidth = 14,
  label = 'HDI Score',
  className = '',
}) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - value * circumference;

  // Determine category and style classes based on value
  let category = 'Low';
  if (value >= 0.8) category = 'Very High';
  else if (value >= 0.7) category = 'High';
  else if (value >= 0.55) category = 'Medium';

  const categoryColorClass = getHDICategoryColor(category);
  const gradientId = `ring-grad-${category.replace(' ', '-').toLowerCase()}`;

  // Get color ranges for the gradient definitions
  let stopColors = { start: '#EF4444', end: '#F43F5E' }; // Low
  if (category === 'Very High') stopColors = { start: '#3B82F6', end: '#8B5CF6' };
  else if (category === 'High') stopColors = { start: '#10B981', end: '#059669' };
  else if (category === 'Medium') stopColors = { start: '#F59E0B', end: '#D97706' };

  return (
    <div className={clsx('relative flex flex-col items-center justify-center', className)}>
      <svg width={size} height={size} className="transform -rotate-90">
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={stopColors.start} />
            <stop offset="100%" stopColor={stopColors.end} />
          </linearGradient>
        </defs>
        
        {/* Track Circle */}
        <circle
          className="text-slate-200 dark:text-slate-800/60"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          fill="transparent"
          r={radius}
          cx={size / 2}
          cy={size / 2}
        />
        
        {/* Animated Progress Circle */}
        <motion.circle
          stroke={`url(#${gradientId})`}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
          strokeLinecap="round"
          fill="transparent"
          r={radius}
          cx={size / 2}
          cy={size / 2}
          style={{ filter: `drop-shadow(0 0 6px ${stopColors.start}40)` }}
        />
      </svg>
      
      {/* Central Label */}
      <div className="absolute flex flex-col items-center justify-center text-center">
        <motion.span 
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, type: 'spring' }}
          className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white"
        >
          {value.toFixed(3)}
        </motion.span>
        <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-widest mt-1">
          {label}
        </span>
        <span
          className={clsx(
            'mt-2 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-full border',
            categoryColorClass.split(' ').slice(2).join(' ') // Get colors only, ignore gradient classes
          )}
        >
          {category}
        </span>
      </div>
    </div>
  );
};
export default ProgressRing;
