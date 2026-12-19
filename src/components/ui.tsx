import React from 'react';
import { formatPrice, imgSrc, type Variant } from '../data/catalog';

/* ---------- Prix ---------- */
export function Price({ price, className = '' }: { price: number | null; className?: string }) {
  const f = formatPrice(price);
  if (f) return <span className={`tabular-nums ${className}`}>{f}</span>;
  return (
    <span className={`placeholder-tag ${className}`} title="Prix non fourni : à compléter dans src/data/catalog.ts">
      Prix à confirmer
    </span>
  );
}

/* ---------- Pastille couleur : anneau = finition, centre = cadran ---------- */
export function SwatchButton({
  variant,
  selected,
  onSelect,
  size = 'md',
}: {
  variant: Variant;
  selected: boolean;
  onSelect: () => void;
  size?: 'sm' | 'md';
}) {
  const d = size === 'sm' ? 22 : 34;
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      aria-label={variant.name}
      title={variant.name}
      className="relative grid place-items-center rounded-full transition-transform duration-300 hover:scale-110"
      style={{ width: d + 10, height: d + 10 }}
    >
      <span
        className="absolute inset-0 rounded-full border transition-colors duration-300"
        style={{ borderColor: selected ? 'rgb(var(--laiton))' : 'transparent' }}
      />
      <span
        className="block rounded-full"
        style={{
          width: d,
          height: d,
          background: variant.swatch.strap
            ? `radial-gradient(circle, ${variant.swatch.dial} 0 40%, ${variant.swatch.metal} 42% 56%, ${variant.swatch.strap} 58% 100%)`
            : `radial-gradient(circle, ${variant.swatch.dial} 0 52%, ${variant.swatch.metal} 54% 100%)`,
          boxShadow: 'inset 0 0 0 1px rgba(0,0,0,.12)',
        }}
      />
    </button>
  );
}

export function SwatchRow({
  variants,
  selectedId,
  onSelect,
  size,
  label,
}: {
  variants: Variant[];
  selectedId: string;
  onSelect: (id: string) => void;
  size?: 'sm' | 'md';
  label: string;
}) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap items-center gap-1">
      {variants.map((v) => (
        <SwatchButton key={v.id} variant={v} selected={v.id === selectedId} onSelect={() => onSelect(v.id)} size={size} />
      ))}
    </div>
  );
}

/* ---------- Image avec fondu lors du changement de couleur ---------- */
type FadeProps = { base: string; alt: string; size?: 'sm' | 'lg'; className?: string; eager?: boolean };
export function FadeImage(props: FadeProps) {
  return <FadeImageInner key={props.base} {...props} />;
}
function FadeImageInner({
  base,
  alt,
  size = 'lg',
  className = '',
  eager,
}: FadeProps) {
  const [loaded, setLoaded] = React.useState(false);
  return (
    <img
      src={imgSrc(base, size)}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onLoad={() => setLoaded(true)}
      className={`${className} transition-opacity duration-700 ${loaded ? 'opacity-100' : 'opacity-0'}`}
    />
  );
}

/* ---------- Illustration : boîte simple (dessin au trait) ---------- */
export function BoxIllustration({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 260" className={className} fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
      {/* couvercle ouvert */}
      <path d="M70 120 L70 40 L250 40 L250 120" />
      <path d="M78 116 L78 48 L242 48 L242 116" opacity=".45" />
      {/* base */}
      <path d="M40 130 L280 130 L280 230 L40 230 Z" />
      <path d="M40 130 L70 120 L250 120 L280 130" />
      <path d="M52 140 L268 140 L268 220 L52 220 Z" opacity=".45" />
      {/* coussin */}
      <path d="M100 196 C100 160 220 160 220 196 C220 210 100 210 100 196 Z" />
      {/* montre */}
      <circle cx="160" cy="170" r="26" />
      <circle cx="160" cy="170" r="21" opacity=".5" />
      <path d="M160 170 L160 154 M160 170 L171 176" />
      <path d="M148 146 L150 128 L170 128 L172 146 M148 194 L150 212 L170 212 L172 194" opacity=".7" />
    </svg>
  );
}

/* ---------- Fenêtre de démonstration ---------- */
export function Dialog({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}) {
  const ref = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => {
    if (!open) return;
    ref.current?.focus();
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[80] grid place-items-center p-5">
      <button aria-label="Fermer" className="absolute inset-0 bg-encre/60 anim-fade" onClick={onClose} />
      <div
        ref={ref}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="relative w-full max-w-md bg-porcelaine p-8 anim-rise outline-none"
      >
        <p className="eyebrow text-laiton">Aperçu prototype</p>
        <h2 className="display mt-3 text-3xl">{title}</h2>
        <div className="mt-4 text-[15px] text-encre/80">{children}</div>
        <button className="btn btn-ink mt-7 w-full" onClick={onClose}>
          Compris
        </button>
      </div>
    </div>
  );
}
