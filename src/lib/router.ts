import React from 'react';

/**
 * Routeur minimal basé sur le hash (#accueil, #packaging-hommes, #montre-…).
 * Fonctionne sur n'importe quel hébergement statique, sans configuration serveur.
 * À remplacer par le routeur du framework choisi lors du passage en production.
 */
export type Route =
  | { name: 'home' }
  | { name: 'collections' }
  | { name: 'gender'; gender: 'hommes' | 'femmes' }
  | { name: 'collection'; slug: string }
  | { name: 'product'; id: string }
  | { name: 'contact' }
  | { name: 'notfound' };

const COLLECTION_SLUGS = ['boite-simple-hommes', 'boite-simple-femmes', 'packaging-hommes', 'packaging-femmes'];

export function parse(hash: string): Route {
  const h = hash.replace(/^#/, '');
  if (h === '' || h === 'accueil') return { name: 'home' };
  if (h === 'collections') return { name: 'collections' };
  if (h === 'hommes' || h === 'femmes') return { name: 'gender', gender: h };
  if (h === 'contact') return { name: 'contact' };
  if (COLLECTION_SLUGS.includes(h)) return { name: 'collection', slug: h };
  if (h.startsWith('montre-')) return { name: 'product', id: h.slice('montre-'.length) };
  return { name: 'notfound' };
}

export const productHref = (id: string) => `#montre-${id}`;

export function useRoute() {
  const [hash, setHash] = React.useState(() => window.location.hash);
  React.useEffect(() => {
    const on = () => {
      setHash(window.location.hash);
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return { route: parse(hash), key: hash };
}
