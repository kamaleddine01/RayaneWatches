import React from 'react';
import { collections, collectionViews, getView, imgSrc, productsFor, viewFor, type CollectionView, type Gender } from '../data/catalog';
import { ProductCard } from '../components/ProductCard';
import { BoxIllustration } from '../components/ui';
import { NotFound } from './Misc';

const genderLabel = (g: Gender) => (g === 'hommes' ? 'Hommes' : 'Femmes');

/** Bandeau de collection : vignette fournie, ou illustration si aucune n'est utilisable */
function Banner({ view, dark }: { view: CollectionView; dark: boolean }) {
  if (view.banner)
    return (
      <div className={`aspect-[4/5] overflow-hidden ${dark ? 'bg-charbon' : 'bg-lin'}`}>
        <img src={imgSrc(view.banner)} alt={view.bannerAlt} className="anim-fade h-full w-full object-cover" />
      </div>
    );
  return (
    <div className="grid aspect-[4/5] place-items-center bg-lin p-10 text-encre/70">
      <BoxIllustration className="anim-fade w-full max-w-[320px]" />
    </div>
  );
}

/** Bascule entre les 4 vues : présentation × genre */
function Switcher({ view, dark }: { view: CollectionView; dark: boolean }) {
  const base = dark ? 'border-porcelaine/20' : 'border-encre/15';
  const on = dark ? 'bg-porcelaine text-encre' : 'bg-encre text-porcelaine';
  const Item = ({ href, active, children }: { href: string; active: boolean; children: React.ReactNode }) => (
    <a
      href={href}
      aria-current={active ? 'page' : undefined}
      className={`flex min-h-[44px] items-center px-4 text-[11px] font-medium uppercase tracking-[0.18em] transition-colors ${active ? on : 'hover:text-laiton'}`}
    >
      {children}
    </a>
  );
  return (
    <div className="flex flex-wrap gap-3">
      <div className={`flex border ${base}`} role="group" aria-label="Présentation">
        {(['boite-simple', 'packaging'] as const).map((c) => (
          <Item key={c} href={`#${viewFor(c, view.gender).slug}`} active={view.collection === c}>
            {collections[c].label}
          </Item>
        ))}
      </div>
      <div className={`flex border ${base}`} role="group" aria-label="Genre">
        {(['hommes', 'femmes'] as const).map((g) => (
          <Item key={g} href={`#${viewFor(view.collection, g).slug}`} active={view.gender === g}>
            {genderLabel(g)}
          </Item>
        ))}
      </div>
    </div>
  );
}

export function EmptySelection({ view }: { view: CollectionView }) {
  const other = viewFor('packaging', view.gender);
  return (
    <div className="grid gap-10 border border-dashed border-encre/20 p-8 md:grid-cols-12 md:p-14">
      <div className="text-encre/60 md:col-span-4">
        <BoxIllustration className="w-full max-w-[240px]" />
      </div>
      <div className="md:col-span-8">
        <p className="eyebrow text-laiton">Sélection en préparation</p>
        <h3 className="display mt-4 text-[clamp(2rem,4vw,3rem)]">Les premières pièces arrivent bientôt.</h3>
        <p className="mt-4 max-w-lg text-[16px] text-fumee">
          Cette sélection en boîte simple est en cours de constitution. En attendant, découvrez les modèles déjà présentés dans leur
          coffret.
        </p>
        <a href={`#${other.slug}`} className="btn btn-ink mt-8">
          Voir l’Écrin · {genderLabel(view.gender)}
        </a>
      </div>
    </div>
  );
}

