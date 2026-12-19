import React from 'react';

/** Petit cadran vivant : minuterie, trotteuse à l'heure réelle du visiteur. */
export function LiveDial({ className = '' }: { className?: string }) {
  const [now, setNow] = React.useState(() => new Date());
  React.useEffect(() => {
    const t = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(t);
  }, []);
  const s = now.getSeconds();
  const m = now.getMinutes();
  const h = now.getHours();
  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <div className={`aspect-square ${className || "relative"}`} role="img" aria-label={`Heure locale ${pad(h)} h ${pad(m)}`}>
      <div className="minute-track absolute inset-0 rounded-full text-porcelaine/50" />
      <div className="absolute inset-[14%] rounded-full border border-porcelaine/15" />
      {/* aiguilles */}
      <div className="absolute inset-0" style={{ transform: `rotate(${(h % 12) * 30 + m * 0.5}deg)` }}>
        <span className="absolute left-1/2 top-[30%] h-[20%] w-[2px] -translate-x-1/2 bg-porcelaine/80" />
      </div>
      <div className="absolute inset-0" style={{ transform: `rotate(${m * 6}deg)` }}>
        <span className="absolute left-1/2 top-[20%] h-[30%] w-px -translate-x-1/2 bg-porcelaine/80" />
      </div>
      <div className="absolute inset-0 transition-transform duration-300 ease-out" style={{ transform: `rotate(${(Math.floor(now.getTime() / 1000) % 86400) * 6}deg)` }}>
        <span className="absolute left-1/2 top-[16%] h-[42%] w-px -translate-x-1/2 bg-laiton" />
      </div>
      <span className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-laiton" />
      <span className="absolute inset-x-0 bottom-[24%] text-center text-[10px] tracking-[0.2em] text-porcelaine/70 tabular-nums">
        {pad(h)}:{pad(m)}:{pad(s)}
      </span>
    </div>
  );
}
