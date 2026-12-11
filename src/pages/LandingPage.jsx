import { useRef, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
  useMotionTemplate,
  useReducedMotion,
} from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import EventImage from '../components/EventImage';
import BlurText from '../animations/BlurText';
import TextLoop from '../animations/TextLoop';
import Particles from '../animations/Particles';
import ScrollVelocity from '../animations/ScrollVelocity';
import CategoryShowcase from '../components/landing/CategoryShowcase';
import FeaturedEventsSection from '../components/landing/FeaturedEventsSection';
import FinalCtaSection from '../components/landing/FinalCtaSection';
import { HERO_BACKDROP_IMAGES, HERO_POSTERS } from '../data/events';
import { useEvents } from '../context/EventContext';

const HERO_PHRASES = [
  'Discover Amazing Events',
  'Find Your Next Experience',
  'Create Unforgettable Memories',
];

export default function LandingPage() {
  const { events } = useEvents();
  const prefersReducedMotion = useReducedMotion();
  const heroRef = useRef(null);
  const [isCompactViewport, setIsCompactViewport] = useState(
    () => typeof window !== 'undefined' && window.innerWidth < 768
  );

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const update = () => setIsCompactViewport(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const mouseX = useMotionValue(600);
  const mouseY = useMotionValue(360);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 24 });
  const pointerGlow = useMotionTemplate`radial-gradient(520px circle at ${smoothX}px ${smoothY}px, rgba(168, 85, 247, 0.18), rgba(236, 72, 153, 0.08) 40%, transparent 72%)`;

  const handleHeroMouseMove = (e) => {
    if (prefersReducedMotion || !heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const bgSlowY = useTransform(heroScroll, [0, 1], ['0%', '18%']);
  const bgMidY = useTransform(heroScroll, [0, 1], ['0%', '10%']);
  const posterLayerY = useTransform(heroScroll, [0, 1], ['0%', '-6%']);

  return (
    <div id="home" className="min-h-screen bg-[#101014] text-white">
      <Navbar />

      {/* HERO SECTION WITH CINEMATIC BACKDROP, MOUSE LIGHTING & FLOATING POSTERS */}
      <section
        ref={heroRef}
        onMouseMove={handleHeroMouseMove}
        className="relative flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center overflow-hidden px-4 py-12 sm:px-6 lg:px-8 lg:pb-36 lg:pt-20"
      >
        {/* Multi-layered Photographic Background */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <motion.div
            style={prefersReducedMotion ? undefined : { y: bgSlowY }}
            className="absolute -inset-x-8 -top-12 h-[115%] opacity-[0.36] will-change-transform"
          >
            <img
              src={HERO_BACKDROP_IMAGES[0].image}
              alt=""
              className="h-full w-full scale-105 object-cover blur-[3px] saturate-125"
            />
          </motion.div>

          <motion.div
            style={prefersReducedMotion ? undefined : { y: bgMidY }}
            className="absolute -left-20 top-8 h-[64%] w-[52%] overflow-hidden rounded-[48px] opacity-[0.28] shadow-2xl will-change-transform"
          >
            <img
              src={HERO_BACKDROP_IMAGES[1].image}
              alt=""
              className="h-full w-full object-cover blur-[5px]"
            />
          </motion.div>

          <motion.div
            style={prefersReducedMotion ? undefined : { y: bgMidY }}
            className="absolute -right-20 top-14 h-[60%] w-[48%] overflow-hidden rounded-[48px] opacity-[0.26] shadow-2xl will-change-transform"
          >
            <img
              src={HERO_BACKDROP_IMAGES[2].image}
              alt=""
              className="h-full w-full object-cover blur-[5px]"
            />
          </motion.div>

          <div className="absolute inset-x-0 bottom-0 h-[44%] opacity-[0.25]">
            <img
              src={HERO_BACKDROP_IMAGES[3].image}
              alt=""
              className="h-full w-full object-cover blur-[6px]"
            />
          </div>

          <div className="absolute left-1/4 top-1/4 h-[380px] w-[380px] rounded-full bg-violet-600/16 blur-[110px]" />
          <div className="absolute bottom-1/4 right-1/4 h-[340px] w-[340px] rounded-full bg-pink-600/14 blur-[110px]" />

          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(16,16,20,0.44)_0%,rgba(16,16,20,0.82)_65%,#101014_100%)]" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#101014]/65 via-purple-950/10 to-[#101014]" />

          {!prefersReducedMotion && (
            <motion.div
              className="hidden h-full w-full lg:block"
              style={{ background: pointerGlow }}
            />
          )}
        </div>

        {/* React Bits WebGL2 Particles Layer (Hero background only, behind posters & text) */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10">
          <Particles
            particleCount={isCompactViewport ? 60 : 115}
            particleSpread={11}
            speed={0.08}
            particleColors={['#a855f7', '#c084fc', '#ec4899', '#818cf8', '#e9d5ff']}
            moveParticlesOnHover={true}
            particleHoverFactor={1.15}
            alphaParticles={true}
            particleBaseSize={82}
            sizeRandomness={1}
            cameraDistance={22}
            pixelRatio={isCompactViewport ? 1 : 1.5}
            glow={0.6}
            twinkle={0.45}
            connections={true}
            connectionDistance={105}
            hoverEffect="parallax"
            hoverRadius={140}
            clickBurst={true}
            drift="up"
            driftSpeed={0.5}
            opacity={0.68}
            paused={Boolean(prefersReducedMotion)}
          />
        </div>

        {/* Floating Event Posters */}
        <motion.div
          aria-hidden="true"
          style={prefersReducedMotion ? undefined : { y: posterLayerY }}
          className="pointer-events-none absolute inset-0 z-[15] hidden lg:block"
        >
          {HERO_POSTERS.map((poster) => (
            <motion.div
              key={poster.id}
              initial={{ opacity: 0, y: 18, rotate: poster.rotate }}
              animate={
                prefersReducedMotion
                  ? { opacity: 1, y: 0, rotate: poster.rotate }
                  : {
                      opacity: 1,
                      y: [-poster.floatDistance, poster.floatDistance, -poster.floatDistance],
                      rotate: poster.rotate,
                    }
              }
              transition={
                prefersReducedMotion
                  ? { duration: 0.4 }
                  : {
                      opacity: { duration: 0.7, delay: poster.floatDelay * 0.25 },
                      y: {
                        duration: 7.5 + poster.floatDelay * 2,
                        repeat: Infinity,
                        ease: 'easeInOut',
                        delay: poster.floatDelay,
                      },
                    }
              }
              whileHover={{ scale: 1.05, rotate: 0, zIndex: 30 }}
              className={`pointer-events-auto absolute overflow-hidden rounded-2xl border border-white/15 bg-[#171821] shadow-[0_24px_55px_rgba(0,0,0,0.75)] ring-1 ring-white/5 transition-colors hover:border-violet-400/50 ${poster.positionClass}`}
            >
              <EventImage
                src={poster.image}
                alt={poster.title}
                category={poster.tag}
                className="h-full w-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d12]/90 via-[#0d0d12]/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-3">
                <div className="flex items-center justify-between gap-1">
                  <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-medium text-violet-200 backdrop-blur-sm">
                    {poster.tag}
                  </span>
                  <span className="text-[10px] font-medium text-zinc-300">{poster.date}</span>
                </div>
                <p className="mt-1 truncate text-xs font-semibold text-white">
                  {poster.subtitle}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Central Hero Content */}
        <div className="relative z-20 mx-auto flex max-w-xl flex-col items-center text-center lg:max-w-lg xl:max-w-2xl">
          <BlurText
            as="h1"
            text="Where Moments Become Memories."
            delay={70}
            animateBy="words"
            direction="top"
            className="justify-center font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.65)] sm:text-5xl md:text-6xl"
          />

          <div className="mt-5 flex h-8 items-center justify-center text-sm font-semibold tracking-wide sm:text-base">
            <TextLoop
              texts={HERO_PHRASES}
              interval={2800}
              className="bg-gradient-to-r from-violet-300 via-fuchsia-300 to-pink-400 bg-clip-text text-transparent"
            />
          </div>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg">
            Discover extraordinary events, connect with people and experience moments worth
            remembering.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 via-purple-600 to-pink-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-purple-600/25 transition-all hover:brightness-110"
            >
              <span>Explore Events</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/login?mode=signup"
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-[#171821]/85 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:border-white/35 hover:bg-[#1f202c]"
            >
              Get Started
            </Link>
          </div>
        </div>

        {/* Mobile / Tablet Poster Strip */}
        <div className="relative z-20 mt-12 grid w-full max-w-4xl grid-cols-2 gap-3 sm:grid-cols-4 lg:hidden">
          {HERO_POSTERS.slice(0, 4).map((poster) => (
            <div
              key={poster.id}
              className="relative h-40 overflow-hidden rounded-xl border border-white/10 bg-[#171821] shadow-lg"
            >
              <EventImage
                src={poster.image}
                alt={poster.title}
                category={poster.tag}
                className="h-full w-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d12]/90 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-2.5">
                <span className="text-[10px] font-medium text-violet-300">{poster.tag}</span>
                <p className="truncate text-xs font-semibold text-white">{poster.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* EXPLORE BY CATEGORY SECTION */}
      <CategoryShowcase />

      {/* FEATURED EVENTS SECTION */}
      {events.length > 0 && <FeaturedEventsSection />}

      {/* FINAL CTA SECTION */}
      <FinalCtaSection />

      {/* EVENTRA MARQUEE TRANSITION */}
      <div className="w-full overflow-hidden bg-[#101014] py-10 sm:py-14 md:py-16">
        <ScrollVelocity
          texts={['MAKE MEMORIES • DISCOVER • EXPERIENCE •']}
          velocity={48}
          numCopies={6}
          gap={28}
          fadeEdges={false}
          skewWithVelocity={1.2}
          className="bg-gradient-to-r from-violet-400 via-purple-400 to-pink-500 bg-clip-text font-display text-3xl font-extrabold uppercase leading-tight tracking-[0.06em] text-transparent sm:text-5xl md:text-6xl lg:text-7xl"
          scrollerClassName="py-2 !leading-tight"
        />
      </div>
      {/* FOOTER */}
      <Footer />
    </div>
  );
}
