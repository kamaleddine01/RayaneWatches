import React from 'react';
import { collections, getProduct, imgSrc } from '../data/catalog';
import { useCart } from '../lib/cart';
import { productHref } from '../lib/router';
import { Dialog, Price } from './ui';
import { whatsappUrl } from '../data/site';

export function CartDrawer() {
  const { lines, open, setOpen, setQty, remove, total, count, demoOpen, setDemoOpen } = useCart();
  const panel = React.useRef<HTMLDivElement>(null);
  const waLink = whatsappUrl(
    'Bonjour Rayane Watches, je souhaite commander :\n' +
      lines
        .map((l) => {
          const p = getProduct(l.productId)!;
          const v = p.variants.find((x) => x.id === l.variantId)!;
          return `• ${l.qty} × ${p.name} (réf. ${p.reference}), ${v.name.toLowerCase()}, ${collections[p.collection].label}`;
        })
        .join('\n'),
  );

  React.useEffect(() => {
    if (!open) return;
    panel.current?.focus();
    const k = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [open, setOpen]);

  return (
    <>
      {open && (
        <div className="fixed inset-0 z-[75]">
          <button aria-label="Fermer le panier" className="absolute inset-0 bg-encre/50 anim-fade" onClick={() => setOpen(false)} />
          <div
            ref={panel}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-label="Panier de démonstration"
            className="slide-in absolute inset-y-0 right-0 flex w-full max-w-[440px] flex-col bg-porcelaine outline-none"
            style={{
              paddingTop: 'env(safe-area-inset-top, 0px)',
              paddingBottom: 'env(safe-area-inset-bottom, 0px)',
              paddingRight: 'env(safe-area-inset-right, 0px)',
            }}
          >
            <div className="flex items-center justify-between border-b border-encre/10 px-6 py-5">
              <div>
                <p className="display text-2xl">Votre panier</p>
                <p className="eyebrow mt-1 text-[10px] text-laiton">Démonstration</p>
              </div>
              <button className="h-11 px-2 text-[12px] font-medium uppercase tracking-[0.2em]" onClick={() => setOpen(false)}>
                Fermer
              </button>
            </div>

            {lines.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
                <p className="display text-3xl">Votre panier est vide</p>
                <p className="mt-3 max-w-xs text-[15px] text-fumee">Choisissez une montre et une couleur, puis ajoutez-la ici.</p>
                <a href="#collections" onClick={() => setOpen(false)} className="btn btn-ink mt-8">
                  Voir les collections
                </a>
              </div>
            ) : (
              <ul className="flex-1 divide-y divide-encre/10 overflow-y-auto px-6">
                {lines.map((l) => {
                  const p = getProduct(l.productId)!;
                  const v = p.variants.find((x) => x.id === l.variantId)!;
                  return (
                    <li key={l.productId + l.variantId} className="flex gap-4 py-5">
                      <a href={productHref(p.id)} onClick={() => setOpen(false)} className="block w-20 shrink-0 bg-lin">
                        <img src={imgSrc(v.images[0].src, 'sm')} alt={v.images[0].alt} className="aspect-[4/5] w-full object-cover" />
                      </a>
                      <div className="min-w-0 flex-1">
                        <p className="eyebrow text-[10px] text-laiton">{collections[p.collection].name}</p>
                        <p className="display mt-1 text-lg">{p.name}</p>
                        <p className="text-[13px] text-fumee">{v.name}</p>
                        <div className="mt-3 flex items-center justify-between gap-3">
                          <div className="flex items-center border border-encre/15">
                            <button className="h-9 w-9" aria-label="Retirer un exemplaire" onClick={() => setQty(l.productId, l.variantId, l.qty - 1)}>
                              −
                            </button>
                            <span className="w-7 text-center tabular-nums" aria-live="polite">
                              {l.qty}
                            </span>
                            <button className="h-9 w-9" aria-label="Ajouter un exemplaire" onClick={() => setQty(l.productId, l.variantId, l.qty + 1)}>
                              +
                            </button>
                          </div>
                          <button className="text-[12px] text-fumee underline underline-offset-4" onClick={() => remove(l.productId, l.variantId)}>
                            Retirer
                          </button>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}

            {lines.length > 0 && (
              <div className="border-t border-encre/10 px-6 py-6">
                <div className="flex items-center justify-between">
                  <span className="eyebrow text-fumee">
                    Sous-total · {count} article{count > 1 ? 's' : ''}
                  </span>
                  <Price price={total} />
                </div>
                <button className="btn btn-ink mt-5 w-full" onClick={() => setDemoOpen(true)}>
                  Commander
                </button>
                <p className="mt-3 text-center text-[12px] text-fumee">Démonstration : paiement en ligne non activé.</p>
              </div>
            )}
          </div>
        </div>
      )}

      <Dialog open={demoOpen} onClose={() => setDemoOpen(false)} title="Commande de démonstration">
        <p>Ce site est un aperçu : le paiement en ligne n’est pas activé et aucune commande n’est enregistrée ici.</p>
        {waLink && (
          <>
            <p className="mt-3">Vous pouvez envoyer le contenu de votre panier à la boutique sur WhatsApp.</p>
            <a href={waLink} target="_blank" rel="noopener noreferrer" className="btn btn-line mt-5 w-full">
              Envoyer sur WhatsApp
            </a>
          </>
        )}
      </Dialog>
    </>
  );
}
