import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, MapPin } from 'lucide-react';
import BlurText from '../../animations/BlurText';
import EventImage from '../EventImage';
import { useEvents } from '../../context/EventContext';

const UPCOMING_IDS = [
  'evt-dance-beats-night',
  'evt-startup-innovation-meetup',
  'evt-coastal-half-marathon',
  'evt-kala-ghoda-art-expo',
  'evt-bombay-food-night-market',
];

function parseShortDate(dateLabel) {
  const parts = dateLabel.split(' ');
  return {
    day: parts[0] || '01',
    month: (parts[1] || 'JAN').slice(0, 3).toUpperCase(),
  };
}

export default function UpcomingListSection() {
  const prefersReducedMotion = useReducedMotion();
  const { events } = useEvents();
  const upcomingEvents = UPCOMING_IDS.map((id) =>
    events.find((e) => e.id === id)
  ).filter(Boolean);

  return (
    <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-violet-400">
            Upcoming Schedule
          </p>
          <BlurText
            as="h2"
            text="Your Calendar Deserves Something Exciting."
            delay={60}
            animateBy="words"
            direction="top"
            className="mt-2.5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl"
          />
        </div>
        <Link
          to="/dashboard"
          className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-violet-400 transition-colors hover:text-pink-400"
        >
          <span>Full Calendar in Dashboard</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="mt-12 divide-y divide-white/10 border-y border-white/10">
        {upcomingEvents.map((event, idx) => {
          const { day, month } = parseShortDate(event.dateLabel);

          return (
            <motion.div
              key={event.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
            >
              <Link
                to={`/dashboard?event=${encodeURIComponent(event.id)}`}
                className="group flex flex-col gap-4 py-5 transition-colors hover:bg-white/[0.02] sm:flex-row sm:items-center sm:justify-between sm:px-3"
              >
                <div className="flex items-center gap-4 sm:gap-6">
                  {/* Date Block */}
                  <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-xl border border-white/10 bg-[#171821] text-center">
                    <span className="text-[10px] font-bold tracking-widest text-violet-400">
                      {month}
                    </span>
                    <span className="font-display text-lg font-extrabold leading-none text-white">
                      {day}
                    </span>
                  </div>

                  {/* Thumbnail */}
                  <EventImage
                    src={event.image}
                    alt={event.title}
                    category={event.category}
                    className="h-14 w-20 shrink-0 rounded-xl border border-white/10 sm:h-16 sm:w-24"
                  />

                  {/* Name & Location */}
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-white/5 px-2.5 py-0.5 text-[10px] font-semibold text-violet-300 ring-1 ring-white/10">
                        {event.category}
                      </span>
                      <span className="text-xs text-zinc-500">{event.timeLabel}</span>
                    </div>
                    <h3 className="mt-1 truncate font-display text-base font-bold text-white transition-colors group-hover:text-violet-300 sm:text-lg">
                      {event.title}
                    </h3>
                    <p className="mt-0.5 flex items-center gap-1.5 truncate text-xs text-zinc-400">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-zinc-500" />
                      <span className="truncate">
                        {event.venue}, {event.city}
                      </span>
                    </p>
                  </div>
                </div>

                {/* Right: Price & Arrow */}
                <div className="flex items-center justify-between gap-6 pl-[4.5rem] sm:justify-end sm:pl-0">
                  <div className="sm:text-right">
                    <span className="block text-[10px] uppercase tracking-wider text-zinc-500">
                      Tickets from
                    </span>
                    <span className="font-display text-base font-bold text-white">
                      ₹{event.price.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#171821] text-zinc-300 transition-all group-hover:border-violet-500 group-hover:bg-violet-600 group-hover:text-white">
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
