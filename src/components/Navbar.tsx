import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  activeSection: string;
}

const NAV_LINKS = [
  { href: '#home', id: 'home', label: 'Home' },
  { href: '#about', id: 'about', label: 'About' },
  { href: '#expertise', id: 'expertise', label: 'Expertise' },
  { href: '#experience', id: 'experience', label: 'Experience' },
  { href: '#achievements', id: 'achievements', label: 'Achievements' },
  { href: '#education', id: 'education', label: 'Education' },
  { href: '#skills', id: 'skills', label: 'Skills' },
];

export function Navbar({ activeSection }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#C4C6CE]">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between gap-8">
        <a
          href="#home"
          className="flex items-center gap-2.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#142B45] rounded shrink-0 whitespace-nowrap"
        >
          <span className="w-9 h-9 rounded bg-[#142B45] text-white font-display text-base font-semibold flex items-center justify-center shrink-0">
            RF
          </span>
          <span className="font-headline text-base font-semibold text-[#142B45] group-hover:text-[#006A67] transition-colors duration-150 whitespace-nowrap">
            Rifat Farzana Sumi
          </span>
        </a>

        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-6">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 pb-0.5 border-b-2 ${
                  isActive
                    ? 'text-[#142B45] border-[#006A67]'
                    : 'text-[#43474D] border-transparent hover:text-[#006A67]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className="hidden lg:inline-flex items-center justify-center px-4 py-2 rounded bg-[#142B45] text-white text-sm font-semibold hover:bg-[#006A67] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006A67] focus-visible:ring-offset-2"
          >
            Contact
          </a>

          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded border border-[#C4C6CE] bg-white text-[#142B45] hover:bg-[#E9EDF0] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#142B45]"
          >
            {mobileOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile Navigation"
          className="lg:hidden border-t border-[#C4C6CE] bg-white px-6 py-4"
        >
          <div className="grid grid-cols-2 gap-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`py-2.5 px-3 rounded text-sm font-semibold transition-colors ${
                  activeSection === link.id
                    ? 'bg-[#E0F4F3] text-[#00201F]'
                    : 'text-[#43474D] hover:bg-[#E9EDF0]'
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="py-2.5 px-3 rounded text-sm font-semibold text-[#006A67] bg-[#E0F4F3]/60 hover:bg-[#E0F4F3]"
            >
              Contact
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
