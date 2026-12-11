import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { isAuthenticated } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  const handleSectionLink = (e, hashId) => {
    e.preventDefault();
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate(`/#${hashId}`);
      setTimeout(() => {
        document.getElementById(hashId)?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
      return;
    }
    if (hashId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    document.getElementById(hashId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/10 bg-[#101014]/85 backdrop-blur-xl shadow-[0_8px_30px_rgba(0,0,0,0.45)]'
          : 'border-b border-transparent bg-[#101014]/60 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: EVENTRA Logo */}
        <Link
          to="/"
          onClick={(e) => handleSectionLink(e, 'home')}
          className="group flex items-center gap-2.5 focus:outline-none"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 via-purple-600 to-pink-500 text-white shadow-md shadow-purple-500/25">
            <Sparkles className="h-4 w-4" />
          </span>
          <span className="font-display text-lg font-extrabold tracking-[0.12em] text-white">
            EVENTRA
          </span>
        </Link>

        {/* Center Navigation Links (Desktop) */}
        <nav aria-label="Main navigation" className="hidden items-center gap-8 md:flex">
          <a
            href="#home"
            onClick={(e) => handleSectionLink(e, 'home')}
            className="text-sm font-medium text-zinc-300 transition-colors hover:text-white"
          >
            Home
          </a>
          <Link
            to="/dashboard"
            className="text-sm font-medium text-zinc-300 transition-colors hover:text-white"
          >
            Explore Events
          </Link>
          <a
            href="#categories"
            onClick={(e) => handleSectionLink(e, 'categories')}
            className="text-sm font-medium text-zinc-300 transition-colors hover:text-white"
          >
            Categories
          </a>
          <a
            href="#contact"
            onClick={(e) => handleSectionLink(e, 'contact')}
            className="text-sm font-medium text-zinc-300 transition-colors hover:text-white"
          >
            Contact
          </a>
        </nav>

        {/* Right Actions (Desktop) */}
        <div className="hidden items-center gap-3 md:flex">
          {isAuthenticated ? (
            <Link
              to="/dashboard"
              className="rounded-lg bg-gradient-to-r from-violet-600 to-pink-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-purple-600/20 transition-all hover:brightness-110"
            >
              Go to Dashboard
            </Link>
          ) : (
            <>
              <Link
                to="/login"
                className="rounded-lg px-4 py-2 text-sm font-medium text-zinc-200 transition-colors hover:bg-white/5 hover:text-white"
              >
                Login
              </Link>
              <Link
                to="/login?mode=signup"
                className="rounded-lg bg-gradient-to-r from-violet-600 via-purple-600 to-pink-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-purple-600/20 transition-all hover:brightness-110"
              >
                Get Started
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-zinc-200 md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#101014]/95 px-4 pb-6 pt-4 backdrop-blur-xl md:hidden">
          <nav className="flex flex-col gap-3">
            <a
              href="#home"
              onClick={(e) => handleSectionLink(e, 'home')}
              className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-200 hover:bg-white/5"
            >
              Home
            </a>
            <Link
              to="/dashboard"
              className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-200 hover:bg-white/5"
            >
              Explore Events
            </Link>
            <a
              href="#categories"
              onClick={(e) => handleSectionLink(e, 'categories')}
              className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-200 hover:bg-white/5"
            >
              Categories
            </a>
            <a
              href="#contact"
              onClick={(e) => handleSectionLink(e, 'contact')}
              className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-200 hover:bg-white/5"
            >
              Contact
            </a>
            <div className="mt-2 flex flex-col gap-2 border-t border-white/10 pt-4">
              {isAuthenticated ? (
                <Link
                  to="/dashboard"
                  className="rounded-lg bg-gradient-to-r from-violet-600 to-pink-600 px-4 py-2.5 text-center text-sm font-semibold text-white"
                >
                  Go to Dashboard
                </Link>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="rounded-lg border border-white/15 px-4 py-2.5 text-center text-sm font-medium text-white hover:bg-white/5"
                  >
                    Login
                  </Link>
                  <Link
                    to="/login?mode=signup"
                    className="rounded-lg bg-gradient-to-r from-violet-600 via-purple-600 to-pink-600 px-4 py-2.5 text-center text-sm font-semibold text-white"
                  >
                    Get Started
                  </Link>
                </>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
