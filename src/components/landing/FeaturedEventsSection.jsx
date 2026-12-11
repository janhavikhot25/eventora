import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { Calendar, MapPin, ArrowRight, Sparkles } from 'lucide-react';
import BlurText from '../../animations/BlurText';
import ElectricBorder from '../../animations/ElectricBorder';
import EventImage from '../EventImage';
import { useEvents } from '../../context/EventContext';
import CursorSpotlight from '../CursorSpotlight';

const FEATURED_EVENT_IDS = [
  'evt-mumbai-tech-summit',
  'evt-music-festival-live',
  'evt-startup-connect-mumbai',
  'evt-creative-design-workshop',
];

export default function FeaturedEventsSection() {
  const prefersReducedMotion = useReducedMotion();
  const { events } = useEvents();
  const featuredEvents = FEATURED_EVENT_IDS.map((id) =>
    events.find((e) => e.id === id)
  ).filter(Boolean);

  return (
    <section id="featured" className="border-t border-white/10 bg-[#0d0e13] py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-pink-400">
              Featured Events
            </p>
            <BlurText
              as="h2"
              text="Events Worth Stepping Out For."
              delay={60}
              animateBy="words"
              direction="top"
              className="mt-2.5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl"
            />
            <p className="mt-3 max-w-xl text-sm text-zinc-400 sm:text-base">
              Handpicked experiences you won&apos;t want to miss.
            </p>
          </div>

          <Link
            to="/dashboard"
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-xl border border-white/15 bg-[#171821] px-5 py-3 text-sm font-semibold text-white transition-all hover:border-violet-500/45 hover:bg-[#1e202c] md:self-auto"
          >
            <span>View All Events</span>
            <ArrowRight className="h-4 w-4 text-violet-400" />
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
          {featuredEvents.map((event, idx) => {
            const isSpotlight = event.id === 'evt-mumbai-tech-summit';

            const card = (
              <CursorSpotlight as={motion.article}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.07 }}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#171821] transition-all duration-300 hover:-translate-y-1 hover:border-violet-500/45 hover:shadow-[0_18px_45px_rgba(0,0,0,0.55)]"
              >
                <div aria-hidden="true" className="event-card-spotlight-glow" />
                <div className="relative h-44 w-full overflow-hidden">
                  <EventImage
                    src={event.image}
                    alt={event.title}
                    category={event.category}
                    className="h-full w-full transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#171821]/85 via-transparent to-black/25" />

                  <span className="absolute left-3 top-3 rounded-full border border-white/15 bg-[#101014]/80 px-2.5 py-1 text-[11px] font-semibold text-violet-200 backdrop-blur-md">
                    {event.category}
                  </span>

                  {isSpotlight && (
                    <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-violet-600 to-pink-600 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-md">
                      <Sparkles className="h-3 w-3" />
                      <span>Featured</span>
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <div className="flex items-center gap-1.5 text-xs font-medium text-violet-400">
                      <Calendar className="h-3.5 w-3.5 shrink-0" />
                      <span>{event.dateLabel}</span>
                    </div>
                    <h3 className="mt-1.5 line-clamp-1 font-display text-base font-bold text-white transition-colors group-hover:text-violet-200">
                      {event.title}
                    </h3>
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-zinc-400">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-zinc-500" />
                      <span className="line-clamp-1">
                        {event.venue}, {event.city}
                      </span>
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
                    <div>
                      <span className="block text-[10px] uppercase tracking-wider text-zinc-500">
                        From
                      </span>
                      <span className="font-display text-base font-bold text-white">
                        ₹{event.price.toLocaleString('en-IN')}
                      </span>
                    </div>

                    <Link
                      to={`/dashboard?event=${encodeURIComponent(event.id)}`}
                      className="inline-flex items-center gap-1 rounded-lg bg-white/5 px-3 py-2 text-xs font-semibold text-white ring-1 ring-white/10 transition-all hover:bg-gradient-to-r hover:from-violet-600 hover:to-pink-600 hover:ring-transparent"
                    >
                      <span>View Event</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </CursorSpotlight>
            );

            return (
              <ElectricBorder
                key={event.id}
                color="#a855f7"
                speed={1}
                chaos={0.75}
                thickness={2}
                borderRadius={16}
                className="h-full"
                hoverOnly
              >
                {card}
              </ElectricBorder>
            );
          })}
        </div>
      </div>
    </section>
  );
}
