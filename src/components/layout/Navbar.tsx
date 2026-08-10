import { NavLink } from 'react-router-dom';
import { Radio } from 'lucide-react';
import { SPORTS, SPORT_ORDER, accentText } from '../../utils/sportMeta';
import { useTheme } from '../../context/ThemeContext';
import ThemeToggle from './ThemeToggle';

export default function Navbar() {
  const { theme } = useTheme();

  return (
    <header className="sticky top-0 z-40 bg-base/90 backdrop-blur border-b border-base-hairline">
      <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between gap-4">
        <NavLink to="/" className="flex items-center gap-2 shrink-0" aria-label="Trackline home">
          <svg width="22" height="22" viewBox="0 0 32 32" fill="none" aria-hidden="true">
            <path d="M4 22 L11 10 L16 18 L21 8 L28 22" stroke="#FF4B3E" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="font-display text-2xl tracking-wide text-ink leading-none">TRACKLINE</span>
        </NavLink>

        <nav aria-label="Sports" className="flex items-center gap-1 overflow-x-auto">
          {SPORT_ORDER.map((key) => {
            const meta = SPORTS[key];
            const color = accentText(meta, theme);
            return (
              <NavLink
                key={key}
                to={meta.path}
                className={({ isActive }) =>
                  `relative font-mono text-xs uppercase tracking-widest2 px-3 py-2 rounded transition-colors whitespace-nowrap ${
                    isActive ? 'text-ink' : 'text-ink-dim hover:text-ink'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {meta.shortLabel}
                    {isActive && <span className="absolute left-3 right-3 -bottom-[1px] h-[2px]" style={{ backgroundColor: color }} />}
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href="https://www.fmhy.net"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest2 px-3 py-2 rounded-md border border-base-hairline text-ink-dim hover:text-ink hover:border-ink-faint transition-colors"
            aria-label="Stream games on fmhy.net (opens in a new tab)"
          >
            <Radio size={14} aria-hidden="true" />
            Stream
          </a>
          <a
            href="https://www.espn.com"
            target="_blank"
            rel="noopener noreferrer"
            className="sm:hidden inline-flex items-center justify-center h-9 w-9 rounded-md border border-base-hairline text-ink-dim hover:text-ink hover:border-ink-faint transition-colors"
            aria-label="Stream games on fmhy.net (opens in a new tab)"
            title="Stream on fmhy.net"
          >
            <Radio size={16} aria-hidden="true" />
          </a>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
