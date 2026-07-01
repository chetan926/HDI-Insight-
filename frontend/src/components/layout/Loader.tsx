import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Logo } from './Logo';

interface LoaderProps {
  onComplete?: () => void;
}

export const Loader: React.FC<LoaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [loadingText, setLoadingText] = useState('Initializing predictor...');

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            if (onComplete) onComplete();
          }, 600);
          return 100;
        }
        
        // Progress text changes
        if (prev === 20) setLoadingText('Loading socioeconomic indicators...');
        if (prev === 45) setLoadingText('Initializing ML regression engines...');
        if (prev === 70) setLoadingText('Optimizing prediction metrics...');
        if (prev === 90) setLoadingText('Rendering dashboards...');
        
        return prev + 1;
      });
    }, 25);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#181A16] px-4">
      <div className="w-full max-w-xs flex flex-col items-center">
        
        {/* Floating HDI Blocks Logo */}
        <div className="relative mb-8">
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Logo size="lg" />
          </motion.div>
        </div>

        {/* Text */}
        <h2 className="text-xl font-bold tracking-tight text-[#F4F6F3]">
          HDI Insight
        </h2>
        
        <p className="mt-2 text-xs text-[#A3ABA0] font-semibold tracking-wider">
          Preparing Human Development Analytics...
        </p>

        {/* Custom Progress Bar */}
        <div className="mt-8 w-full h-1.5 bg-[#252824] rounded-full overflow-hidden border border-[#252824]/50">
          <motion.div
            className="h-full bg-gradient-to-r from-[#3F5C3A] to-[#4E8A5B]"
            style={{ width: `${progress}%` }}
            transition={{ ease: 'easeOut' }}
          />
        </div>

        {/* Progress details */}
        <div className="mt-4 w-full flex justify-between items-center text-xs text-[#A3ABA0]">
          <span className="font-semibold text-[#A3ABA0] truncate max-w-[200px] text-left">
            {loadingText}
          </span>
          <span className="font-bold text-[#4E8A5B] tabular-nums">
            {progress}%
          </span>
        </div>
      </div>
    </div>
  );
};
export default Loader;
