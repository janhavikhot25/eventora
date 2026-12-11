import BlurText from '../../animations/BlurText';
import { VelocityRow } from '../../animations/ScrollVelocity';
import EventImage from '../EventImage';
import { SHOWCASE_GALLERY_ROW_1, SHOWCASE_GALLERY_ROW_2 } from '../../data/events';

function PhotoStripRow({ items }) {
  return (
    <div className="flex items-center gap-4 pr-4">
      {items.map((item) => (
        <div
          key={item.id}
          className="group relative h-40 w-64 shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-[#171821] shadow-lg sm:h-44 sm:w-72"
        >
          <EventImage
            src={item.image}
            alt={item.title}
            category={item.tag}
            className="h-full w-full transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b10]/90 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-95" />
          <div className="absolute bottom-3 left-3.5 right-3.5">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-violet-300">
              {item.tag}
            </span>
            <p className="truncate text-sm font-semibold text-white">{item.title}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function HorizontalEventShowcase() {
  return (
    <section className="overflow-hidden border-y border-white/10 bg-[#0d0e13] py-20">
      <div className="mx-auto mb-10 max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-pink-400">
          Live Gallery
        </p>
        <BlurText
          as="h2"
          text="There's Always Something Happening."
          delay={60}
          animateBy="words"
          direction="top"
          className="mt-2.5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl"
        />
      </div>

      {/* Two Opposite-Moving Photo Strips powered by React Bits ScrollVelocity */}
      <div className="space-y-4">
        <VelocityRow baseVelocity={38} numCopies={3} damping={55} stiffness={380}>
          <PhotoStripRow items={SHOWCASE_GALLERY_ROW_1} />
        </VelocityRow>

        <VelocityRow baseVelocity={-38} numCopies={3} damping={55} stiffness={380}>
          <PhotoStripRow items={SHOWCASE_GALLERY_ROW_2} />
        </VelocityRow>
      </div>
    </section>
  );
}
