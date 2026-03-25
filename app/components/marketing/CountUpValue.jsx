'use client';

import { useEffect, useRef, useState } from 'react';

function formatValue(value, decimals) {
  return value.toFixed(decimals);
}

export default function CountUpValue({
  value,
  decimals = 0,
  prefix = '',
  suffix = '',
  duration = 1400,
  className = '',
}) {
  const ref = useRef(null);
  const [displayValue, setDisplayValue] = useState(() => formatValue(0, decimals));

  useEffect(() => {
    const node = ref.current;

    if (!node) {
      return undefined;
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplayValue(formatValue(value, decimals));
      return undefined;
    }

    let frameId;
    let hasAnimated = false;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting || hasAnimated) {
            return;
          }

          hasAnimated = true;
          const startTime = performance.now();

          const tick = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const nextValue = value * eased;

            setDisplayValue(formatValue(nextValue, decimals));

            if (progress < 1) {
              frameId = window.requestAnimationFrame(tick);
            }
          };

          frameId = window.requestAnimationFrame(tick);
          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.4,
      },
    );

    observer.observe(node);

    return () => {
      observer.disconnect();

      if (frameId) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, [decimals, duration, value]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {displayValue}
      {suffix}
    </span>
  );
}
