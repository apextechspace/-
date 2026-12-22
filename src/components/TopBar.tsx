import { ArrowUpRight, BookOpen, ChartNoAxesColumnIncreasing, GraduationCap, Moon, RotateCcw, Sun, Users, UserRound } from 'lucide-react';
import { ActiveRoute } from '../types';
import { BRAND } from '../brand';

interface TopBarProps {
  activeRoute: ActiveRoute;
  onNavigate: (route: ActiveRoute) => void;
  primaryActionLabel: string;
  onPrimaryAction: () => void;
  darkMode: boolean;
  onToggleTheme: () => void;
  signedIn: boolean;
}

const NAV_ITEMS = [
  { id: 'library', label: 'Library', icon: BookOpen },
  { id: 'practice', label: 'Practice', icon: GraduationCap },
  { id: 'review', label: 'Review', icon: RotateCcw },
  { id: 'classroom', label: 'Halaqat', icon: Users },
  { id: 'progress', label: 'Progress', icon: ChartNoAxesColumnIncreasing },
] as const;

export function TopBar({ activeRoute, onNavigate, primaryActionLabel, onPrimaryAction, darkMode, onToggleTheme, signedIn }: TopBarProps) {
  return (
    <>
      <header className="sanctuary-header">
        <div className="sanctuary-nav">
          <button type="button" className="brand-lockup" onClick={() => onNavigate('library')} aria-label={BRAND.name + ' home'}>
            <span className="brand-calligraphy" aria-hidden="true" lang="ar" dir="rtl">{BRAND.arabic}</span><span className="brand-wordmark"><span>{BRAND.name}</span><span className="brand-subtitle">MEMORIZE · REVISIT</span></span>
          </button>
          <nav className="desktop-nav" aria-label="Primary navigation">
            {NAV_ITEMS.map(({id, label, icon: Icon}) => (
              <button key={id} type="button" onClick={() => onNavigate(id)} aria-current={activeRoute === id ? 'page' : undefined} className={'nav-link' + (activeRoute === id ? ' nav-active' : '')}>
                <Icon size={17} strokeWidth={1.7} aria-hidden="true" /><span>{label}</span>
              </button>
            ))}
          </nav>
          <div className="nav-actions">
            <button type="button" className="nav-account" onClick={()=>onNavigate('classroom')} aria-label={signedIn?'My account':'Create an account or sign in'}><UserRound size={19}/><span>{signedIn?'Account':'Sign in'}</span></button>
            <button className="theme-control" type="button" onClick={onToggleTheme} aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'} title={darkMode ? 'Light mode' : 'Dark mode'}>
              {darkMode ? <Sun size={19} strokeWidth={1.7}/> : <Moon size={19} strokeWidth={1.7}/>}
            </button>
            <button type="button" className="nav-continue" onClick={onPrimaryAction}>
              <span>{primaryActionLabel}</span><ArrowUpRight size={16} aria-hidden="true"/>
            </button>
          </div>
        </div>
      </header>
      <nav className="mobile-dock" aria-label="Mobile navigation">
        {NAV_ITEMS.map(({id, label, icon: Icon}) => (
          <button key={id} type="button" onClick={() => onNavigate(id)} aria-current={activeRoute === id ? 'page' : undefined} className={'dock-link' + (activeRoute === id ? ' dock-active' : '')}>
            <span className="dock-icon"><Icon size={21} strokeWidth={1.8} aria-hidden="true" /></span><span>{label}</span>
          </button>
        ))}
      </nav>
    </>
  );
}
