import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import BlurText from '../../animations/BlurText';
import EventImage from '../EventImage';
import { CATEGORY_TILES } from '../../data/events';
import { useEvents } from '../../context/EventContext';
import CurvedLoop from '../../animations/CurvedLoop';

export default function CategoryShowcase() {
  const prefersReducedMotion = useReducedMotion();
  const { events } = useEvents();

  return (
    <section id="categories" className="mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-6 lg:px-8 lg:pb-20 lg:pt-10">
      <div className="relative left-1/2 mb-6 w-screen max-w-[100vw] -translate-x-1/2 overflow-hidden sm:mb-8">
        <CurvedLoop
          marqueeText="CREATE UNFORGETTABLE MEMORIES • DISCOVER • EXPERIENCE •"
          speed={1.5}
          curveAmount={72}
          direction="left"
          interactive={false}
        />
      </div>
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-violet-400">
            Explore by Category
          </p>
          <BlurText
            as="h2"
            text="Find Your Kind of Experience."
            delay={60}
            animateBy="words"
            direction="top"
            className="mt-2.5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl"
          />
        </div>
        <p className="max-w-md text-sm leading-relaxed text-zinc-400 sm:text-base">
          From unforgettable nights to inspiring ideas, discover events that match your interests.
        </p>
      </div>

      {/* 6 Image-Based Category Tiles */}
      <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {CATEGORY_TILES.filter((tile) => events.some((event) => event.category === tile.filterValue)).map((tile, idx) => (
          <motion.div
            key={tile.id}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: idx * 0.06 }}
            whileHover={prefersReducedMotion ? undefined : { y: -4 }}
            className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-[#171821] shadow-xl transition-colors hover:border-violet-500/45 ${tile.spanClass}`}
          >
            <Link
              to={`/dashboard?category=${encodeURIComponent(tile.filterValue)}`}
              className="block h-full w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
            >
              <EventImage
                src={tile.image}
                alt={tile.title}
                category={tile.title}
                className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b10]/95 via-[#0b0b10]/35 to-transparent transition-opacity duration-300 group-hover:via-[#0b0b10]/25" />

              <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between gap-3 p-5 sm:p-6">
                <div>
                  <p className="text-xs font-medium text-zinc-300">{tile.tagline}</p>
                  <h3 className="mt-1 font-display text-xl font-bold text-white sm:text-2xl">
                    {tile.title}
                  </h3>
                </div>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-md transition-all duration-300 group-hover:border-violet-400 group-hover:bg-violet-600">
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
