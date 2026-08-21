'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface AnimatedCounterProps {
  value: string; // e.g. "15,000+ m²" or "38+" or "150+"
  duration?: number;
}

export default function AnimatedCounter({ value }: AnimatedCounterProps) {
  // Extract number and text suffix
  const match = value.match(/(\d[\d,]*)/);
  const rawNumStr = match ? match[1].replace(/,/g, '') : null;
  const targetNum = rawNumStr ? parseInt(rawNumStr, 10) : null;

  const [currentNum, setCurrentNum] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);

  return (
    <motion.span
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      onViewportEnter={() => {
        if (hasAnimated || targetNum === null) return;
        setHasAnimated(true);

        let start = 0;
        const steps = 40;
        const increment = Math.max(1, Math.floor(targetNum / steps));
        const interval = setInterval(() => {
          start += increment;
          if (start >= targetNum) {
            setCurrentNum(targetNum);
            clearInterval(interval);
          } else {
            setCurrentNum(start);
          }
        }, 30);
      }}
      className="font-mono font-black text-white tracking-tight"
    >
      {targetNum !== null && hasAnimated
        ? value.replace(match![1], currentNum.toLocaleString())
        : value}
    </motion.span>
  );
}

