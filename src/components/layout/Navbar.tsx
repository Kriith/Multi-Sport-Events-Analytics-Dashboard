import { NavLink } from 'react-router-dom';
import { SPORTS, SPORT_ORDER } from '../../utils/sportMeta';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 bg-base/90 backdrop-blur border-b border-base-hairline">
      <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between gap-6">
        <NavLink to="/" className="flex items-center gap-2 shrink-0">
          <svg width="22" height="22" viewBox="0 0 32 32" fill="none">
            <path d="M4 22 L11 10 L16 18 L21 8 L28 22" stroke="#FF4B3E" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="font-display text-2xl tracking-wide text-ink leading-none">TRACKLINE</span>
        </NavLink>

        <nav className="flex items-center gap-1 overflow-x-auto">
          {SPORT_ORDER.map((key) => {
            const meta = SPORTS[key];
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
                    {isActive && (
                      <span className="absolute left-3 right-3 -bottom-[1px] h-[2px]" style={{ backgroundColor: meta.hex }} />
                    )}
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
