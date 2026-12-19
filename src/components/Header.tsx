import React from 'react';
import { collections, collectionViews } from '../data/catalog';
import { nav } from '../data/site';
import { useCart } from '../lib/cart';
import type { Route } from '../lib/router';

export function Wordmark({ light = false }: { light?: boolean }) {
  return (
    <a href="#accueil" className="group flex flex-col items-start leading-none" aria-label="Rayane Watches, accueil">
      <span className={`display text-[22px] md:text-[26px] tracking-[0.18em] ${light ? 'text-porcelaine' : ''}`}>RAYANE</span>
      <span className="mt-1 flex w-full items-center gap-2 text-[9px] font-medium tracking-[0.5em] text-laiton">
        <span className="h-px flex-1 bg-laiton/50" />
        WATCHES
        <span className="h-px flex-1 bg-laiton/50" />
      </span>
    </a>
  );
}

function isActive(href: string, route: Route) {
  const h = href.slice(1);
  if (h === 'accueil') return route.name === 'home';
  if (h === 'collections') return route.name === 'collections' || route.name === 'collection';
  if (h === 'hommes' || h === 'femmes') return route.name === 'gender' && route.gender === h;
  return route.name === h;
}

const groups = (['boite-simple', 'packaging'] as const).map((c) => ({
  collection: collections[c],
  views: collectionViews.filter((v) => v.collection === c),
}));

function CartButton() {
  const { count, setOpen } = useCart();
  return (
    <button
      onClick={() => setOpen(true)}
      className="relative flex h-11 items-center gap-2 pl-3 text-[12px] font-medium uppercase tracking-[0.2em]"
      aria-label={`Panier de démonstration, ${count} article${count > 1 ? 's' : ''}`}
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
        <path d="M5 8h14l-1.2 12H6.2L5 8Z" />
        <path d="M9 8V6a3 3 0 0 1 6 0v2" />
      </svg>
      <span className="hidden sm:inline">Panier</span>
      <span className="grid h-5 min-w-5 place-items-center rounded-full bg-encre px-1 text-[10px] tracking-normal text-porcelaine tabular-nums">
        {count}
      </span>
    </button>
  );
}

export function Header({ route }: { route: Route }) {
  const [menu, setMenu] = React.useState(false);
  React.useEffect(() => setMenu(false), [route]);
  React.useEffect(() => {
    document.body.style.overflow = menu ? 'hidden' : '';
  }, [menu]);

  return (
    <>
      <div className="bg-encre text-porcelaine/80">
        <p className="wrap py-2 text-center text-[11px] tracking-[0.14em]">
          <span className="text-laiton">Aperçu prototype</span> · panier de démonstration, paiement en ligne non activé
        </p>
      </div>
      <header
        className="sticky z-50 border-b border-encre/10 bg-porcelaine/90 backdrop-blur-md"
        style={{ top: 'env(safe-area-inset-top, 0px)' }}
      >
        <div className="wrap flex h-[72px] items-center justify-between gap-6">
          <Wordmark />

          <nav aria-label="Navigation principale" className="hidden lg:block">
            <ul className="flex items-center gap-9 text-[12px] font-medium uppercase tracking-[0.2em]">
              {nav.map((n) =>
                n.href === '#collections' ? (
                  <li key={n.href} className="group relative">
                    <a href={n.href} className="link-u py-1" aria-current={isActive(n.href, route) ? 'page' : undefined} aria-haspopup="true">
                      {n.label}
                    </a>
                    <div className="invisible absolute left-1/2 top-full z-50 w-[520px] -translate-x-1/2 pt-6 opacity-0 transition-all duration-300 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                      <div className="grid grid-cols-2 gap-px border border-encre/10 bg-encre/10 shadow-[0_30px_60px_-30px_rgba(0,0,0,.35)]">
                        {groups.map((g) => (
                          <div key={g.collection.id} className={`p-7 ${g.collection.id === 'packaging' ? 'bg-encre text-porcelaine' : 'bg-porcelaine'}`}>
                            <p className="eyebrow text-laiton">{g.collection.label}</p>
                            <p className="display mt-2 text-2xl normal-case tracking-normal">{g.collection.name}</p>
                            <ul className="mt-5 space-y-3">
                              {g.views.map((v) => (
                                <li key={v.slug}>
                                  <a href={`#${v.slug}`} className="link-u">
                                    {v.gender === 'hommes' ? 'Hommes' : 'Femmes'}
                                  </a>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>
                  </li>
                ) : (
                  <li key={n.href}>
                    <a href={n.href} className="link-u py-1" aria-current={isActive(n.href, route) ? 'page' : undefined}>
                      {n.label}
                    </a>
                  </li>
                ),
              )}
            </ul>
          </nav>

          <div className="flex items-center gap-1">
            <CartButton />
            <button
              className="grid h-11 w-11 place-items-center lg:hidden"
              aria-label={menu ? 'Fermer le menu' : 'Ouvrir le menu'}
              aria-expanded={menu}
              aria-controls="menu-mobile"
              onClick={() => setMenu((m) => !m)}
            >
              <span className="relative block h-3 w-6">
                <span className={`absolute left-0 h-px w-6 bg-encre transition-all duration-300 ${menu ? 'top-1.5 rotate-45' : 'top-0'}`} />
                <span className={`absolute left-0 h-px w-6 bg-encre transition-all duration-300 ${menu ? 'top-1.5 -rotate-45' : 'top-3'}`} />
              </span>
            </button>
          </div>
        </div>
      </header>

      {menu && (
        <div
          id="menu-mobile"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-0 z-[70] overflow-y-auto bg-porcelaine anim-fade lg:hidden"
          style={{ paddingTop: 'env(safe-area-inset-top, 0px)', paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
        >
          <div className="wrap flex h-[72px] items-center justify-between border-b border-encre/10">
            <Wordmark />
            <button className="grid h-11 w-11 place-items-center" aria-label="Fermer le menu" onClick={() => setMenu(false)}>
              <span className="relative block h-3 w-6">
                <span className="absolute left-0 top-1.5 h-px w-6 rotate-45 bg-encre" />
                <span className="absolute left-0 top-1.5 h-px w-6 -rotate-45 bg-encre" />
              </span>
            </button>
          </div>
          <nav
            aria-label="Menu mobile"
            className="wrap py-8"
            onClick={(e) => (e.target as HTMLElement).closest('a') && setMenu(false)}
          >
            <ul className="divide-y divide-encre/10 border-y border-encre/10">
              {nav.map((n, i) => (
                <li key={n.href} className={`anim-rise`} style={{ animationDelay: `${i * 50}ms` }}>
                  <a href={n.href} className="flex items-baseline justify-between py-5">
                    <span className="display text-[34px]">{n.label}</span>
                    <span className="text-laiton" aria-hidden="true">→</span>
                  </a>
                  {n.href === '#collections' && (
                    <div className="grid grid-cols-2 gap-3 pb-5">
                      {groups.map((g) => (
                        <div key={g.collection.id} className={`p-4 ${g.collection.id === 'packaging' ? 'bg-encre text-porcelaine' : 'bg-lin'}`}>
                          <p className="eyebrow text-[10px] text-laiton">{g.collection.label}</p>
                          <ul className="mt-3 space-y-2 text-[15px]">
                            {g.views.map((v) => (
                              <li key={v.slug}>
                                <a href={`#${v.slug}`} className="block py-1">
                                  {v.gender === 'hommes' ? 'Hommes' : 'Femmes'}
                                </a>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        </div>
      )}
    </>
  );
}
