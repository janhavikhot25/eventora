import { useEffect, useRef, useState } from 'react';
import { motion, useInView, animate, useReducedMotion } from 'framer-motion';
import { PROTOTYPE_STATS } from '../../data/events';

function AnimatedCounter({ value, suffix }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const prefersReducedMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(prefersReducedMotion ? value : 0);

  useEffect(() => {
    if (!inView || prefersReducedMotion) {
      if (prefersReducedMotion) setDisplayValue(value);
      return;
    }
    const controls = animate(0, value, {
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplayValue(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, value, prefersReducedMotion]);

  return (
    <span ref={ref} className="tabular-nums">
      {displayValue}
      {suffix}
    </span>
  );
}

export default function LandingStats() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-label="Event discovery statistics"
      className="border-y border-white/10 bg-[#12131a]"
    >
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 divide-y divide-white/10 md:grid-cols-4 md:divide-x md:divide-y-0">
          {PROTOTYPE_STATS.map((stat, idx) => (
            <motion.div
              key={stat.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="px-4 py-5 text-center md:px-6 md:py-2"
            >
              <p className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[2.65rem]">
                <span className="bg-gradient-to-r from-white via-violet-200 to-pink-300 bg-clip-text text-transparent">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </span>
              </p>
              <p className="mt-1.5 text-sm font-semibold text-white">{stat.label}</p>
              <p className="mt-1 text-xs text-zinc-400">{stat.description}</p>
            </motion.div>
          ))}
        </div>
        <p className="mt-4 text-center text-[11px] text-zinc-500">
          Illustrative prototype figures for demonstration.
        </p>
      </div>
    </section>
  );
}
