import { Menu, X } from 'lucide-react';
import { useState } from 'react';

interface NavbarProps {
  brandName: string;
  ctaLabel: string;
}

const NAV_LINKS = [
  { href: '#about', label: '공간 철학' },
  { href: '#spaces', label: '공간 안내' },
  { href: '#stories', label: '파티 스토리' },
  { href: '#social-booking', label: '소셜·오시는 길' },
];

export function Navbar({ brandName, ctaLabel }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-30 border-b backdrop-blur-md transition-colors duration-200"
      style={{
        backgroundColor: 'color-mix(in srgb, var(--dg-bg) 92%, transparent)',
        borderColor: 'var(--dg-border)',
      }}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="font-display text-lg sm:text-xl font-semibold tracking-tight whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4"
          style={{ color: 'var(--dg-text)', outlineColor: 'var(--dg-accent)', fontFamily: "'Courier New'" }}
        >
          {brandName}
        </a>

        {/* Zone 2: 4 single-line text navigation links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium" aria-label="주 메뉴">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-current transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4"
              style={{ color: 'var(--dg-muted)', outlineColor: 'var(--dg-accent)' }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#booking"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{
              backgroundColor: 'var(--dg-accent)',
              borderRadius: 'var(--dg-radius)',
              outlineColor: 'var(--dg-accent)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'var(--dg-accent-hover)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'var(--dg-accent)';
            }}
          >
            {ctaLabel}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 transition-colors"
            style={{ color: 'var(--dg-text)', borderRadius: 'var(--dg-radius)' }}
            aria-label={mobileOpen ? '메뉴 닫기' : '메뉴 열기'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          className="md:hidden border-t px-5 py-4 space-y-2"
          style={{
            backgroundColor: 'var(--dg-bg)',
            borderColor: 'var(--dg-border)',
          }}
        >
          <nav className="flex flex-col space-y-1" aria-label="모바일 메뉴">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-3 px-2 text-base font-medium border-b last:border-b-0"
                style={{ color: 'var(--dg-text)', borderColor: 'var(--dg-border)' }}
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a
            href="#booking"
            onClick={() => setMobileOpen(false)}
            className="mt-3 w-full inline-flex items-center justify-center px-5 py-3 text-sm font-medium text-white"
            style={{
              backgroundColor: 'var(--dg-accent)',
              borderRadius: 'var(--dg-radius)',
            }}
          >
            {ctaLabel}
          </a>
        </div>
      )}
    </header>
  );
}
