import type { Product } from '../data/catalog';

/** Garde en mémoire la couleur choisie sur une carte pour l'ouvrir sur la fiche produit. */
const preferred = new Map<string, string>();

export const setPreferredVariant = (productId: string, variantId: string) => preferred.set(productId, variantId);
export const getPreferredVariant = (p: Product) => preferred.get(p.id) ?? p.variants[0].id;
