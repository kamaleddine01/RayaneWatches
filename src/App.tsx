import React from 'react';
import { CartProvider } from './lib/cart';
import { useRoute } from './lib/router';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { Home } from './pages/Home';
import { CollectionPage, CollectionsPage, GenderPage } from './pages/Collection';
import { ProductPage } from './pages/Product';
import { ContactPage, NotFound } from './pages/Misc';
import { getProduct, getView } from './data/catalog';

const TITLES: Record<string, string> = { home: 'Rayane Watches', collections: 'Collections', contact: 'Contact' };

export default function App() {
  const { route, key } = useRoute();

  React.useEffect(() => {
    let t = TITLES[route.name] ?? 'Rayane Watches';
    if (route.name === 'gender') t = route.gender === 'hommes' ? 'Montres homme' : 'Montres femme';
    if (route.name === 'collection') {
      const v = getView(route.slug);
      if (v) t = `${v.title} · ${v.collection === 'packaging' ? 'Packaging' : 'Boîte simple'}`;
    }
    if (route.name === 'product') t = getProduct(route.id)?.name ?? t;
    document.title = t === 'Rayane Watches' ? t : `${t} | Rayane Watches`;
  }, [key]);

  let page: React.ReactNode;
  switch (route.name) {
    case 'home': page = <Home />; break;
    case 'collections': page = <CollectionsPage />; break;
    case 'gender': page = <GenderPage gender={route.gender} />; break;
    case 'collection': page = <CollectionPage slug={route.slug} />; break;
    case 'product': page = <ProductPage id={route.id} />; break;
    case 'contact': page = <ContactPage />; break;
    default: page = <NotFound />;
  }

  return (
    <CartProvider>
      <a href="#contenu" onClick={(e) => { e.preventDefault(); document.getElementById('contenu')?.focus(); }} className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:bg-encre focus:px-4 focus:py-2 focus:text-porcelaine">
        Aller au contenu
      </a>
      <Header route={route} />
      <main id="contenu" tabIndex={-1} key={key} className="outline-none">
        {page}
      </main>
      <Footer />
      <CartDrawer />
    </CartProvider>
  );
}
