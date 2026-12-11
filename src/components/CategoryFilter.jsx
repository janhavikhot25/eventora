import { EVENT_CATEGORIES } from '../data/events';

export default function CategoryFilter({ selectedCategory, onSelectCategory }) {
  return (
    <div
      role="tablist"
      aria-label="Event categories"
      className="flex items-center gap-2 overflow-x-auto pb-1"
    >
      {EVENT_CATEGORIES.map((category) => {
        const isSelected = selectedCategory === category;
        return (
          <button
            key={category}
            role="tab"
            type="button"
            aria-selected={isSelected}
            onClick={() => onSelectCategory(category)}
            className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-all ${
              isSelected
                ? 'bg-gradient-to-r from-violet-600 via-purple-600 to-pink-600 text-white shadow-md shadow-purple-600/25'
                : 'border border-white/10 bg-[#171821] text-zinc-300 hover:border-white/25 hover:text-white'
            }`}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}
