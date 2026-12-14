import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SeoOpenGraph from '@/components/SeoOpenGraph';
import { useTranslation } from 'next-i18next';
import {
  absoluteUrl,
  alternateHrefLangLinks,
  absolutePublicUrl,
  SITE_BASE,
} from '@/lib/i18n-seo';
import {
  PRODUCT_CATEGORIES,
  CATEGORY_ORDER,
  categoryPagePath,
} from '@/data/product-categories';

function Pagination({ categorySlug, page, totalPages, pageLabel }) {
  const { t } = useTranslation('product-list');
  const count = Math.min(5, totalPages);
  const start = Math.max(1, Math.min(page - 2, totalPages - count + 1));
  const button = 'inline-flex min-w-10 min-h-11 items-center justify-center rounded-md border px-2 text-sm';
  const link = `${button} border-gray-300 bg-white text-gray-700 hover:border-blue-600 hover:text-blue-600`;

  return (
    <nav aria-label={pageLabel} className="mt-8 flex flex-wrap items-center justify-center gap-1 sm:gap-2">
      {page > 1 && (
        <Link href={categoryPagePath(categorySlug, page - 1)} rel="prev" className={link} prefetch={false}>
          <ChevronLeft size={18} aria-hidden="true" />
          <span className="sr-only sm:not-sr-only">{t('Previous')}</span>
        </Link>
      )}
      {Array.from({ length: count }, (_, i) => start + i).map((number) =>
        number === page ? (
          <span key={number} aria-current="page" className={`${button} border-blue-600 bg-blue-600 text-white`}>
            {number}
          </span>
        ) : (
          <Link key={number} href={categoryPagePath(categorySlug, number)} className={link} prefetch={false}>
            {number}
          </Link>
        )
      )}
      {page < totalPages && (
        <Link href={categoryPagePath(categorySlug, page + 1)} rel="next" className={link} prefetch={false}>
          <span className="sr-only sm:not-sr-only">{t('Next')}</span>
          <ChevronRight size={18} aria-hidden="true" />
        </Link>
      )}
    </nav>
  );
}

export default function ProductCategoryList({ categorySlug, products, page, totalPages }) {
  const config = PRODUCT_CATEGORIES[categorySlug];
  const { t, i18n } = useTranslation(['common', 'product-list']);

  const path = categoryPagePath(categorySlug, page);
  const canonicalUrl = absoluteUrl(i18n.language, path);
  const alternates = alternateHrefLangLinks(path);
  const pageLabel = t('page_of', { ns: 'product-list', current: page, total: totalPages });
  const siteName = t('site_name', { ns: 'common' });
  const listTitle = t(config.titleKey, { ns: 'product-list' });
  const listDesc = t(config.descriptionKey, { ns: 'product-list' });
  const title = page === 1 ? listTitle : `${listTitle} – ${pageLabel}`;
  const pageTitle = `${title} | ${siteName}`;
  const ogImage = absolutePublicUrl(config.ogImage);

  const collectionJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: title,
    description: listDesc,
    url: canonicalUrl,
    isPartOf: { '@type': 'WebSite', name: siteName, url: SITE_BASE },
  };

  return (
    <>
      <Head>
        <title>{pageTitle}</title>
        <meta name="description" content={listDesc} />
        <link rel="canonical" href={canonicalUrl} />
        {alternates.map(({ hrefLang, href }) => (
          <link key={hrefLang} rel="alternate" hrefLang={hrefLang} href={href} />
        ))}
        <SeoOpenGraph
          url={canonicalUrl}
          title={pageTitle}
          description={listDesc}
          image={ogImage}
          locale={i18n.language}
          siteName={siteName}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }}
        />
      </Head>
      <Header />
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3 text-center">
            {t(config.h1Key, { ns: 'product-list' })}
          </h1>
          <p className="text-center text-gray-600 mb-4 max-w-3xl mx-auto text-sm md:text-base leading-relaxed">
            {t(config.introKey, { ns: 'product-list' })}
          </p>
          <p className="text-center text-gray-600 mb-6 max-w-3xl mx-auto text-sm md:text-base leading-relaxed">
            {t('custom_note', { ns: 'product-list' })}
          </p>
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            <a
              href="mailto:wendian1989@gmail.com"
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-md bg-blue-600 text-white text-sm md:text-base font-medium hover:bg-blue-700 transition"
            >
              {t('cta_email_drawing', { ns: 'product-list' })}
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-md border border-gray-300 bg-white text-gray-800 text-sm md:text-base font-medium hover:bg-gray-50 transition"
            >
              {t('cta_contact_page', { ns: 'product-list' })}
            </Link>
          </div>

          {/* Tabs: real links → refresh / share / SEO keep the category */}
          <div
            className="flex flex-wrap justify-center gap-2 mb-10"
            role="tablist"
            aria-label={t('product_categories', { ns: 'product-list', defaultValue: 'Product categories' })}
          >
            {CATEGORY_ORDER.map((slug) => {
              const tab = PRODUCT_CATEGORIES[slug];
              const active = slug === categorySlug;
              return (
                <Link
                  key={slug}
                  href={tab.path}
                  role="tab"
                  aria-selected={active}
                  className={`px-5 py-2.5 rounded-md text-sm md:text-base font-medium transition ${
                    active
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-100'
                  }`}
                >
                  {t(tab.tabKey, { ns: 'product-list' })}
                </Link>
              );
            })}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <article
                key={product.product_id}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300"
              >
                <Link href={`/products/${product.product_id}`} prefetch={false}>
                  <div className="relative w-full aspect-square">
                    <Image
                      src={product.thumbnail}
                      alt={t(product.name, { ns: 'product-list' })}
                      fill
                      loading="lazy"
                      className="object-cover"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </div>
                  <div className="p-4">
                    <h2 className="text-lg font-semibold text-gray-900 truncate">
                      {t(product.name, { ns: 'product-list' })}
                    </h2>
                  </div>
                </Link>
              </article>
            ))}
          </div>

          {products.length === 0 && (
            <p className="text-center text-gray-600 mt-8">
              {t('no_products', { ns: 'product-list', defaultValue: 'No products found in this category.' })}
            </p>
          )}
          {totalPages > 1 && (
            <Pagination categorySlug={categorySlug} page={page} totalPages={totalPages} pageLabel={pageLabel} />
          )}
        </div>
      </div>
      <Footer />
    </>
  );
}
