/**
 * CATALOGUE RAYANE WATCHES
 * ------------------------------------------------------------------
 * Toutes les données produit vivent ici, séparées de la présentation.
 *
 * Ajouter une montre : ajoutez un objet dans `products` avec le bon
 * `collection` et `gender`. Ajouter une couleur : ajoutez une entrée dans
 * `variants` (les images vont dans public/img/).
 * Ajouter un prix : remplacez `price: null` par un nombre (ex. 1290).
 *
 * Les champs marqués `placeholder` s'affichent avec un repère « à confirmer »
 * tant que l'information réelle n'est pas fournie.
 */

export type Gender = 'hommes' | 'femmes';
export type CollectionId = 'boite-simple' | 'packaging';

export interface Collection {
  id: CollectionId;
  /** Nom éditorial */
  name: string;
  /** Libellé factuel du conditionnement */
  label: string;
  tagline: string;
  intro: string;
  /** Ce que contient la présentation (affiché sur les fiches) */
  packagingDetails: string[];
}

export interface CollectionView {
  slug: string; // utilisé dans l'URL (#slug)
  collection: CollectionId;
  gender: Gender;
  title: string;
  intro: string;
  /** Vignette fournie ; null = illustration dessinée à la place */
  banner: string | null;
  bannerAlt: string;
}

export interface Swatch {
  /** couleur de la finition (boîtier / bracelet) */
  metal: string;
  /** couleur du cadran */
  dial: string;
  /** couleur du bracelet, si différente de la finition (cuir, etc.) */
  strap?: string;
}

export interface Variant {
  id: string;
  name: string;
  swatch: Swatch;
  images: { src: string; alt: string }[];
}

export interface Product {
  id: string;
  name: string;
  /** true tant que le vrai nom du modèle n'est pas fourni */
  namePlaceholder: boolean;
  reference: string;
  collection: CollectionId;
  gender: Gender;
  /** null = prix non fourni → « Prix à confirmer » */
  price: number | null;
  shortDescription: string;
  /** Caractéristiques visibles sur les photos (à compléter avec les données réelles) */
  details: string[];
  /** Ce qui est visible dans le coffret sur les photos */
  boxContents: string[];
  variants: Variant[];
  featured?: boolean;
}

export const currency = { code: 'MAD', locale: 'fr-MA' }; // à confirmer

export const collections: Record<CollectionId, Collection> = {
  'boite-simple': {
    id: 'boite-simple',
    name: 'L’Essentiel',
    label: 'Boîte simple',
    tagline: 'La montre, sans détour.',
    intro:
      'La montre livrée dans une boîte sobre et protectrice. Pour celles et ceux qui la choisissent pour eux-mêmes et la portent dès le premier jour.',
    packagingDetails: ['Boîte de protection simple', 'Coussin de maintien'],
  },
  packaging: {
    id: 'packaging',
    name: 'L’Écrin',
    label: 'Boîte avec packaging',
    tagline: 'Prête à offrir, dès l’ouverture.',
    intro:
      'La montre présentée dans un coffret soigné, avec ses documents et son sac. Pensée pour les cadeaux et les moments qui comptent.',
    packagingDetails: ['Coffret de présentation rigide', 'Coussin velours', 'Livret et documents', 'Sac cadeau'],
  },
};

