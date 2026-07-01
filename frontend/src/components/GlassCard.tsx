import React from 'react';
import { motion } from 'framer-motion';
import clsx from 'clsx';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hoverEffect?: boolean;
  onClick?: () => void;
  delay?: number;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  className = '',
  hoverEffect = false,
  onClick,
  delay = 0,
}) => {
  const cardClasses = clsx(
    'glass-panel rounded-[24px] p-6 overflow-hidden relative transition-all duration-300',
    hoverEffect && 'hover:-translate-y-2 hover:shadow-[0_20px_60px_rgba(0,0,0,0.08)] dark:hover:shadow-[0_20px_50px_rgba(0,0,0,0.4)] hover:border-slate-300 dark:hover:border-slate-700/60 cursor-pointer',
    className
  );

  if (hoverEffect || delay > 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          type: 'spring',
          stiffness: 100,
          damping: 15,
          delay: delay,
        }}
        onClick={onClick}
        className={cardClasses}
        whileHover={hoverEffect ? { scale: 1.02 } : undefined}
        whileTap={onClick ? { scale: 0.98 } : undefined}
      >
        {hoverEffect && <div className="shimmer-effect absolute inset-0 pointer-events-none" />}
        {children}
      </motion.div>
    );
  }

  return (
    <div onClick={onClick} className={cardClasses}>
      {children}
    </div>
  );
};
