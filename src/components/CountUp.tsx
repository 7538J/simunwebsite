import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useMotionValue, useSpring } from 'framer-motion';

interface CountUpProps {
  value: string | number;
  duration?: number;
  className?: string;
  suffix?: string;
  prefix?: string;
}

export function CountUp({ value, duration = 2, className = '', suffix = '', prefix = '' }: CountUpProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  const numericValue = typeof value === 'string' ? parseInt(value.replace(/\D/g, '')) : value;
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, { duration: duration * 1000 });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (isInView) {
      motionValue.set(numericValue);
    }
  }, [isInView, numericValue, motionValue]);

  useEffect(() => {
    return springValue.on('change', (latest) => {
      setDisplayValue(Math.floor(latest));
    });
  }, [springValue]);

  // Handle special cases like "36+" or "7+"
  const suffixMatch = typeof value === 'string' ? value.match(/\D+$/) : null;
  const displaySuffix = suffixMatch ? suffixMatch[0] : suffix;

  return (
    <div ref={ref} className={className}>
      {prefix}
      {displayValue.toLocaleString()}
      {displaySuffix}
    </div>
  );
}
