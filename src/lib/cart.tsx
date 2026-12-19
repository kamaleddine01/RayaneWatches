import React from 'react';
import { getProduct } from '../data/catalog';

/**
 * Panier de DÉMONSTRATION — en mémoire uniquement, aucune commande n'est transmise.
 * Point d'extension : remplacer `checkout` par l'appel au fournisseur de paiement choisi.
 */
export interface CartLine {
  productId: string;
  variantId: string;
  qty: number;
}

interface CartCtx {
  lines: CartLine[];
  count: number;
  open: boolean;
  setOpen: (v: boolean) => void;
  add: (productId: string, variantId: string) => void;
  setQty: (productId: string, variantId: string, qty: number) => void;
  remove: (productId: string, variantId: string) => void;
  /** total connu (null si au moins un prix manque) */
  total: number | null;
  demoOpen: boolean;
  setDemoOpen: (v: boolean) => void;
}

const Ctx = React.createContext<CartCtx | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = React.useState<CartLine[]>([]);
  const [open, setOpen] = React.useState(false);
  const [demoOpen, setDemoOpen] = React.useState(false);

  const same = (l: CartLine, p: string, v: string) => l.productId === p && l.variantId === v;

  const add = (productId: string, variantId: string) => {
    setLines((ls) =>
      ls.some((l) => same(l, productId, variantId))
        ? ls.map((l) => (same(l, productId, variantId) ? { ...l, qty: l.qty + 1 } : l))
        : [...ls, { productId, variantId, qty: 1 }],
    );
    setOpen(true);
  };
  const setQty = (p: string, v: string, qty: number) =>
    setLines((ls) => (qty <= 0 ? ls.filter((l) => !same(l, p, v)) : ls.map((l) => (same(l, p, v) ? { ...l, qty } : l))));
  const remove = (p: string, v: string) => setLines((ls) => ls.filter((l) => !same(l, p, v)));

  const count = lines.reduce((n, l) => n + l.qty, 0);
  const prices = lines.map((l) => getProduct(l.productId)?.price ?? null);
  const total = prices.some((p) => p == null) ? null : lines.reduce((s, l, i) => s + (prices[i] as number) * l.qty, 0);

  return (
    <Ctx.Provider value={{ lines, count, open, setOpen, add, setQty, remove, total, demoOpen, setDemoOpen }}>
      {children}
    </Ctx.Provider>
  );
}

export function useCart() {
  const c = React.useContext(Ctx);
  if (!c) throw new Error('useCart hors CartProvider');
  return c;
}
