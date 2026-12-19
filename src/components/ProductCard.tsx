import React from 'react';
import { collections, type Product } from '../data/catalog';
import { productHref } from '../lib/router';
import { getPreferredVariant, setPreferredVariant } from '../lib/selection';
import { FadeImage, Price, SwatchRow } from './ui';

export function ProductCard({ product, dark = false, showCollection = false }: { product: Product; dark?: boolean; showCollection?: boolean }) {
  const [variantId, setVariantId] = React.useState(() => getPreferredVariant(product));
  const v = product.variants.find((x) => x.id === variantId) ?? product.variants[0];
  const pick = (id: string) => {
    setVariantId(id);
    setPreferredVariant(product.id, id);
  };

  return (
    <article className="group">
      <a href={productHref(product.id)} className={`relative block overflow-hidden ${dark ? 'bg-charbon' : 'bg-lin'}`}>
        <div className="aspect-[4/5] w-full">
          <FadeImage base={v.images[0].src} alt={v.images[0].alt} size="sm" className="img-zoom h-full w-full object-cover" />
        </div>
        <span
          className={`eyebrow absolute left-4 top-4 px-2 py-1 text-[10px] ${dark ? 'bg-encre/80 text-porcelaine' : 'bg-porcelaine/90 text-encre'}`}
        >
          {product.variants.length} coloris
        </span>
      </a>
      <div className="mt-5 flex items-start justify-between gap-4">
        <div className="min-w-0">
          {showCollection && <p className="eyebrow mb-1 text-[10px] text-laiton">{collections[product.collection].name}</p>}
          <h3 className="display text-[26px] leading-tight">
            <a href={productHref(product.id)} className="link-u">
              {product.name}
            </a>
          </h3>
          <p className={`mt-1 text-[14px] ${dark ? 'text-porcelaine/60' : 'text-fumee'}`}>{v.name}</p>
        </div>
        <div className={`shrink-0 pt-2 text-[15px] ${dark ? 'text-porcelaine/80' : ''}`}>
          <Price price={product.price} />
        </div>
      </div>
      <div className="mt-3 -ml-1">
        <SwatchRow variants={product.variants} selectedId={v.id} onSelect={pick} size="sm" label={`Coloris de ${product.name}`} />
      </div>
    </article>
  );
}