export const collectionViews: CollectionView[] = [
  {
    slug: 'boite-simple-hommes',
    collection: 'boite-simple',
    gender: 'hommes',
    title: 'Montres homme',
    intro: 'Des montres d’homme livrées en boîte simple : l’essentiel, sans artifice.',
    // Vignette : photo fournie par la boutique (montre acier sur marbre), recadrée en 4:5.
    banner: 'img/categorie-boite-simple-hommes',
    bannerAlt: 'Montre homme acier à cadran blanc texturé et bracelet cinq maillons, posée sur du marbre',
  },
  {
    slug: 'boite-simple-femmes',
    collection: 'boite-simple',
    gender: 'femmes',
    title: 'Montres femme',
    intro: 'Des montres de femme livrées en boîte simple, prêtes à être portées.',
    banner: 'img/categorie-boite-simple-femmes',
    bannerAlt: 'Montre de femme dorée sertie, posée sur un drapé de satin ivoire',
  },
  {
    slug: 'packaging-hommes',
    collection: 'packaging',
    gender: 'hommes',
    title: 'Montres homme',
    intro: 'Des montres d’homme dans leur coffret de présentation, prêtes à offrir.',
    banner: 'img/categorie-packaging-hommes',
    bannerAlt: 'Montre homme noire à chronographe dans son coffret, à côté d’un stylo',
  },
  {
    slug: 'packaging-femmes',
    collection: 'packaging',
    gender: 'femmes',
    title: 'Montres femme',
    intro: 'Des montres de femme dans leur écrin, avec sac et documents. Un cadeau complet.',
    banner: 'img/categorie-packaging-femmes',
    bannerAlt: 'Montre femme ton or rose à cadran blanc dans un écrin beige',
  },
];

const img = (name: string, alt: string) => ({ src: `img/${name}`, alt });

/*
 * Note : les marques visibles sur les photos (cadrans, boîtes) ne sont pas reprises dans les noms ni les textes.
 * Leur authenticité et leur origine ne sont pas établies ; à vérifier avant toute mise en ligne.
 */
const STEEL = '#C7CACE';

