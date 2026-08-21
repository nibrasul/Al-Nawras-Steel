'use client';

import React, { useEffect, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';

export const MotionDiv = motion.div;
export const MotionSection = motion.section;
export const MotionHeader = motion.header;

/**
 * Top viewport scroll progress indicator
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-industrial-red via-industrial-red-bright to-white z-50 origin-left shadow-red-glow"
      style={{ scaleX }}
    />
  );
}

/**
 * Viewport-triggered fade & slide animation wrapper
 */
export function FadeIn({
  children,
  delay = 0,
  direction = 'up',
  className = '',
  duration = 0.45,
}: {
  children: React.ReactNode;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none' | 'scale';
  className?: string;
  duration?: number;
}) {
  const directions = {
    up: { y: 20, x: 0, scale: 1 },
    down: { y: -20, x: 0, scale: 1 },
    left: { x: 20, y: 0, scale: 1 },
    right: { x: -20, y: 0, scale: 1 },
    scale: { x: 0, y: 0, scale: 0.96 },
    none: { x: 0, y: 0, scale: 1 },
  };

  return (
    <motion.div
      initial={{
        opacity: 0,
        ...directions[direction],
      }}
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
      }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{
        duration,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Container with staggered child reveals
 */
export function StaggerContainer({
  children,
  className = '',
  delay = 0,
  staggerChildren = 0.12,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  staggerChildren?: number;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-60px' }}
      variants={{
        hidden: { opacity: 0 },
        show: {
          opacity: 1,
          transition: {
            staggerChildren,
            delayChildren: delay,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 25, scale: 0.97 },
        show: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Smooth parallax container
 */
export function ParallaxBox({
  children,
  offset = 40,
  className = '',
}: {
  children: React.ReactNode;
  offset?: number;
  className?: string;
}) {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, offset]);

  return (
    <motion.div style={{ y }} className={className}>
      {children}
    </motion.div>
  );
}

/**
 * Scroll-triggered animated counter number
 */
export function AnimatedCounter({
  target,
  duration = 2,
  prefix = '',
  suffix = '',
}: {
  target: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
}) {
  const [count, setCount] = useState(0);

  return (
    <motion.span
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      onViewportEnter={() => {
        let start = 0;
        const stepTime = Math.abs(Math.floor((duration * 1000) / target));
        const timer = setInterval(() => {
          start += 1;
          setCount(start);
          if (start >= target) {
            clearInterval(timer);
          }
        }, Math.max(stepTime, 20));
      }}
    >
      {prefix}
      {count}
      {suffix}
    </motion.span>
  );
}

