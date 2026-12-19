import React from 'react';
import { collections, getProduct, imgSrc, products, viewFor } from '../data/catalog';
import { useCart } from '../lib/cart';
import { getPreferredVariant, setPreferredVariant } from '../lib/selection';
import { Dialog, FadeImage, Price, SwatchRow } from '../components/ui';
import { whatsappUrl } from '../data/site';
import { ProductCard } from '../components/ProductCard';
import { NotFound } from './Misc';

function Accordion({ title, children, defaultOpen = false }: { title: string; children: React.ReactNode; defaultOpen?: boolean }) {
  return (
    <details className="group border-b border-encre/10" open={defaultOpen}>
      <summary className="flex cursor-pointer list-none items-center justify-between py-5 text-[12px] font-medium uppercase tracking-[0.2em] [&::-webkit-details-marker]:hidden">
        {title}
        <span className="text-laiton transition-transform duration-300 group-open:rotate-45" aria-hidden="true">
          +
        </span>
      </summary>
      <div className="pb-6 text-[15px] text-encre/75">{children}</div>
    </details>
  );
}

export function ProductPage({ id }: { id: string }) {
  const product = getProduct(id);
  const { add } = useCart();
  const [variantId, setVariantId] = React.useState(() => (product ? getPreferredVariant(product) : ''));
  const [imgIndex, setImgIndex] = React.useState(0);
  const [msgOpen, setMsgOpen] = React.useState(false);

  if (!product) return <NotFound />;
  const variant = product.variants.find((v) => v.id === variantId) ?? product.variants[0];
  const image = variant.images[Math.min(imgIndex, variant.images.length - 1)];
  const col = collections[product.collection];
  const view = viewFor(product.collection, product.gender);
  const dark = product.collection === 'packaging';
  const waLink = whatsappUrl(
    `Bonjour Rayane Watches, je suis intéressé(e) par : ${product.name} (réf. ${product.reference}), ${variant.name.toLowerCase()}, présentation « ${col.label} ».`,
  );

  const select = (vid: string) => {
    setVariantId(vid);
    setImgIndex(0);
    setPreferredVariant(product.id, vid);
  };

  /* vignettes : toutes les photos de tous les coloris ; un clic choisit le coloris */
  const thumbs = product.variants.flatMap((v) => v.images.map((im, i) => ({ v, im, i })));
  const related = products.filter((p) => p.id !== product.id && (p.gender === product.gender || p.collection === product.collection)).slice(0, 3);

  return (
    <>
      <section className="wrap pt-8">
        <nav aria-label="Fil d’Ariane" className="text-[12px] text-fumee">
          <a href="#accueil" className="link-u">Accueil</a> <span aria-hidden="true">/</span>{' '}
          <a href={`#${view.slug}`} className="link-u">
            {col.name} · {view.title}
          </a>{' '}
          <span aria-hidden="true">/</span> {product.name}
        </nav>
      </section>

      <section className="wrap grid grid-cols-1 gap-10 pb-20 pt-8 lg:grid-cols-12 lg:gap-14">
        {/* Galerie */}
        <div className="min-w-0 lg:col-span-7">
          <div className="flex flex-col-reverse gap-4 md:flex-row">
            <ul className="flex gap-3 overflow-x-auto pb-1 md:w-20 md:flex-col md:overflow-visible" aria-label="Photos">
              {thumbs.map(({ v, im, i }) => {
                const active = v.id === variant.id && image.src === im.src;
                return (
                  <li key={im.src} className="shrink-0">
                    <button
                      onClick={() => {
                        if (v.id !== variant.id) select(v.id);
                        setImgIndex(i);
                      }}
                      aria-label={`${v.name}${v.images.length > 1 ? `, photo ${i + 1}` : ''}`}
                      aria-pressed={active}
                      className={`block w-16 overflow-hidden border transition-colors md:w-20 ${active ? 'border-laiton' : 'border-transparent opacity-70 hover:opacity-100'}`}
                    >
                      <img src={imgSrc(im.src, 'sm')} alt="" className="aspect-[4/5] w-full object-cover" loading="lazy" />
                    </button>
                  </li>
                );
              })}
            </ul>
            <div className={`relative flex-1 overflow-hidden ${dark ? 'bg-encre' : 'bg-lin'}`}>
              <div className="aspect-[4/5] w-full">
                <FadeImage base={image.src} alt={image.alt} eager className="h-full w-full object-cover" />
              </div>
              <span className="eyebrow absolute bottom-4 left-4 bg-porcelaine/90 px-2 py-1 text-[10px]">{variant.name}</span>
            </div>
          </div>
        </div>

        {/* Informations */}
        <div className="min-w-0 lg:col-span-5">
          <div className="lg:sticky lg:top-[calc(96px+env(safe-area-inset-top,0px))]">
            <p className="eyebrow text-laiton">
              {col.name} · {col.label}
            </p>
            <h1 className="display mt-4 text-[clamp(2.6rem,5vw,4rem)]">{product.name}</h1>
            <div className="mt-3 flex flex-wrap items-center gap-3 text-[13px] text-fumee">
              <span className="tabular-nums">Réf. {product.reference}</span>
              {product.namePlaceholder && <span className="placeholder-tag">Nom provisoire</span>}
            </div>
            <div className="mt-6 text-[20px]">
              <Price price={product.price} />
            </div>
            <p className="mt-6 max-w-md text-[16px] text-encre/75">{product.shortDescription}</p>

            <div className="mt-8 border-t border-encre/10 pt-6">
              <p className="text-[13px]">
                <span className="eyebrow text-fumee">Coloris</span> <span className="ml-2">{variant.name}</span>
              </p>
              <div className="mt-3 -ml-1">
                <SwatchRow variants={product.variants} selectedId={variant.id} onSelect={select} label="Choisir un coloris" />
              </div>
            </div>

            <div className="mt-8 grid gap-3">
              <button className="btn btn-ink w-full" onClick={() => add(product.id, variant.id)}>
                Ajouter au panier
              </button>
              {waLink ? (
                <a href={waLink} target="_blank" rel="noopener noreferrer" className="btn btn-line w-full">
                  Commander sur WhatsApp
                </a>
              ) : (
                <button className="btn btn-line w-full" onClick={() => setMsgOpen(true)}>
                  Commander par message
                </button>
              )}
            </div>
            <p className="mt-3 text-[12px] text-fumee">
              Le panier est une démonstration. Le bouton WhatsApp ouvre une conversation avec le modèle et le coloris déjà indiqués.
            </p>

            {/* Présentation */}
            <div className={`mt-10 p-6 ${dark ? 'bg-encre text-porcelaine' : 'bg-lin'}`}>
              <p className="eyebrow text-laiton">Présentation · {col.label}</p>
              <p className="display mt-2 text-2xl">{col.tagline}</p>
              <ul className={`mt-5 grid gap-2 text-[14px] sm:grid-cols-2 ${dark ? 'text-porcelaine/75' : 'text-encre/75'}`}>
                {product.boxContents.map((b) => (
                  <li key={b} className="flex items-start gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-laiton" aria-hidden="true" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 border-t border-encre/10">
              <Accordion title="Caractéristiques" defaultOpen>
                <ul className="space-y-2">
                  {product.details.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
                <p className="mt-4 text-[13px] text-fumee">
                  Relevées sur les photos. Dimensions, mouvement, matériaux et étanchéité à compléter.
                </p>
              </Accordion>
              <Accordion title="Livraison et retours">
                <span className="placeholder-tag">Informations à venir</span>
              </Accordion>
              <Accordion title="Garantie">
                <span className="placeholder-tag">Informations à venir</span>
              </Accordion>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="border-t border-encre/10 bg-lin">
          <div className="wrap py-16 md:py-24">
            <h2 className="display text-[clamp(2rem,4vw,3.2rem)]">À découvrir aussi</h2>
            <div className="mt-10 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} showCollection />
              ))}
            </div>
          </div>
        </section>
      )}

      <Dialog open={msgOpen} onClose={() => setMsgOpen(false)} title="Commander par message">
        <p>
          Vous avez choisi : <strong className="font-medium">{product.name}</strong>, {variant.name.toLowerCase()}.
        </p>
        <p className="mt-3">
          Ce bouton ouvrira la conversation avec la boutique (WhatsApp ou autre), avec le modèle et le coloris déjà indiqués. Le numéro
          n’est pas encore renseigné.
        </p>
      </Dialog>
    </>
  );
}
