import { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useReducedMotion } from 'framer-motion';

export default function ScrollExpand({
  src,
  alt = 'Featured live event experience',
  startWidth = 58,
  startHeight = 56,
  startRadius = 24,
  endRadius = 12,
  mediaZoom = 1.22,
  overlayTitle,
  overlaySubtitle,
  children,
}) {
  const containerRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    mass: 0.4,
  });

  const width = useTransform(smoothProgress, [0.15, 0.85], [`${startWidth}%`, '100%']);
  const height = useTransform(smoothProgress, [0.15, 0.85], [`${startHeight}vh`, '82vh']);
  const borderRadius = useTransform(
    smoothProgress,
    [0.15, 0.85],
    [`${startRadius}px`, `${endRadius}px`]
  );
  const imageScale = useTransform(smoothProgress, [0.15, 0.85], [mediaZoom, 1]);
  const overlayOpacity = useTransform(smoothProgress, [0.45, 0.85], [0.25, 1]);

  if (prefersReducedMotion) {
    return (
      <div className="relative mx-auto w-full max-w-6xl overflow-hidden rounded-2xl border border-white/10 shadow-2xl">
        <div className="relative h-[62vh] w-full">
          <img src={src} alt={alt} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#101014] via-[#101014]/35 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
            {overlayTitle && (
              <h3 className="text-2xl font-bold text-white md:text-4xl">{overlayTitle}</h3>
            )}
            {overlaySubtitle && (
              <p className="mt-2 max-w-2xl text-sm text-zinc-300 md:text-base">{overlaySubtitle}</p>
            )}
            {children}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="relative h-[155vh] w-full">
      <div className="sticky top-16 flex h-[86vh] w-full items-center justify-center px-4 md:px-8">
        <motion.div
          style={{ width, height, borderRadius, minWidth: 'min(340px, 88vw)' }}
          className="relative mx-auto max-w-7xl overflow-hidden border border-white/15 bg-[#171821] shadow-[0_30px_90px_rgba(0,0,0,0.65)]"
        >
          <motion.img
            src={src}
            alt={alt}
            style={{ scale: imageScale }}
            className="h-full w-full object-cover will-change-transform"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#101014] via-[#101014]/30 to-transparent" />
          <motion.div
            style={{ opacity: overlayOpacity }}
            className="absolute bottom-0 left-0 right-0 p-6 md:p-12"
          >
            {overlayTitle && (
              <h3 className="text-2xl font-bold tracking-tight text-white md:text-4xl">
                {overlayTitle}
              </h3>
            )}
            {overlaySubtitle && (
              <p className="mt-2 max-w-2xl text-sm text-zinc-200 md:text-base">
                {overlaySubtitle}
              </p>
            )}
            {children}
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
