import { Link } from 'react-router-dom';
import {
  Sparkles,
  Mail,
  MapPin,
  Phone,
  Instagram,
  Twitter,
  Linkedin,
  Youtube,
} from 'lucide-react';

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-white/10 bg-[#0c0c10] pt-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 pb-12 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 via-purple-600 to-pink-500 text-white">
                <Sparkles className="h-4 w-4" />
              </span>
              <span className="font-display text-lg font-extrabold tracking-[0.12em] text-white">
                EVENTRA
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-zinc-400">
              A curated event discovery and booking platform built to connect people with live
              concerts, tech summits, creative workshops, and unforgettable city experiences.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {[
                { icon: Instagram, label: 'Instagram', href: '#contact' },
                { icon: Twitter, label: 'Twitter', href: '#contact' },
                { icon: Linkedin, label: 'LinkedIn', href: '#contact' },
                { icon: Youtube, label: 'YouTube', href: '#contact' },
              ].map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#171821] text-zinc-400 transition-colors hover:border-violet-500/40 hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-zinc-300">
              <li>
                <a href="#home" className="transition-colors hover:text-white">
                  Home
                </a>
              </li>
              <li>
                <Link to="/dashboard" className="transition-colors hover:text-white">
                  Explore Events
                </Link>
              </li>
              <li>
                <a href="#categories" className="transition-colors hover:text-white">
                  Categories
                </a>
              </li>
              <li>
                <Link to="/login" className="transition-colors hover:text-white">
                  Login / Sign Up
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Contact Us
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-zinc-300">
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-violet-400" />
                <span>hello@eventra-demo.in</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-violet-400" />
                <span>+91 22 4890 1120</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-violet-400" />
                <span>Bandra Kurla Complex, Mumbai, Maharashtra 400051</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 py-6 text-xs text-zinc-500 sm:flex-row">
          <p>© {new Date().getFullYear()} EVENTRA. Frontend prototype — demo listings only.</p>
          <p>Designed for seamless discovery and booking.</p>
        </div>
      </div>

    </footer>
  );
}
