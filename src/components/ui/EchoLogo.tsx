import { Link } from 'react-router-dom';

export function EchoLogo({
  to = '/',
  size = 'md',
  subtitle,
}: {
  to?: string;
  size?: 'sm' | 'md' | 'lg';
  subtitle?: string;
}) {
  const iconSize = size === 'sm' ? 'h-8 w-8' : size === 'lg' ? 'h-11 w-11' : 'h-9 w-9';
  const textSize = size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-2xl' : 'text-xl';

  return (
    <Link to={to} className="inline-flex items-center gap-3 group focus-visible:rounded-xl">
      <span
        className={`${iconSize} relative inline-flex items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-105`}
        style={{
          backgroundColor: 'var(--echo-pill-bg)',
          border: '1px solid var(--echo-border-strong)',
        }}
        aria-hidden="true"
      >
        <svg viewBox="0 0 36 36" className="w-6 h-6" fill="none">
          <circle
            cx="18"
            cy="18"
            r="13"
            stroke="currentColor"
            strokeOpacity="0.28"
            strokeWidth="1.5"
          />
          <circle
            cx="18"
            cy="18"
            r="8.5"
            stroke="currentColor"
            strokeOpacity="0.58"
            strokeWidth="1.5"
          />
          <circle cx="18" cy="18" r="3.5" fill="currentColor" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className={`${textSize} font-serif-display tracking-wide font-normal`}>ECHO</span>
        {subtitle && (
          <span className="text-[11px] tracking-wide mt-0.5" style={{ color: 'var(--echo-text-muted)' }}>
            {subtitle}
          </span>
        )}
      </span>
    </Link>
  );
}
