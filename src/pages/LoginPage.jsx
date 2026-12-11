import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation, useSearchParams } from 'react-router-dom';
import {
  Eye,
  EyeOff,
  ArrowLeft,
  Sparkles,
  Mail,
  Lock,
  User,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { AUTH_COVER_IMAGE } from '../data/events';
import EventImage from '../components/EventImage';
import { isSeedDataEnabled } from '../config/env.js';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function LoginPage() {
  const [searchParams] = useSearchParams();
  const initialMode = searchParams.get('mode') === 'signup' ? 'signup' : 'login';
  const [mode, setMode] = useState(initialMode);

  const { login, signup, isAuthenticated, sessionExpired } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTarget = location.state?.from || '/dashboard';

  // Form states
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (isAuthenticated) {
      navigate(redirectTarget, { replace: true });
    }
  }, [isAuthenticated, navigate, redirectTarget]);

  useEffect(() => {
    setMode(searchParams.get('mode') === 'signup' ? 'signup' : 'login');
    setError('');
    if (searchParams.get('expired') === '1' || sessionExpired) {
      setNotice('Your session expired. Please sign in again to continue.');
    } else {
      setNotice('');
    }
  }, [searchParams, sessionExpired]);

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setError('');
    setNotice('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setNotice('');

    if (mode === 'signup' && !fullName.trim()) {
      setError('Please enter your full name.');
      return;
    }

    if (!email.trim()) {
      setError('Please enter your email address.');
      return;
    }

    if (!EMAIL_REGEX.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    if (!password) {
      setError('Please enter your password.');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    if (mode === 'signup') {
      if (!confirmPassword) {
        setError('Please confirm your password.');
        return;
      }
      if (password !== confirmPassword) {
        setError('Passwords do not match.');
        return;
      }
      setSubmitting(true);
      let res;
      try { res = await signup({ fullName, email, password }); }
      catch (requestError) { res = { ok: false, error: requestError.message }; }
      finally { setSubmitting(false); }
      if (!res.ok) {
        setError(res.error);
        return;
      }
      navigate(redirectTarget, { replace: true });
      return;
    }

    setSubmitting(true);
    let res;
    try { res = await login({ email, password, rememberMe }); }
    catch (requestError) { res = { ok: false, error: requestError.message }; }
    finally { setSubmitting(false); }
    if (!res.ok) {
      setError(res.error);
      return;
    }
    navigate(redirectTarget, { replace: true });
  };

  const handleFillDemoCredentials = () => {
    setMode('login');
    setEmail('demo@eventra.in');
    setPassword('eventra123');
    setError('');
    setNotice('Demo credentials filled. Click Login to enter the dashboard.');
  };

  const handleForgotPassword = () => {
    setError('');
    setNotice(
      'Demo mode: Use demo@eventra.in / eventra123 or create a new demo account below.'
    );
  };

  return (
    <div className="grid min-h-screen bg-[#101014] text-white lg:grid-cols-12">
      {/* Left Side: Event Photography Split Panel */}
      <div className="relative hidden min-h-screen overflow-hidden lg:col-span-6 lg:block">
        <EventImage
          src={AUTH_COVER_IMAGE}
          alt="Live concert festival crowd at night"
          category="Live Festival"
          loading="eager"
          className="h-full w-full"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#101014]/95 via-[#101014]/25 to-[#101014]/40" />

        {/* Top Branding */}
        <div className="absolute left-8 top-8 z-10 flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 via-purple-600 to-pink-500 text-white shadow-md">
            <Sparkles className="h-4 w-4" />
          </span>
          <span className="font-display text-lg font-extrabold tracking-[0.12em] text-white">
            EVENTRA
          </span>
        </div>

        {/* Bottom Overlay Copy */}
        <div className="absolute bottom-12 left-8 right-12 z-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-300">
            Member Access
          </p>
          <h2 className="mt-3 font-display text-4xl font-bold leading-tight text-white">
            Your Next Great Experience Starts Here.
          </h2>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-zinc-300">
            Sign in to explore curated concerts, tech conferences, workshops, and save or book
            your favorite upcoming events.
          </p>
        </div>
      </div>

      {/* Right Side: Auth Form */}
      <div className="flex flex-col justify-between px-6 py-8 sm:px-12 lg:col-span-6 lg:px-16">
        <div className="flex items-center justify-between">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-zinc-400 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Home</span>
          </Link>
          <div className="flex items-center gap-2 lg:hidden">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-pink-500 text-white">
              <Sparkles className="h-3.5 w-3.5" />
            </span>
            <span className="font-display text-sm font-extrabold tracking-[0.12em]">
              EVENTRA
            </span>
          </div>
        </div>

        <div className="mx-auto my-auto w-full max-w-md py-10">
          {/* Mode Tabs */}
          <div className="mb-8 inline-flex w-full rounded-xl border border-white/10 bg-[#171821] p-1">
            <button
              type="button"
              onClick={() => switchMode('login')}
              className={`w-1/2 rounded-lg py-2 text-sm font-semibold transition-all ${
                mode === 'login'
                  ? 'bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-sm'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => switchMode('signup')}
              className={`w-1/2 rounded-lg py-2 text-sm font-semibold transition-all ${
                mode === 'signup'
                  ? 'bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-sm'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              Create Account
            </button>
          </div>

          <h1 className="font-display text-2xl font-bold text-white sm:text-3xl">
            {mode === 'login' ? 'Welcome back' : 'Create your account'}
          </h1>
          <p className="mt-2 text-sm text-zinc-400">
            {mode === 'login'
              ? 'Enter your credentials to access your EVENTRA dashboard.'
              : 'Sign up for a demo profile to discover and book events.'}
          </p>

          {error && (
            <div
              role="alert"
              className="mt-5 flex items-start gap-2.5 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-200"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
              <span>{error}</span>
            </div>
          )}

          {notice && (
            <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-violet-500/30 bg-violet-500/10 px-4 py-3 text-sm text-violet-200">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-violet-400" />
              <span>{notice}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
            {mode === 'signup' && (
              <div>
                <label
                  htmlFor="fullName"
                  className="mb-1.5 block text-xs font-medium text-zinc-300"
                >
                  Full Name
                </label>
                <div className="relative">
                  <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                  <input
                    id="fullName"
                    type="text"
                    autoComplete="name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Aarav Mehta"
                    className="w-full rounded-xl border border-white/10 bg-[#171821] py-3 pl-10 pr-4 text-sm text-white placeholder-zinc-500 transition-colors focus:border-violet-500 focus:outline-none"
                  />
                </div>
              </div>
            )}

            <div>
              <label
                htmlFor="email"
                className="mb-1.5 block text-xs font-medium text-zinc-300"
              >
                Email Address
              </label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-white/10 bg-[#171821] py-3 pl-10 pr-4 text-sm text-white placeholder-zinc-500 transition-colors focus:border-violet-500 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="password"
                className="mb-1.5 block text-xs font-medium text-zinc-300"
              >
                Password
              </label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimum 6 characters"
                  className="w-full rounded-xl border border-white/10 bg-[#171821] py-3 pl-10 pr-11 text-sm text-white placeholder-zinc-500 transition-colors focus:border-violet-500 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-zinc-400 hover:text-white"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {mode === 'signup' && (
              <div>
                <label
                  htmlFor="confirmPassword"
                  className="mb-1.5 block text-xs font-medium text-zinc-300"
                >
                  Confirm Password
                </label>
                <div className="relative">
                  <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                  <input
                    id="confirmPassword"
                    type={showConfirmPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter your password"
                    className="w-full rounded-xl border border-white/10 bg-[#171821] py-3 pl-10 pr-11 text-sm text-white placeholder-zinc-500 transition-colors focus:border-violet-500 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword((prev) => !prev)}
                    aria-label={
                      showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-zinc-400 hover:text-white"
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>
            )}

            {mode === 'login' && (
              <div className="flex items-center justify-between pt-1 text-xs">
                <label className="flex cursor-pointer items-center gap-2 text-zinc-300">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="h-4 w-4 rounded border-white/20 bg-[#171821] text-violet-600 focus:ring-violet-500"
                  />
                  <span>Remember me</span>
                </label>
                <button
                  type="button"
                  onClick={handleForgotPassword}
                  className="font-medium text-violet-400 hover:text-violet-300"
                >
                  Forgot Password?
                </button>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="mt-2 w-full rounded-xl bg-gradient-to-r from-violet-600 via-purple-600 to-pink-600 py-3.5 text-sm font-semibold text-white shadow-lg shadow-purple-600/25 transition-all hover:brightness-110"
            >
              {submitting ? 'Please wait...' : mode === 'login' ? 'Login' : 'Create Account'}
            </button>
          </form>

          {mode === 'login' && isSeedDataEnabled() && (
            <button
              type="button"
              onClick={handleFillDemoCredentials}
              className="mt-3 w-full rounded-xl border border-white/10 bg-[#171821] py-2.5 text-xs font-medium text-zinc-300 transition-colors hover:border-violet-500/40 hover:text-white"
            >
              Fill Demo Account (demo@eventra.in / eventra123)
            </button>
          )}

          <p className="mt-6 text-center text-sm text-zinc-400">
            {mode === 'login' ? (
              <>
                Don&apos;t have an account?{' '}
                <button
                  type="button"
                  onClick={() => switchMode('signup')}
                  className="font-semibold text-violet-400 hover:text-violet-300"
                >
                  Create an Account
                </button>
              </>
            ) : (
              <>
                Already have an account?{' '}
                <button
                  type="button"
                  onClick={() => switchMode('login')}
                  className="font-semibold text-violet-400 hover:text-violet-300"
                >
                  Login
                </button>
              </>
            )}
          </p>
        </div>

        <p className="text-center text-xs text-zinc-500">
          Demo authentication prototype — session stored locally for preview purposes only.
        </p>
      </div>
    </div>
  );
}
