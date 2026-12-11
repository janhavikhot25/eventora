import { Search, MapPin, Tag, ArrowUpDown, X } from 'lucide-react';
import { EVENT_CATEGORIES } from '../data/events';

export default function SearchBar({
  searchQuery,
  onSearchChange,
  selectedLocation,
  onLocationChange,
  locations,
  selectedCategory,
  onCategoryChange,
  sortBy,
  onSortChange,
  onReset,
}) {
  const hasFilters =
    searchQuery ||
    selectedLocation !== 'All Locations' ||
    selectedCategory !== 'All Events' ||
    sortBy !== 'date-asc';

  return (
    <div className="rounded-2xl border border-white/10 bg-[#171821] p-3 shadow-xl">
      <div className="grid gap-2.5 md:grid-cols-12">
        {/* Search by event name */}
        <div className="relative md:col-span-5">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
          <input
            type="text"
            aria-label="Search event name"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search event name, venue, or organizer..."
            className="w-full rounded-xl border border-white/10 bg-[#101014] py-2.5 pl-10 pr-8 text-sm text-white placeholder-zinc-500 transition-colors focus:border-violet-500 focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search query"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Location Filter */}
        <div className="relative md:col-span-3">
          <MapPin className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-violet-400" />
          <select
            aria-label="Filter by location"
            value={selectedLocation}
            onChange={(e) => onLocationChange(e.target.value)}
            className="w-full appearance-none rounded-xl border border-white/10 bg-[#101014] py-2.5 pl-9 pr-8 text-sm text-white transition-colors focus:border-violet-500 focus:outline-none"
          >
            {locations.map((loc) => (
              <option key={loc} value={loc} className="bg-[#171821] text-white">
                {loc}
              </option>
            ))}
          </select>
        </div>

        {/* Category Dropdown */}
        <div className="relative md:col-span-2">
          <Tag className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-pink-400" />
          <select
            aria-label="Filter by event category"
            value={selectedCategory}
            onChange={(e) => onCategoryChange(e.target.value)}
            className="w-full appearance-none rounded-xl border border-white/10 bg-[#101014] py-2.5 pl-9 pr-6 text-sm text-white transition-colors focus:border-violet-500 focus:outline-none"
          >
            {EVENT_CATEGORIES.map((cat) => (
              <option key={cat} value={cat} className="bg-[#171821] text-white">
                {cat}
              </option>
            ))}
          </select>
        </div>

        {/* Sort By */}
        <div className="relative md:col-span-2">
          <ArrowUpDown className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
          <select
            aria-label="Sort events"
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            className="w-full appearance-none rounded-xl border border-white/10 bg-[#101014] py-2.5 pl-9 pr-6 text-sm text-white transition-colors focus:border-violet-500 focus:outline-none"
          >
            <option value="date-asc" className="bg-[#171821]">
              Date: Soonest
            </option>
            <option value="date-desc" className="bg-[#171821]">
              Date: Latest
            </option>
            <option value="price-asc" className="bg-[#171821]">
              Price: Low to High
            </option>
            <option value="price-desc" className="bg-[#171821]">
              Price: High to Low
            </option>
          </select>
        </div>
      </div>

      {hasFilters && (
        <div className="mt-2.5 flex items-center justify-end border-t border-white/5 pt-2">
          <button
            type="button"
            onClick={onReset}
            className="text-xs font-medium text-violet-400 transition-colors hover:text-violet-300"
          >
            Reset all filters
          </button>
        </div>
      )}
    </div>
  );
}
