import React from 'react';
import { ContactList } from '../components/Footer';
import { site, whatsappUrl } from '../data/site';

export function ContactPage() {
  const wa = whatsappUrl('Bonjour Rayane Watches, ');
  return (
    <section className="wrap grid gap-12 pb-24 pt-12 md:grid-cols-12 md:pt-16">
      <div className="md:col-span-6">
        <nav aria-label="Fil d’Ariane" className="text-[12px] text-fumee">
          <a href="#accueil" className="link-u">Accueil</a> <span aria-hidden="true">/</span> Contact
        </nav>
        <h1 className="display anim-rise mt-10 text-[clamp(3.2rem,9vw,7rem)]">Contact</h1>
        <p className="anim-rise d1 mt-6 max-w-md text-[17px] text-encre/75">
          Une question sur un modèle, un coloris ou une présentation cadeau ? Écrivez-nous, nous vous répondons avec plaisir.
        </p>
      </div>
      <div className="anim-rise d2 md:col-span-5 md:col-start-8 md:pt-24">
        <div className="bg-lin p-8">
          <p className="eyebrow text-laiton">Nous joindre</p>
          <div className="mt-4 text-[15px]">
            <ContactList />
          </div>
          {wa && (
            <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-ink mt-8 w-full">
              Écrire sur WhatsApp
            </a>
          )}
          {site.contact.instagramUrl && (
            <a href={site.contact.instagramUrl} target="_blank" rel="noopener noreferrer" className="btn btn-line mt-3 w-full">
              Suivre sur Instagram
            </a>
          )}
        </div>
      </div>
    </section>
  );
}

export function NotFound() {
  return (
    <section className="wrap py-28 text-center">
      <p className="eyebrow text-laiton">Page introuvable</p>
      <h1 className="display mt-5 text-[clamp(2.6rem,6vw,5rem)]">Cette page n’existe pas.</h1>
      <a href="#accueil" className="btn btn-ink mt-10">
        Retour à l’accueil
      </a>
    </section>
  );
}
