import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { ActiveRoute } from '../types';

interface TopBarProps {
  activeRoute: ActiveRoute;
  onNavigate: (route: ActiveRoute) => void;
  primaryActionLabel: string;
  onPrimaryAction: () => void;
}

const NAV_ITEMS: { id: ActiveRoute; label: string }[] = [
  { id: 'library', label: 'Library' },
  { id: 'practice', label: 'Practice' },
  { id: 'review', label: 'Review' },
  { id: 'classroom', label: 'Classroom' },
  { id: 'progress', label: 'Progress' },
];

export function TopBar({
  activeRoute,
  onNavigate,
  primaryActionLabel,
  onPrimaryAction,
}: TopBarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (route: ActiveRoute) => {
    onNavigate(route);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-30 border-b border-[#E0E5DD] bg-[#F8F9F6]/95 backdrop-blur-sm dark:border-[#23302B] dark:bg-[#0E1512]/95">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6">
        {/* Zone 1: Single-element brand wordmark */}
        <button
          type="button"
          onClick={() => handleNav('library')}
          className="font-display shrink-0 cursor-pointer text-xl font-semibold tracking-tight whitespace-nowrap text-[#18221D] transition-opacity hover:opacity-80 dark:text-[#EDF2EE]"
        >
          Al-Mutun
        </button>

        {/* Zone 2: Clean single-line text nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeRoute === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`shrink-0 cursor-pointer border-b-2 py-1 text-sm font-medium whitespace-nowrap transition-colors duration-150 ${
                  isActive
                    ? 'border-[#14533C] text-[#18221D] dark:border-[#4EA882] dark:text-[#EDF2EE]'
                    : 'border-transparent text-[#526058] hover:text-[#18221D] dark:text-[#98A8A0] dark:hover:text-[#EDF2EE]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={onPrimaryAction}
            className="hidden shrink-0 cursor-pointer rounded-md bg-[#14533C] px-4 py-2 text-sm font-medium whitespace-nowrap text-white transition-colors duration-150 hover:bg-[#0F402E] md:inline-flex dark:bg-[#2B7A5B] dark:hover:bg-[#348E6A]"
          >
            {primaryActionLabel}
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-md text-[#18221D] transition-colors hover:bg-[#E8ECE6] md:hidden dark:text-[#EDF2EE] dark:hover:bg-[#1B2722]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="border-t border-[#E0E5DD] bg-[#F8F9F6] px-6 py-4 md:hidden dark:border-[#23302B] dark:bg-[#0E1512]">
          <div className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive = activeRoute === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`flex min-h-[44px] w-full cursor-pointer items-center rounded-md px-3 text-left text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#14533C]/10 text-[#14533C] dark:bg-[#4EA882]/15 dark:text-[#7CD0AB]'
                      : 'text-[#526058] hover:bg-[#E8ECE6] dark:text-[#98A8A0] dark:hover:bg-[#1B2722]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onPrimaryAction();
              }}
              className="mt-2 flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-md bg-[#14533C] px-4 text-sm font-medium text-white transition-colors hover:bg-[#0F402E] dark:bg-[#2B7A5B]"
            >
              {primaryActionLabel}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
