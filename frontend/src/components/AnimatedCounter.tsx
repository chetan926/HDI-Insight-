import React from 'react';
import * as CountUpLib from 'react-countup';

// Resolve CJS/ESM interop issues in Vite 8 + Rolldown
const getCountUpComponent = (lib: any): any => {
  if (lib && typeof lib.CountUp === 'function') return lib.CountUp;
  if (lib && lib.default && typeof lib.default.default === 'function') return lib.default.default;
  if (lib && typeof lib.default === 'function') return lib.default;
  if (typeof lib === 'function') return lib;
  return lib?.default || lib;
};

const CountUp = getCountUpComponent(CountUpLib);

interface AnimatedCounterProps {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  className?: string;
}

export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  value,
  decimals = 0,
  prefix = '',
  suffix = '',
  duration = 2,
  className = '',
}) => {
  return (
    <span className={className}>
      <CountUp
        end={value}
        decimals={decimals}
        prefix={prefix}
        suffix={suffix}
        duration={duration}
        separator=","
        useEasing={true}
      />
    </span>
  );
};
export default AnimatedCounter;
