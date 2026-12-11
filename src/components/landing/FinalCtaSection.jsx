import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import BlurText from '../../animations/BlurText';
import EventImage from '../EventImage';
import { FEATURED_EXPERIENCE_IMAGE } from '../../data/events';

export default function FinalCtaSection() {
  return (
    <section className="relative overflow-hidden border-t border-white/10 py-20 lg:py-24">
      {/* Large Event Background Photograph */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <EventImage
          src={FEATURED_EXPERIENCE_IMAGE}
          alt="Concert audience enjoying live music festival"
          category="Live Festival"
          className="h-full w-full"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0d0e13] via-[#101014]/75 to-[#0c0c10]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.22)_0%,rgba(16,16,20,0.85)_75%)]" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <BlurText
          as="h2"
          text="Your Next Favourite Memory Is Waiting."
          delay={60}
          animateBy="words"
          direction="top"
          className="justify-center font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl"
        />
        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-zinc-200 sm:text-lg">
          Explore exciting experiences, discover new places and make every moment count.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 via-purple-600 to-pink-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-purple-600/30 transition-all hover:brightness-110"
          >
            <span>Explore Events</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/login?mode=signup"
            className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-[#101014]/75 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:border-white/45 hover:bg-[#171821]"
          >
            Join EVENTRA
          </Link>
        </div>
      </div>
    </section>
  );
}
