import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { CATEGORY_ORDER } from '@/data/product-categories';
import { categoryPageCount, categoryPageProducts } from '@/data/product-pagination';

export async function getCategoryPageProps(locale, categorySlug, page = 1) {
  if (!CATEGORY_ORDER.includes(categorySlug)) return { notFound: true };
  const totalPages = categoryPageCount(categorySlug);
  if (!Number.isInteger(page) || page < 1 || page > totalPages) return { notFound: true };

  return {
    props: {
      categorySlug,
      page,
      totalPages,
      products: categoryPageProducts(categorySlug, page),
      ...(await serverSideTranslations(locale, ['common', 'product-list'])),
    },
  };
}