export const products: Product[] = [
  /* ---------------- Boîte simple · Hommes ---------------- */
  {
    id: 'boite-simple-homme-01',
    name: 'Modèle Homme N°1',
    namePlaceholder: true,
    reference: 'RW-SH-01',
    collection: 'boite-simple',
    gender: 'hommes',
    price: null,
    shortDescription:
      'Boîtier acier poli, cadran à motif ondulé et chiffres arabes, bracelet acier trois maillons. Cinq cadrans au choix.',
    details: [
      'Boîtier acier poli, lunette lisse',
      'Bracelet acier à trois maillons',
      'Cadran à motif ondulé, chiffres arabes',
      'Guichet date à 3 h',
    ],
    boxContents: ['Boîte rigide verte', 'Coussin de présentation'],
    featured: true,
    variants: [
      { id: 'bleu', name: 'Cadran bleu', swatch: { metal: STEEL, dial: '#283C9A' }, images: [img('boite-simple-homme-01-bleu', 'Montre homme acier à cadran bleu et chiffres arabes, sur son coussin')] },
      { id: 'vert', name: 'Cadran vert', swatch: { metal: STEEL, dial: '#1E8A3C' }, images: [img('boite-simple-homme-01-vert', 'Montre homme acier à cadran vert et chiffres arabes, sur son coussin')] },
      { id: 'noir', name: 'Cadran noir', swatch: { metal: STEEL, dial: '#17181A' }, images: [img('boite-simple-homme-01-noir', 'Montre homme acier à cadran noir et chiffres arabes, sur son coussin')] },
      { id: 'bleu-glacier', name: 'Cadran bleu glacier', swatch: { metal: STEEL, dial: '#A9D2E6' }, images: [img('boite-simple-homme-01-bleu-glacier', 'Montre homme acier à cadran bleu glacier et chiffres arabes, sur son coussin')] },
      { id: 'blanc', name: 'Cadran blanc', swatch: { metal: STEEL, dial: '#F1F0EC' }, images: [img('boite-simple-homme-01-blanc', 'Montre homme acier à cadran blanc et chiffres arabes, sur son coussin')] },
    ],
  },
  {
    id: 'boite-simple-homme-02',
    name: 'Modèle Homme N°2',
    namePlaceholder: true,
    reference: 'RW-SH-02',
    collection: 'boite-simple',
    gender: 'hommes',
    price: null,
    shortDescription:
      'Boîtier acier poli, cadran à motif ondulé et index bâtons, bracelet acier cinq maillons. Trois cadrans au choix.',
    details: [
      'Boîtier acier poli, lunette lisse',
      'Bracelet acier à cinq maillons',
      'Cadran à motif ondulé, index bâtons',
      'Guichet date à 3 h',
    ],
    boxContents: ['Boîte rigide verte', 'Coussin de présentation'],
    variants: [
      { id: 'violet', name: 'Cadran violet', swatch: { metal: STEEL, dial: '#5A2E9C' }, images: [img('boite-simple-homme-02-violet', 'Montre homme acier à cadran violet et index bâtons, sur son coussin')] },
      { id: 'bleu-glacier', name: 'Cadran bleu glacier', swatch: { metal: STEEL, dial: '#B7DCEB' }, images: [img('boite-simple-homme-02-bleu-glacier', 'Montre homme acier à cadran bleu glacier et index bâtons, sur son coussin')] },
      { id: 'blanc', name: 'Cadran blanc', swatch: { metal: STEEL, dial: '#EFEEEA' }, images: [img('boite-simple-homme-02-blanc', 'Montre homme acier à cadran blanc et index bâtons, sur son coussin')] },
    ],
  },

  /* ---------------- Boîte simple · Femmes ---------------- */
  {
    id: 'boite-simple-femme-01',
    name: 'Modèle Femme N°1',
    namePlaceholder: true,
    reference: 'RW-SF-01',
    collection: 'boite-simple',
    gender: 'femmes',
    price: null,
    shortDescription:
      'Petit boîtier rond à lunette sertie de pierres, bracelet effet croco verni. Quatre associations de couleurs.',
    details: [
      'Boîtier rond, lunette sertie de pierres',
      'Bracelet effet croco verni, boucle ardillon',
      'Cadran épuré, index bâtons, aiguilles heures et minutes',
      'Finition dorée, rosée ou acier selon le coloris',
    ],
    boxContents: ['Boîte simple (non visible sur les photos)'],
    featured: true,
    variants: [
      { id: 'vert', name: 'Cadran vert, bracelet vert', swatch: { metal: '#C8907A', dial: '#0F6B3A', strap: '#0D5530' }, images: [img('boite-simple-femme-01-vert', 'Montre femme à cadran vert, lunette sertie et bracelet vert verni')] },
      { id: 'blanc-rouge', name: 'Cadran blanc, bracelet rouge', swatch: { metal: '#C9A45C', dial: '#F2EFE7', strap: '#B0141C' }, images: [img('boite-simple-femme-01-blanc-rouge', 'Montre femme dorée à cadran blanc, lunette sertie et bracelet rouge verni')] },
      { id: 'blanc-noir', name: 'Cadran blanc, bracelet noir', swatch: { metal: '#C9A45C', dial: '#F2EFE7', strap: '#16171D' }, images: [img('boite-simple-femme-01-blanc-noir', 'Montre femme dorée à cadran blanc, lunette sertie et bracelet noir verni')] },
      { id: 'noir', name: 'Cadran noir, bracelet noir', swatch: { metal: STEEL, dial: '#141414', strap: '#0E0E10' }, images: [img('boite-simple-femme-01-noir', 'Montre femme acier à cadran noir, lunette sertie et bracelet noir verni')] },
    ],
  },

  /* ---------------- Boîte avec packaging ---------------- */
  {
    id: 'packaging-homme-01',
    name: 'Modèle Homme N°1',
    namePlaceholder: true,
    reference: 'RW-PH-01',
    collection: 'packaging',
    gender: 'hommes',
    price: null,
    shortDescription:
      'Boîtier acier à lunette ton or, bracelet acier intégré et cadran texturé. Quatre cadrans au choix.',
    details: [
      'Boîtier acier, lunette et couronne ton or',
      'Bracelet acier intégré',
      'Cadran texturé à motif quadrillé',
      'Index bâtons et guichet date à 3 h',
    ],
    boxContents: ['Coffret rigide noir, intérieur rouge', 'Coussin de présentation', 'Livret et carte', 'Sac'],
    featured: true,
    variants: [
      {
        id: 'noir',
        name: 'Cadran noir',
        swatch: { metal: '#C9A45C', dial: '#16181B' },
        images: [img('packaging-homme-01-noir', 'Montre homme à cadran noir et lunette dorée dans son coffret')],
      },
      {
        id: 'bleu',
        name: 'Cadran bleu',
        swatch: { metal: '#C9A45C', dial: '#2B3A8F' },
        images: [img('packaging-homme-01-bleu', 'Montre homme à cadran bleu et lunette dorée dans son coffret')],
      },
      {
        id: 'argent',
        name: 'Cadran argenté',
        swatch: { metal: '#C9A45C', dial: '#C9C6BE' },
        images: [
          img('packaging-homme-01-argent-1', 'Montre homme à cadran argenté dans son coffret, vue de face'),
          img('packaging-homme-01-argent-2', 'Montre homme à cadran argenté dans son coffret, autre angle'),
        ],
      },
      {
        id: 'blanc',
        name: 'Cadran blanc',
        swatch: { metal: '#C9A45C', dial: '#F2F0EA' },
        images: [img('packaging-homme-01-blanc', 'Montre homme à cadran blanc et lunette dorée dans son coffret')],
      },
    ],
  },
  {
    id: 'packaging-femme-01',
    name: 'Modèle Femme N°1',
    namePlaceholder: true,
    reference: 'RW-PF-01',
    collection: 'packaging',
    gender: 'femmes',
    price: null,
    shortDescription:
      'Boîtier rectangulaire à pans coupés, bracelet à maillons et index pierres. En acier ou en bicolore rosé.',
    details: [
      'Boîtier rectangulaire à pans coupés',
      'Bracelet à maillons, acier ou bicolore rosé',
      'Index pierres, aiguilles heures et minutes',
      'Cadran argenté, noir ou nacré selon la finition',
    ],
    boxContents: ['Écrin noir doublé velours', 'Boîte extérieure blanche', 'Livret', 'Sac cadeau'],
    featured: true,
    variants: [
      {
        id: 'bicolore-argent',
        name: 'Bicolore rosé, cadran argenté',
        swatch: { metal: '#C8907A', dial: '#E4E1DA' },
        images: [img('packaging-femme-01-bicolore-argent', 'Montre femme bicolore rosé à cadran argenté dans son écrin')],
      },
      {
        id: 'bicolore-noir',
        name: 'Bicolore rosé, cadran noir',
        swatch: { metal: '#C8907A', dial: '#141414' },
        images: [img('packaging-femme-01-bicolore-noir', 'Montre femme bicolore rosé à cadran noir dans son écrin')],
      },
      {
        id: 'acier-nacre',
        name: 'Acier, cadran nacré',
        swatch: { metal: '#B9BCC0', dial: '#EEF0F2' },
        images: [img('packaging-femme-01-acier-nacre', 'Montre femme acier à cadran nacré dans son écrin')],
      },
      {
        id: 'acier-noir',
        name: 'Acier, cadran noir',
        swatch: { metal: '#B9BCC0', dial: '#141414' },
        images: [img('packaging-femme-01-acier-noir', 'Montre femme acier à cadran noir dans son écrin')],
      },
    ],
  },
];

/* ---------- Sélecteurs ---------- */

export const getView = (slug: string) => collectionViews.find((v) => v.slug === slug);
export const getProduct = (id: string) => products.find((p) => p.id === id);
export const productsFor = (collection: CollectionId, gender: Gender) =>
  products.filter((p) => p.collection === collection && p.gender === gender);
export const viewFor = (collection: CollectionId, gender: Gender) =>
  collectionViews.find((v) => v.collection === collection && v.gender === gender)!;

/** Chemin d'image : `size` = 'sm' pour les vignettes (600px), sinon 1100px */
export const imgSrc = (base: string, size: 'sm' | 'lg' = 'lg') => `${base}${size === 'sm' ? '-sm' : ''}.webp`;

export const formatPrice = (price: number | null) =>
  price == null
    ? null
    : new Intl.NumberFormat(currency.locale, { style: 'currency', currency: currency.code, maximumFractionDigits: 0 }).format(price);
