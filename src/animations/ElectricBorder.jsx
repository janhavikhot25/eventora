import { useId, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

export default function ElectricBorder({
  children,
  color = '#a855f7',
  speed = 1,
  chaos = 1,
  thickness = 2,
  borderRadius = 16,
  className = '',
  style = {},
  hoverOnly = false,
}) {
  const prefersReducedMotion = useReducedMotion();
  const [isHovered, setIsHovered] = useState(false);
  const uid = useId().replace(/:/g, '');
  const filterId = `electric-border-${uid}`;
  const duration = `${Math.max(0.35, 1.4 / speed)}s`;
  const scale = Math.round(6 * chaos);

  return (
    <div
      className={`relative ${className}`}
      style={{ borderRadius: `${borderRadius}px`, ...style }}
      onPointerEnter={() => setIsHovered(true)}
      onPointerLeave={() => setIsHovered(false)}
    >
      {!prefersReducedMotion && (
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute h-0 w-0 overflow-hidden"
        >
          <defs>
            <filter id={filterId} colorInterpolationFilters="sRGB" x="-20%" y="-20%" width="140%" height="140%">
              <feTurbulence
                type="turbulence"
                baseFrequency="0.02 0.08"
                numOctaves="3"
                seed="2"
                result="noise1"
              >
                <animate
                  attributeName="seed"
                  values="1;20;40;60;1"
                  dur={duration}
                  repeatCount="indefinite"
                />
              </feTurbulence>
              <feDisplacementMap
                in="SourceGraphic"
                in2="noise1"
                scale={scale}
                xChannelSelector="R"
                yChannelSelector="G"
              />
            </filter>
          </defs>
        </svg>
      )}

      {/* Animated electric border outline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          borderRadius: `${borderRadius}px`,
          border: `${thickness}px solid ${color}`,
          filter: prefersReducedMotion ? 'none' : `url(#${filterId})`,
          opacity: hoverOnly && !isHovered ? 0 : 0.9,
          transition: 'opacity 180ms ease, box-shadow 180ms ease',
          boxShadow: hoverOnly && !isHovered ? 'none' : `0 0 14px ${color}55, inset 0 0 10px ${color}25`,
        }}
      />

      {/* Crisp inner border layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          borderRadius: `${borderRadius}px`,
          border: `1px solid ${color}66`,
        }}
      />

      <div className="relative z-10 h-full w-full" style={{ borderRadius: `${borderRadius}px` }}>
        {children}
      </div>
    </div>
  );
}
