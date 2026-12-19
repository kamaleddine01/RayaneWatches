import React from 'react';
import { collections, imgSrc, products } from '../data/catalog';
import { ProductCard } from '../components/ProductCard';
import { LiveDial } from '../components/LiveDial';

const featured = products.filter((p) => p.featured);

export function Home() {
  return (
    <>
      {/* ---------------- HÉROS ---------------- */}
      <section className="relative overflow-hidden bg-encre text-porcelaine">
        <div className="wrap grid items-center gap-12 pb-16 pt-14 md:grid-cols-12 md:gap-8 md:pb-24 md:pt-20">
          <div className="md:col-span-6 lg:col-span-6">
            <p className="eyebrow anim-rise text-laiton">Montres homme &amp; femme</p>
            <h1 className="display anim-rise d1 mt-6 text-[clamp(2.9rem,7.4vw,6.4rem)]">
              Chaque seconde
              <br />
              mérite son <em className="italic text-laiton">écrin.</em>
            </h1>
            <p className="anim-rise d2 mt-8 max-w-md text-[17px] text-porcelaine/70">
              Rayane Watches propose des montres pour homme et pour femme, en plusieurs coloris. Vous choisissez la montre, puis la
              façon de la recevoir : en boîte simple, ou dans un coffret prêt à offrir.
            </p>
            <div className="anim-rise d3 mt-10 flex flex-wrap gap-3">
              <a href="#collections" className="btn btn-light">
                Découvrir les collections
              </a>
              <a href="#packaging-hommes" className="btn btn-line">
                Idées cadeaux
              </a>
            </div>
          </div>

          <div className="relative md:col-span-6 lg:col-span-5 lg:col-start-8">
            <div className="anim-fade d2 relative ml-auto aspect-[4/5] w-[86%] overflow-hidden bg-charbon md:w-full">
              <img
                src={imgSrc('img/categorie-packaging-hommes')}
                alt="Montre homme noire à chronographe présentée dans son coffret"
                className="h-full w-full object-cover"
              />
            </div>
            <LiveDial className="anim-fade d4 absolute -bottom-8 -left-2 w-[42%] max-w-[210px] rounded-full bg-encre/85 backdrop-blur-sm md:-left-14 md:bottom-10" />
          </div>
        </div>
      </section>

      {/* ---------------- INTRODUCTION ---------------- */}
      <section className="wrap grid gap-10 py-20 md:grid-cols-12 md:py-28">
        <p className="eyebrow text-laiton md:col-span-3">La maison</p>
        <div className="md:col-span-9">
          <p className="display max-w-4xl text-[clamp(1.7rem,3.4vw,2.9rem)] leading-[1.18]">
            Une montre se choisit pour son cadran, se garde pour son allure, et s’offre pour l’instant où l’on ouvre la boîte. Nous
            soignons les trois.
          </p>
          <dl className="mt-14 grid gap-8 border-t border-encre/10 pt-8 sm:grid-cols-3">
            {[
              ['Deux présentations', 'Boîte simple, ou coffret avec packaging pour offrir.'],
              ['Homme & femme', 'Des collections pensées séparément, avec leurs propres coloris.'],
              ['Plusieurs coloris', 'Changez de cadran et voyez la montre réelle, photo à l’appui.'],
            ].map(([t, d]) => (
              <div key={t}>
                <dt className="eyebrow">{t}</dt>
                <dd className="mt-3 text-[15px] text-fumee">{d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ---------------- L'ESSENTIEL ---------------- */}
      <section className="bg-lin">
        <div className="wrap grid items-center gap-12 py-20 md:grid-cols-12 md:py-28">
          <div className="relative md:col-span-6">
            <div className="grid grid-cols-5 items-end gap-4">
              <div className="col-span-3 aspect-[3/4] overflow-hidden">
                <img
                  src={imgSrc('img/categorie-boite-simple-femmes', 'sm')}
                  alt="Montre de femme dorée posée sur un drapé ivoire"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <a href="#boite-simple-hommes" className="group col-span-2 block pb-6">
                <div className="aspect-[4/5] overflow-hidden bg-porcelaine">
                  <img
                    src={imgSrc('img/boite-simple-homme-01-vert', 'sm')}
                    alt="Montre homme acier à cadran vert dans sa boîte simple"
                    loading="lazy"
                    className="img-zoom h-full w-full object-cover"
                  />
                </div>
                <p className="eyebrow mt-4 text-[10px] text-fumee">Livrée en boîte simple</p>
              </a>
            </div>
          </div>
          <div className="md:col-span-5 md:col-start-8">
            <p className="eyebrow text-laiton">{collections['boite-simple'].label}</p>
            <h2 className="display mt-4 text-[clamp(2.6rem,5vw,4.4rem)]">{collections['boite-simple'].name}</h2>
            <p className="display mt-2 text-xl italic text-fumee">{collections['boite-simple'].tagline}</p>
            <p className="mt-6 max-w-md text-[16px] text-encre/75">{collections['boite-simple'].intro}</p>
            <ul className="mt-8 max-w-md divide-y divide-encre/10 border-y border-encre/10 text-[15px]">
              {collections['boite-simple'].packagingDetails.map((d) => (
                <li key={d} className="flex items-center gap-4 py-3">
                  <span className="h-1.5 w-1.5 rotate-45 bg-laiton" aria-hidden="true" />
                  {d}
                </li>
              ))}
            </ul>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#boite-simple-hommes" className="btn btn-ink">
                Essentiel homme
              </a>
              <a href="#boite-simple-femmes" className="btn btn-line">
                Essentiel femme
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- L'ÉCRIN ---------------- */}
      <section className="bg-encre text-porcelaine">
        <div className="wrap grid items-center gap-12 py-20 md:grid-cols-12 md:py-28">
          <div className="order-2 md:order-1 md:col-span-5">
            <p className="eyebrow text-laiton">{collections.packaging.label}</p>
            <h2 className="display mt-4 text-[clamp(2.6rem,5vw,4.4rem)]">{collections.packaging.name}</h2>
            <p className="display mt-2 text-xl italic text-porcelaine/60">{collections.packaging.tagline}</p>
            <p className="mt-6 max-w-md text-[16px] text-porcelaine/70">{collections.packaging.intro}</p>
            <ul className="mt-8 max-w-md divide-y divide-porcelaine/10 border-y border-porcelaine/10 text-[15px]">
              {collections.packaging.packagingDetails.map((d) => (
                <li key={d} className="flex items-center gap-4 py-3">
                  <span className="h-1.5 w-1.5 rotate-45 bg-laiton" aria-hidden="true" />
                  {d}
                </li>
              ))}
            </ul>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#packaging-hommes" className="btn btn-light">
                Écrin homme
              </a>
              <a href="#packaging-femmes" className="btn btn-line">
                Écrin femme
              </a>
            </div>
          </div>
          <div className="order-1 md:order-2 md:col-span-6 md:col-start-7">
            <div className="relative">
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src={imgSrc('img/categorie-packaging-femmes')}
                  alt="Montre femme ton or rose dans un écrin beige, avec fleurs séchées"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -left-4 hidden w-[38%] border-[10px] border-encre sm:block md:-left-16">
                <img
                  src={imgSrc('img/packaging-femme-01-acier-nacre', 'sm')}
                  alt="Montre femme acier à cadran nacré dans son écrin noir"
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- HOMMES / FEMMES ---------------- */}
      <section className="wrap py-20 md:py-28">
        <div className="flex items-end justify-between gap-6">
          <h2 className="display text-[clamp(2.2rem,4.4vw,3.6rem)]">Pour lui, pour elle</h2>
          <a href="#collections" className="link-u hidden pb-2 text-[12px] font-medium uppercase tracking-[0.2em] sm:inline">
            Toutes les collections
          </a>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {[
            { href: '#hommes', title: 'Hommes', img: 'img/packaging-homme-01-noir', alt: 'Montre homme à cadran noir dans son coffret' },
            { href: '#femmes', title: 'Femmes', img: 'img/packaging-femme-01-bicolore-argent', alt: 'Montre femme bicolore rosé dans son écrin' },
          ].map((c) => (
            <a key={c.href} href={c.href} className="group relative block overflow-hidden bg-charbon">
              <div className="aspect-[4/5] md:aspect-[5/6]">
                <img src={imgSrc(c.img)} alt={c.alt} loading="lazy" className="img-zoom h-full w-full object-cover opacity-90" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-encre/80 via-encre/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 text-porcelaine md:p-9">
                <div>
                  <p className="eyebrow text-[10px] text-laiton">Boîte simple · Packaging</p>
                  <p className="display mt-2 text-[clamp(2.4rem,5vw,4rem)]">{c.title}</p>
                </div>
                <span className="grid h-12 w-12 place-items-center rounded-full border border-porcelaine/40 transition-colors duration-300 group-hover:border-laiton group-hover:bg-laiton group-hover:text-encre" aria-hidden="true">
                  →
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* ---------------- SÉLECTION ---------------- */}
      <section className="border-t border-encre/10">
        <div className="wrap grid gap-12 py-20 md:grid-cols-12 md:py-28">
          <div className="md:col-span-4">
            <p className="eyebrow text-laiton">La sélection</p>
            <h2 className="display mt-4 text-[clamp(2.2rem,4.4vw,3.6rem)]">Un modèle, plusieurs cadrans</h2>
            <p className="mt-6 max-w-sm text-[16px] text-fumee">
              Touchez une pastille pour changer de coloris : la photo suit votre choix. L’anneau indique la finition, le centre la couleur
              du cadran.
            </p>
          </div>
          <div className="grid gap-x-6 gap-y-14 sm:grid-cols-2 md:col-span-8">
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} showCollection />
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- ÉDITORIAL ---------------- */}
      <section className="bg-lin">
        <div className="wrap py-20 md:py-28">
          <div className="grid gap-6 md:grid-cols-12">
            <p className="eyebrow text-laiton md:col-span-3">Le guide</p>
            <h2 className="display text-[clamp(2.2rem,4.4vw,3.6rem)] md:col-span-9">Bien choisir sa montre</h2>
          </div>
          <div className="mt-14 grid gap-px bg-encre/10 md:grid-cols-3">
            {[
              ['Le cadran', 'C’est lui que l’on regarde cent fois par jour. Un noir ou un bleu s’accorde au quotidien ; un blanc, un argenté ou un nacré éclaire une tenue habillée.'],
              ['La finition', 'L’acier reste discret et passe partout. Une touche dorée ou rosée ajoute de la chaleur et se marie avec les bijoux que vous portez déjà.'],
              ['La présentation', 'Pour vous, la boîte simple suffit. Pour offrir, le coffret avec packaging fait partie du cadeau : on l’ouvre comme on découvre la montre.'],
            ].map(([t, d]) => (
              <div key={t} className="bg-lin pt-8 md:px-8 md:first:pl-0">
                <h3 className="display text-[28px]">{t}</h3>
                <p className="mt-4 max-w-sm text-[15px] text-encre/70">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
