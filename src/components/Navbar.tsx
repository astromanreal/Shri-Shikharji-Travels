import React, { useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { BUSINESS, PageId } from '../data/business';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'fleet', label: 'Our Fleet' },
  { id: 'services', label: 'Services' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activePage,
  onNavigate,
  isDark,
  onToggleTheme,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (page: PageId) => {
    onNavigate(page);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#e5e2dc] bg-[#faf9f7]/95 backdrop-blur-md transition-colors duration-200 dark:border-[#1f2e47] dark:bg-[#0b1220]/95">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-element brand wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="font-display cursor-pointer whitespace-nowrap shrink-0 text-lg font-semibold tracking-tight text-[#0f1e33] transition-colors hover:text-[#d96b16] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d96b16] dark:text-[#f3f5f8] dark:hover:text-[#f08a30] sm:text-xl"
        >
          {BUSINESS.name}
        </button>

        {/* Zone 2: Clean single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`relative cursor-pointer whitespace-nowrap shrink-0 py-1 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d96b16] ${
                  isActive
                    ? 'text-[#0f1e33] dark:text-white'
                    : 'text-[#4e5b6d] hover:text-[#0f1e33] dark:text-[#a4b0c2] dark:hover:text-white'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-[#d96b16] transition-transform duration-200 dark:bg-[#f08a30] ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Theme toggle & primary booking action */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[#e5e2dc] bg-white text-[#0f1e33] transition-colors duration-150 hover:border-[#d96b16] hover:text-[#d96b16] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d96b16] dark:border-[#1f2e47] dark:bg-[#121c2e] dark:text-[#f3f5f8] dark:hover:border-[#f08a30] dark:hover:text-[#f08a30] sm:w-auto sm:gap-2 sm:px-3"
          >
            {isDark ? <Sun className="h-4 w-4 shrink-0" /> : <Moon className="h-4 w-4 shrink-0" />}
            <span className="hidden whitespace-nowrap text-xs font-medium lg:inline">
              {isDark ? 'Light' : 'Dark'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleNavClick('contact')}
            className="hidden h-10 cursor-pointer items-center justify-center whitespace-nowrap shrink-0 rounded-lg bg-[#d96b16] px-4 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#bf590b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d96b16] dark:bg-[#f08a30] dark:text-[#0b1220] dark:hover:bg-[#ff9c45] sm:inline-flex"
          >
            Book a Ride
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[#e5e2dc] bg-white text-[#0f1e33] transition-colors hover:border-[#d96b16] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d96b16] dark:border-[#1f2e47] dark:bg-[#121c2e] dark:text-[#f3f5f8] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="border-t border-[#e5e2dc] bg-[#faf9f7] px-4 pb-5 pt-3 dark:border-[#1f2e47] dark:bg-[#0b1220] md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`flex min-h-[44px] cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#fef3e8] text-[#b45309] dark:bg-[#1a263b] dark:text-[#f08a30]'
                      : 'text-[#0f1e33] hover:bg-[#f0ede8] dark:text-[#e2e8f0] dark:hover:bg-[#121c2e]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="text-xs font-medium text-[#d96b16] dark:text-[#f08a30]">
                      Current
                    </span>
                  )}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleNavClick('contact')}
              className="mt-2 inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-lg bg-[#d96b16] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#bf590b] dark:bg-[#f08a30] dark:text-[#0b1220]"
            >
              Book a Ride
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};
