import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import BlurText from '../../animations/BlurText';
import EventImage from '../EventImage';
import { SOCIAL_MOMENTS, SAMPLE_TESTIMONIALS } from '../../data/events';

export default function SocialProofSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const current = SAMPLE_TESTIMONIALS[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === 0 ? SAMPLE_TESTIMONIALS.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % SAMPLE_TESTIMONIALS.length);
  };

  return (
    <section className="border-t border-white/10 bg-[#0d0e13] py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-pink-400">
              Community Moments
            </p>
            <BlurText
              as="h2"
              text="Good Times Are Better Shared."
              delay={60}
              animateBy="words"
              direction="top"
              className="mt-2.5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl"
            />
          </div>
          <p className="text-xs text-zinc-500">
            Sample community testimonials for prototype demonstration.
          </p>
        </div>

        {/* Real Event Moments Grid */}
        <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {SOCIAL_MOMENTS.map((moment, idx) => (
            <motion.div
              key={moment.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="group relative h-48 overflow-hidden rounded-2xl border border-white/10 bg-[#171821] shadow-lg sm:h-56"
            >
              <EventImage
                src={moment.image}
                alt={moment.caption}
                category="Community"
                className="h-full w-full transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b10]/90 via-transparent to-transparent" />
              <p className="absolute bottom-3 left-3.5 right-3.5 text-xs font-semibold text-white sm:text-sm">
                {moment.caption}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Horizontal Testimonial Slider */}
        <div className="mt-10 rounded-2xl border border-white/10 bg-[#171821] p-6 sm:p-10">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="flex-1">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-violet-400">
                <Quote className="h-4 w-4" />
                <span>Attendee Impressions (Sample Demo Feedback)</span>
              </div>

              <div className="mt-5 min-h-[120px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.id}
                    initial={prefersReducedMotion ? false : { opacity: 0, x: 18 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, x: -18 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <p className="font-display text-lg font-medium leading-relaxed text-zinc-100 sm:text-xl">
                      &ldquo;{current.quote}&rdquo;
                    </p>
                    <div className="mt-6 flex items-center gap-3.5">
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-violet-600 to-pink-600 font-display text-xs font-bold text-white">
                        {current.initials}
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-white">{current.name}</p>
                        <p className="text-xs text-zinc-400">
                          {current.role} · Attended {current.event}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Slider Controls */}
            <div className="flex items-center justify-between gap-4 border-t border-white/10 pt-5 lg:flex-col lg:items-end lg:border-t-0 lg:pt-0">
              <div className="flex items-center gap-2">
                {SAMPLE_TESTIMONIALS.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`View testimonial from ${item.name}`}
                    className={`h-2 rounded-full transition-all ${
                      idx === activeIndex
                        ? 'w-7 bg-gradient-to-r from-violet-500 to-pink-500'
                        : 'w-2 bg-white/20 hover:bg-white/40'
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous testimonial"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#101014] text-zinc-300 transition-colors hover:border-violet-500/40 hover:text-white"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next testimonial"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#101014] text-zinc-300 transition-colors hover:border-violet-500/40 hover:text-white"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
