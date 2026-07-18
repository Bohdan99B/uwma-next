'use client';

import { useEffect, useRef } from 'react';

import { motion } from '@/config/motion';

type AnimatedCounterProps = {
  value: string;
  className?: string;
};

function splitValue(value: string) {
  const match = value.match(/^(.*?)(\d+(?:[.,]\d+)?)(.*)$/);
  if (!match) return null;

  const [, prefix, numeric, suffix] = match;
  const decimals = numeric.includes('.') || numeric.includes(',') ? numeric.split(/[.,]/)[1].length : 0;

  return {
    prefix,
    number: Number(numeric.replace(',', '.')),
    suffix,
    decimals,
  };
}

export function AnimatedCounter({ value, className = '' }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = ref.current;
    const parsed = splitValue(value);
    if (!element || !parsed) return;

    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window)
    ) {
      element.textContent = value;
      return;
    }

    let animationFrame = 0;
    let hasRun = false;
    const duration = Math.min(
      motion.counter.maxDuration,
      Math.max(motion.counter.minDuration, 650 + Math.log10(parsed.number + 1) * 180),
    );

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || hasRun) return;
        hasRun = true;
        observer.disconnect();
        const startedAt = performance.now();

        const tick = (now: number) => {
          const progress = Math.min((now - startedAt) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = parsed.number * eased;
          element.textContent = `${parsed.prefix}${current.toLocaleString('uk-UA', {
            minimumFractionDigits: parsed.decimals,
            maximumFractionDigits: parsed.decimals,
          })}${parsed.suffix}`;

          if (progress < 1) {
            animationFrame = requestAnimationFrame(tick);
          } else {
            element.textContent = value;
            element.animate(
              [
                { filter: 'brightness(1)' },
                { filter: 'brightness(1.18)' },
                { filter: 'brightness(1)' },
              ],
              { duration: motion.duration.medium, easing: 'ease-out' },
            );
          }
        };

        animationFrame = requestAnimationFrame(tick);
      },
      motion.viewport,
    );

    observer.observe(element);
    return () => {
      observer.disconnect();
      if (animationFrame) cancelAnimationFrame(animationFrame);
    };
  }, [value]);

  return (
    <span ref={ref} className={className} aria-label={value}>
      {value}
    </span>
  );
}
