export default function WindowFrame({
  title,
  accent = 'teal',
  rightSlot = null,
  showControls = true,
  className = '',
  bodyClassName = 'p-5',
  children,
}) {
  const accentClass = {
    teal: 'retro-titlebar-teal',
    orange: 'retro-titlebar-orange',
    mustard: 'retro-titlebar-mustard',
    blue: 'retro-titlebar-blue',
    sage: 'retro-titlebar-sage',
    espresso: 'retro-titlebar-espresso',
  }[accent] || 'retro-titlebar-teal';

  return (
    <section className={`retro-window overflow-hidden ${className}`}>
      <div className={`retro-titlebar ${accentClass}`}>
        <span className="truncate font-mono">{title}</span>
        <div className="flex items-center gap-3 shrink-0 ml-2">
          {rightSlot}
          {showControls && (
            <span className="retro-win-controls" aria-hidden="true">
              <span className="retro-win-btn">_</span>
              <span className="retro-win-btn">□</span>
              <span className="retro-win-btn">×</span>
            </span>
          )}
        </div>
      </div>
      <div className={bodyClassName}>{children}</div>
    </section>
  );
}
