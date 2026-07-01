import React from 'react';
import { motion } from 'framer-motion';

export const Background: React.FC = () => {
  return (
    <div className="aurora-bg">
      {/* Noise texture overlay */}
      <div className="noise-overlay" />

      {/* SVG Dot grid overlay */}
      <div className="grid-overlay opacity-40 dark:opacity-20" />

      {/* Animating Aurora blobs */}
      <motion.div
        animate={{
          x: [0, 40, -20, 0],
          y: [0, -50, 30, 0],
          scale: [1, 1.2, 0.9, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="aurora-blob w-[500px] h-[500px] bg-blue-500/20 dark:bg-blue-600/10 top-[-100px] left-[-100px]"
      />

      <motion.div
        animate={{
          x: [0, -60, 40, 0],
          y: [0, 80, -40, 0],
          scale: [1, 0.8, 1.15, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="aurora-blob w-[600px] h-[600px] bg-purple-500/20 dark:bg-purple-600/10 bottom-[-150px] right-[-100px]"
      />

      <motion.div
        animate={{
          x: [0, 30, -50, 0],
          y: [0, 60, -30, 0],
          scale: [1, 1.1, 0.85, 1],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="aurora-blob w-[450px] h-[450px] bg-emerald-500/15 dark:bg-emerald-600/5 top-[30%] right-[15%]"
      />
    </div>
  );
};
export default Background;
