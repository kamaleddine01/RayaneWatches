import React from 'react';
import { collections, collectionViews } from '../data/catalog';
import { site, whatsappUrl } from '../data/site';
import { Wordmark } from './Header';

export function ContactList({ dark = false }: { dark?: boolean }) {
  const rows: [string, string | null, string | null][] = [
    ['WhatsApp', site.contact.whatsapp, whatsappUrl()],
    ['Instagram', site.contact.instagram, site.contact.instagramUrl],
    ['E-mail', site.contact.email, null],
    ['Ville', site.contact.city, null],
    ['Horaires', site.contact.hours, null],
  ];
  return (
    <dl className={`divide-y ${dark ? 'divide-porcelaine/10' : 'divide-encre/10'}`}>
      {rows.map(([k, v, href]) => (
        <div key={k} className="flex items-baseline justify-between gap-6 py-3">
          <dt className={`eyebrow text-[10px] ${dark ? 'text-porcelaine/50' : 'text-fumee'}`}>{k}</dt>
          <dd className="text-right tabular-nums">
            {v == null ? (
              <span className="placeholder-tag">À venir</span>
            ) : href ? (
              <a href={href} target="_blank" rel="noopener noreferrer" className="link-u select-all">
                {v}
              </a>
            ) : (
              v
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function Footer() {
  return (
    <footer className="bg-encre text-porcelaine" style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}>
      <div className="wrap grid gap-14 pb-12 pt-20 md:grid-cols-12">
        <div className="md:col-span-4">
          <Wordmark light />
          <p className="mt-6 max-w-xs text-[15px] text-porcelaine/60">
            Montres pour homme et pour femme, en boîte simple ou en coffret prêt à offrir.
          </p>
        </div>

        {(['boite-simple', 'packaging'] as const).map((c) => (
          <div key={c} className="md:col-span-2">
            <p className="eyebrow text-laiton">{collections[c].name}</p>
            <p className="mt-1 text-[13px] text-porcelaine/50">{collections[c].label}</p>
            <ul className="mt-5 space-y-3 text-[15px]">
              {collectionViews
                .filter((v) => v.collection === c)
                .map((v) => (
                  <li key={v.slug}>
                    <a className="link-u" href={`#${v.slug}`}>
                      {v.title}
                    </a>
                  </li>
                ))}
            </ul>
          </div>
        ))}

        <div id="contact-footer" className="md:col-span-4">
          <p className="eyebrow text-laiton">Contact</p>
          <div className="mt-3 text-[14px]">
            <ContactList dark />
          </div>
        </div>
      </div>
      <div className="wrap flex flex-col gap-3 border-t border-porcelaine/10 py-6 text-[12px] text-porcelaine/45 sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} {site.name}</p>
        <p>Prototype de démonstration · paiement en ligne non activé</p>
      </div>
    </footer>
  );
}
