import { useState, useRef, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Sparkles,
  Search,
  Bell,
  LogOut,
  ChevronDown,
  Ticket,
  Heart,
  Compass,
  Receipt,
  Home,
  Menu,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useEvents } from '../context/EventContext';
import { isSeedDataEnabled } from '../config/env.js';

export default function DashboardNavbar({ searchQuery, onSearchChange, wide = false }) {
  const { user, logout } = useAuth();
  const { bookings, savedIds, transactions } = useEvents();
  const navigate = useNavigate();

  const [profileOpen, setProfileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const profileRef = useRef(null);
  const notifRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setNotifOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  const initials = (user?.fullName || 'EV')
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const navLinkClass = ({ isActive }) =>
    `inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
      isActive
        ? 'bg-violet-500/15 text-white border border-violet-500/30'
        : 'text-zinc-400 hover:bg-white/5 hover:text-white border border-transparent'
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#101014]/90 backdrop-blur-xl">
      <div className={`mx-auto flex h-16 items-center justify-between gap-4 px-3 sm:px-5 lg:px-6 ${wide ? 'w-full max-w-[1800px]' : 'max-w-7xl'}`}>
        {/* Left: Brand */}
        <Link to="/dashboard" className="flex shrink-0 items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 via-purple-600 to-pink-500 text-white">
            <Sparkles className="h-4 w-4" />
          </span>
          <span className="font-display text-base font-extrabold tracking-[0.12em] text-white">
            EVENTRA
          </span>
        </Link>

        {/* Middle: Dashboard Sections */}
        <nav aria-label="Dashboard navigation" className="hidden items-center gap-2 md:flex">
          <NavLink to="/dashboard" className={navLinkClass}>
            <Compass className="h-4 w-4" />
            <span>Discover</span>
          </NavLink>
          <NavLink to="/bookings" className={navLinkClass}>
            <Ticket className="h-4 w-4" />
            <span>My Bookings</span>
            {bookings.length > 0 && (
              <span className="ml-0.5 rounded-full bg-violet-600 px-1.5 py-0.5 text-[10px] font-bold text-white">
                {bookings.length}
              </span>
            )}
          </NavLink>
          <NavLink to="/saved" className={navLinkClass}>
            <Heart className="h-4 w-4" />
            <span>Saved Events</span>
            {savedIds.length > 0 && (
              <span className="ml-0.5 rounded-full bg-pink-600 px-1.5 py-0.5 text-[10px] font-bold text-white">
                {savedIds.length}
              </span>
            )}
          </NavLink>
          <NavLink to="/transactions" className={navLinkClass}>
            <Receipt className="h-4 w-4" />
            <span>Transactions</span>
            {transactions.length > 0 && (
              <span className="ml-0.5 rounded-full bg-violet-600 px-1.5 py-0.5 text-[10px] font-bold text-white">
                {transactions.length}
              </span>
            )}
          </NavLink>
        </nav>

        {/* Right: Quick Search, Notifications, Profile, Logout */}
        <div className="flex items-center gap-2 sm:gap-3">
          {onSearchChange && (
            <div className="hidden items-center sm:flex">
              {searchOpen ? (
                <div className="relative flex items-center">
                  <Search className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-zinc-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    placeholder="Quick search..."
                    autoFocus
                    className="w-44 rounded-lg border border-white/15 bg-[#171821] py-1.5 pl-8 pr-7 text-xs text-white placeholder-zinc-500 focus:border-violet-500 focus:outline-none lg:w-56"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      onSearchChange('');
                      setSearchOpen(false);
                    }}
                    aria-label="Close quick search"
                    className="absolute right-2 text-zinc-400 hover:text-white"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setSearchOpen(true)}
                  aria-label="Search events"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#171821] text-zinc-300 transition-colors hover:border-white/20 hover:text-white"
                >
                  <Search className="h-4 w-4" />
                </button>
              )}
            </div>
          )}

          {/* Notifications */}
          <div className="relative" ref={notifRef}>
            <button
              type="button"
              onClick={() => setNotifOpen((prev) => !prev)}
              aria-label="Notifications"
              aria-expanded={notifOpen}
              className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#171821] text-zinc-300 transition-colors hover:border-white/20 hover:text-white"
            >
              <Bell className="h-4 w-4" />
              <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-pink-500" />
            </button>

            {notifOpen && (
              <div className="absolute right-0 mt-2 w-72 rounded-xl border border-white/10 bg-[#171821] p-3 shadow-2xl">
                <div className="flex items-center justify-between border-b border-white/10 pb-2">
                  <span className="text-xs font-semibold text-white">Notifications</span>
                  <span className="text-[10px] text-violet-400">Demo Feed</span>
                </div>
                <div className="mt-2 space-y-2 text-xs">
                  {bookings.length > 0 ? (
                    <div className="rounded-lg bg-white/5 p-2.5">
                      <p className="font-medium text-white">Latest Demo Booking</p>
                      <p className="mt-0.5 text-zinc-400">
                        {bookings[0].eventTitle} ({bookings[0].reference})
                      </p>
                    </div>
                  ) : (
                    <div className="rounded-lg bg-white/5 p-2.5">
                      <p className="font-medium text-white">Mumbai Tech Summit 2026</p>
                      <p className="mt-0.5 text-zinc-400">
                        Early passes are now open for preview booking.
                      </p>
                    </div>
                  )}
                  <div className="rounded-lg bg-white/5 p-2.5">
                    <p className="font-medium text-white">Saved Wishlist</p>
                    <p className="mt-0.5 text-zinc-400">
                      You have {savedIds.length} saved event{savedIds.length === 1 ? '' : 's'}.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Profile Dropdown */}
          <div className="relative" ref={profileRef}>
            <button
              type="button"
              onClick={() => setProfileOpen((prev) => !prev)}
              aria-expanded={profileOpen}
              className="flex items-center gap-2 rounded-lg border border-white/10 bg-[#171821] py-1.5 pl-1.5 pr-2.5 text-left transition-colors hover:border-white/20"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-md bg-gradient-to-br from-violet-500 to-pink-500 text-[11px] font-bold text-white">
                {initials}
              </span>
              <span className="hidden max-w-[110px] truncate text-xs font-medium text-zinc-200 sm:block">
                {user?.fullName || 'Explorer'}
              </span>
              <ChevronDown className="h-3.5 w-3.5 text-zinc-400" />
            </button>

            {profileOpen && (
              <div className="absolute right-0 mt-2 w-56 rounded-xl border border-white/10 bg-[#171821] p-2 shadow-2xl">
                <div className="border-b border-white/10 px-3 py-2">
                  <p className="truncate text-xs font-semibold text-white">
                    {user?.fullName}
                  </p>
                  <p className="truncate text-[11px] text-zinc-400">{user?.email}</p>
                </div>
                <div className="mt-1 space-y-1">
                  <Link
                    to="/"
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs text-zinc-300 hover:bg-white/5 hover:text-white"
                  >
                    <Home className="h-3.5 w-3.5" />
                    <span>Landing Page</span>
                  </Link>
                  <Link
                    to="/bookings"
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs text-zinc-300 hover:bg-white/5 hover:text-white"
                  >
                    <Ticket className="h-3.5 w-3.5" />
                    <span>My Bookings ({bookings.length})</span>
                  </Link>
                  <Link
                    to="/saved"
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs text-zinc-300 hover:bg-white/5 hover:text-white"
                  >
                    <Heart className="h-3.5 w-3.5" />
                    <span>Saved Events ({savedIds.length})</span>
                  </Link>
                  <Link
                    to="/transactions"
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs text-zinc-300 hover:bg-white/5 hover:text-white"
                  >
                    <Receipt className="h-3.5 w-3.5" />
                    <span>Transactions ({transactions.length})</span>
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-rose-300 hover:bg-rose-500/10"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    <span>Logout</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Direct Logout Button on Larger Screens */}
          <button
            type="button"
            onClick={handleLogout}
            title="Logout"
            className="hidden items-center gap-1.5 rounded-lg border border-white/10 bg-[#171821] px-3 py-2 text-xs font-medium text-zinc-300 transition-colors hover:border-rose-500/40 hover:text-rose-200 lg:inline-flex"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Logout</span>
          </button>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle dashboard menu"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#171821] text-zinc-300 md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#101014] px-4 py-3 md:hidden">
          <nav className="flex flex-col gap-1.5">
            <NavLink
              to="/dashboard"
              onClick={() => setMobileOpen(false)}
              className={navLinkClass}
            >
              <Compass className="h-4 w-4" />
              <span>Discover</span>
            </NavLink>
            <NavLink
              to="/bookings"
              onClick={() => setMobileOpen(false)}
              className={navLinkClass}
            >
              <Ticket className="h-4 w-4" />
              <span>My Bookings ({bookings.length})</span>
            </NavLink>
            <NavLink
              to="/saved"
              onClick={() => setMobileOpen(false)}
              className={navLinkClass}
            >
              <Heart className="h-4 w-4" />
              <span>Saved Events ({savedIds.length})</span>
            </NavLink>
            <NavLink
              to="/transactions"
              onClick={() => setMobileOpen(false)}
              className={navLinkClass}
            >
              <Receipt className="h-4 w-4" />
              <span>Transactions ({transactions.length})</span>
            </NavLink>
            <button
              type="button"
              onClick={handleLogout}
              className="mt-1 flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-rose-300 hover:bg-rose-500/10"
            >
              <LogOut className="h-4 w-4" />
              <span>Logout</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
