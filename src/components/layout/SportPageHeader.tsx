import type { SportMeta } from '../../types/common';
import { accentText } from '../../utils/sportMeta';
import { useTheme } from '../../context/ThemeContext';

export default function SportPageHeader({ meta }: { meta: SportMeta }) {
  const { theme } = useTheme();
  const color = accentText(meta, theme);
  return (
    <div className="mb-10 pb-8 border-b border-base-hairline">
      <p className="font-mono text-xs uppercase tracking-widest2 mb-2" style={{ color }}>
        {meta.tagline}
      </p>
      <h1 className="font-display text-6xl sm:text-7xl leading-none tracking-wide text-ink">{meta.label}</h1>
    </div>
  );
}