export function CollectionPage({ slug }: { slug: string }) {
  const view = getView(slug);
  if (!view) return <NotFound />;
  const col = collections[view.collection];
  const items = productsFor(view.collection, view.gender);
  const dark = view.collection === 'packaging';
  const others = collectionViews.filter((v) => v.slug !== view.slug);

  return (
    <>
      <section className={dark ? 'bg-encre text-porcelaine' : 'bg-porcelaine'}>
        <div className="wrap grid items-end gap-10 pb-14 pt-10 md:grid-cols-12 md:pb-20 md:pt-14">
          <div className="md:col-span-7">
            <nav aria-label="Fil d’Ariane" className={`text-[12px] ${dark ? 'text-porcelaine/50' : 'text-fumee'}`}>
              <a href="#accueil" className="link-u">Accueil</a> <span aria-hidden="true">/</span>{' '}
              <a href="#collections" className="link-u">Collections</a> <span aria-hidden="true">/</span> {col.name}
            </nav>
            <p className="eyebrow anim-rise mt-10 text-laiton">
              {col.name} · {col.label}
            </p>
            <h1 className="display anim-rise d1 mt-5 text-[clamp(3rem,7vw,6rem)]">{view.title}</h1>
            <p className={`anim-rise d2 mt-6 max-w-lg text-[17px] ${dark ? 'text-porcelaine/70' : 'text-encre/75'}`}>{view.intro}</p>
            <p className={`anim-rise d2 mt-3 max-w-lg text-[15px] ${dark ? 'text-porcelaine/50' : 'text-fumee'}`}>{col.intro}</p>
            <div className="anim-rise d3 mt-10">
              <Switcher view={view} dark={dark} />
            </div>
          </div>
          <div className="md:col-span-4 md:col-start-9">
            <Banner view={view} dark={dark} />
          </div>
        </div>
      </section>

      <section className="wrap py-16 md:py-24">
        <div className="mb-10 flex items-baseline justify-between gap-6 border-b border-encre/10 pb-5">
          <p className="eyebrow">
            {items.length} modèle{items.length > 1 ? 's' : ''}
          </p>
          <p className="text-[13px] text-fumee">{col.packagingDetails.join(' · ')}</p>
        </div>
        {items.length === 0 ? (
          <EmptySelection view={view} />
        ) : (
          <div className="grid gap-x-6 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
            {/* Avec peu de modèles, un encart éditorial complète la ligne sans inventer de produit */}
            {items.length % 3 !== 0 && (
              <aside className={`hidden flex-col justify-between p-8 lg:flex ${items.length % 3 === 1 ? 'lg:col-span-2' : ''} ${dark ? 'bg-encre text-porcelaine' : 'bg-lin'}`}>
                <div>
                  <p className="eyebrow text-laiton">{col.name}</p>
                  <p className="display mt-4 text-[clamp(1.8rem,2.6vw,2.6rem)] leading-[1.15]">{col.tagline}</p>
                </div>
                <ul className={`mt-10 space-y-2 text-[15px] ${dark ? 'text-porcelaine/70' : 'text-encre/70'}`}>
                  {col.packagingDetails.map((d) => (
                    <li key={d} className="flex items-center gap-3">
                      <span className="h-1.5 w-1.5 rotate-45 bg-laiton" aria-hidden="true" />
                      {d}
                    </li>
                  ))}
                </ul>
              </aside>
            )}
          </div>
        )}
      </section>

      <section className="border-t border-encre/10 bg-lin">
        <div className="wrap py-16 md:py-20">
          <p className="eyebrow text-laiton">Continuer la visite</p>
          <ul className="mt-8 grid gap-px bg-encre/10 sm:grid-cols-3">
            {others.map((v) => (
              <li key={v.slug} className="bg-lin">
                <a href={`#${v.slug}`} className="group flex h-full items-end justify-between gap-4 py-6 sm:px-6 sm:first:pl-0">
                  <span>
                    <span className="eyebrow block text-[10px] text-fumee">{collections[v.collection].label}</span>
                    <span className="display mt-2 block text-[26px]">{v.title}</span>
                  </span>
                  <span className="text-laiton transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">
                    →
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

/* ---------- Pages Hommes / Femmes : les deux présentations côte à côte ---------- */
export function GenderPage({ gender }: { gender: Gender }) {
  return (
    <>
      <section className="wrap pb-10 pt-12 md:pt-16">
        <nav aria-label="Fil d’Ariane" className="text-[12px] text-fumee">
          <a href="#accueil" className="link-u">Accueil</a> <span aria-hidden="true">/</span> {genderLabel(gender)}
        </nav>
        <div className="mt-10 grid gap-6 md:grid-cols-12 md:items-end">
          <h1 className="display anim-rise text-[clamp(3.2rem,9vw,8rem)] md:col-span-7">Montres {gender === 'hommes' ? 'homme' : 'femme'}</h1>
          <p className="anim-rise d1 max-w-md text-[17px] text-encre/75 md:col-span-5">
            Choisissez la présentation qui vous ressemble : la boîte simple pour vous, le coffret avec packaging pour offrir.
          </p>
        </div>
      </section>

      {(['packaging', 'boite-simple'] as const).map((c) => {
        const view = viewFor(c, gender);
        const items = productsFor(c, gender);
        const dark = c === 'packaging';
        return (
          <section key={c} className={dark ? 'bg-encre text-porcelaine' : ''}>
            <div className="wrap py-16 md:py-24">
              <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
                <div>
                  <p className="eyebrow text-laiton">{collections[c].label}</p>
                  <h2 className="display mt-3 text-[clamp(2.2rem,4.4vw,3.6rem)]">{collections[c].name}</h2>
                </div>
                <a href={`#${view.slug}`} className="link-u pb-2 text-[12px] font-medium uppercase tracking-[0.2em]">
                  Voir la collection →
                </a>
              </div>
              {items.length === 0 ? (
                <EmptySelection view={view} />
              ) : (
                <div className="grid gap-x-6 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
                  {items.map((p) => (
                    <ProductCard key={p.id} product={p} dark={dark} />
                  ))}
                </div>
              )}
            </div>
          </section>
        );
      })}
    </>
  );
}

/* ---------- Vue d'ensemble des 4 collections ---------- */
export function CollectionsPage() {
  return (
    <>
      <section className="wrap pb-12 pt-12 md:pt-16">
        <nav aria-label="Fil d’Ariane" className="text-[12px] text-fumee">
          <a href="#accueil" className="link-u">Accueil</a> <span aria-hidden="true">/</span> Collections
        </nav>
        <h1 className="display anim-rise mt-10 text-[clamp(3.2rem,9vw,8rem)]">Collections</h1>
        <p className="anim-rise d1 mt-6 max-w-xl text-[17px] text-encre/75">
          Deux présentations, chacune pour homme et pour femme. La montre est la même idée ; ce qui change, c’est la façon de la
          recevoir.
        </p>
      </section>
      <div className="grid md:grid-cols-2">
        {(['boite-simple', 'packaging'] as const).map((c) => {
          const dark = c === 'packaging';
          return (
            <section key={c} className={`${dark ? 'bg-encre text-porcelaine' : 'bg-lin'}`}>
              <div className="flex h-full flex-col pl-[max(20px,env(safe-area-inset-left,0px))] pr-[max(20px,env(safe-area-inset-right,0px))] py-14 md:px-12 md:py-20">
                <p className="eyebrow text-laiton">{collections[c].label}</p>
                <h2 className="display mt-4 text-[clamp(2.6rem,5vw,4.4rem)]">{collections[c].name}</h2>
                <p className={`mt-4 max-w-md text-[16px] ${dark ? 'text-porcelaine/70' : 'text-encre/75'}`}>{collections[c].intro}</p>
                <div className="mt-10 grid grid-cols-2 gap-4">
                  {(['hommes', 'femmes'] as const).map((g) => {
                    const v = viewFor(c, g);
                    const n = productsFor(c, g).length;
                    return (
                      <a key={g} href={`#${v.slug}`} className="group block">
                        <div className={`aspect-[4/5] overflow-hidden ${dark ? 'bg-charbon' : 'bg-porcelaine'}`}>
                          {v.banner ? (
                            <img src={imgSrc(v.banner, 'sm')} alt={v.bannerAlt} loading="lazy" className="img-zoom h-full w-full object-cover" />
                          ) : (
                            <div className="grid h-full place-items-center p-6 text-encre/60">
                              <BoxIllustration className="w-full" />
                            </div>
                          )}
                        </div>
                        <p className="display mt-4 text-[24px]">{genderLabel(g)}</p>
                        <p className={`text-[13px] ${dark ? 'text-porcelaine/50' : 'text-fumee'}`}>
                          {n === 0 ? 'Sélection en préparation' : `${n} modèle${n > 1 ? 's' : ''}`}
                        </p>
                      </a>
                    );
                  })}
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}
