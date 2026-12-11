import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import BlurText from '../../animations/BlurText';
import EventImage from '../EventImage';

const WHY_ROWS = [
  {
    step: '01',
    label: 'DISCOVER MORE',
    title: 'Explore every scene in one curated feed.',
    description:
      'Explore different experiences, events and activities in one place—from stadium concerts and founder roundtables to weekend studio workshops.',
    image:
      'https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1100&q=80',
    alt: 'Audience gathered at a vibrant conference and live talk',
    category: 'Discovery',
    ctaLabel: 'Browse Feed',
    ctaTo: '/dashboard',
  },
  {
    step: '02',
    label: 'BOOK WITH EASE',
    title: 'Pick your pass and confirm in seconds.',
    description:
      'Find your event, select tickets and complete your demo booking through a simple interface with transparent pricing tiers and instant reference codes.',
    image:
      'https://images.unsplash.com/photo-1542318099375-c20b8c991bbe?auto=format&fit=crop&w=1100&q=80',
    alt: 'Keynote speaker on illuminated conference stage',
    category: 'Booking Flow',
    ctaLabel: 'See Event Tiers',
    ctaTo: '/dashboard?event=evt-mumbai-tech-summit',
  },
  {
    step: '03',
    label: 'KEEP EVERYTHING TOGETHER',
    title: 'Your bookings and wishlist, always organized.',
    description:
      'Save events and manage your upcoming bookings from one dashboard so every confirmed pass and bookmarked highlight stays one click away.',
    image:
      'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=1100&q=80',
    alt: 'Interactive collaborative workshop session',
    category: 'Dashboard',
    ctaLabel: 'Open Dashboard',
    ctaTo: '/dashboard',
  },
];

function AlternatingRow({ item, index }) {
  const rowRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const isReversed = index % 2 === 1;

  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ['start end', 'end start'],
  });
  const imageParallax = useTransform(scrollYProgress, [0, 1], ['-5%', '5%']);

  return (
    <div
      ref={rowRef}
      className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14"
    >
      {/* Image Block */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.55 }}
        className={`lg:col-span-6 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}
      >
        <div className="relative h-64 overflow-hidden rounded-2xl border border-white/10 bg-[#171821] shadow-[0_24px_60px_rgba(0,0,0,0.55)] sm:h-80">
          <motion.div
            style={prefersReducedMotion ? undefined : { y: imageParallax }}
            className="h-[112%] w-full -translate-y-[6%]"
          >
            <EventImage
              src={item.image}
              alt={item.alt}
              category={item.category}
              className="h-full w-full"
            />
          </motion.div>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101014]/70 via-transparent to-transparent" />
          <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-[#101014]/75 px-3 py-1 text-[11px] font-bold tracking-widest text-violet-300 backdrop-blur-md">
            {item.step} / {item.label}
          </span>
        </div>
      </motion.div>

      {/* Editorial Text Block */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.55, delay: 0.1 }}
        className={`lg:col-span-6 ${isReversed ? 'lg:order-1' : 'lg:order-2'}`}
      >
        <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-violet-400">
          <span className="h-px w-6 bg-gradient-to-r from-violet-500 to-pink-500" />
          <span>{item.label}</span>
        </div>
        <h3 className="mt-3 font-display text-2xl font-bold leading-snug text-white sm:text-3xl">
          {item.title}
        </h3>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-zinc-400">
          {item.description}
        </p>
        <div className="mt-6">
          <Link
            to={item.ctaTo}
            className="inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-violet-300"
          >
            <span>{item.ctaLabel}</span>
            <ArrowRight className="h-4 w-4 text-violet-400" />
          </Link>
        </div>
      </motion.div>
    </div>
  );
}

export default function WhyEventraSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-violet-400">
          Why EVENTRA
        </p>
        <BlurText
          as="h2"
          text="Your Next Experience, Made Simple."
          delay={60}
          animateBy="words"
          direction="top"
          className="mt-2.5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl"
        />
      </div>

      <div className="mt-16 space-y-20">
        {WHY_ROWS.map((item, idx) => (
          <AlternatingRow key={item.step} item={item} index={idx} />
        ))}
      </div>
    </section>
  );
}
