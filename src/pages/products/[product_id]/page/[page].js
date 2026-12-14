import { CATEGORY_ORDER } from '@/data/product-categories';
import { categoryPageCount } from '@/data/product-pagination';
import { getCategoryPageProps } from '@/lib/product-category-pages';

export { default } from '@/components/ProductCategoryList';

export function getStaticPaths({ locales }) {
  const paths = [];
  // Next.js requires the same parameter name as the sibling [product_id].js.
  // Here this segment is a category slug, and its first page has a fixed route.
  for (const slug of CATEGORY_ORDER) {
    const total = categoryPageCount(slug);
    for (let page = 2; page <= total; page++) {
      for (const locale of locales) {
        paths.push({ params: { product_id: slug, page: String(page) }, locale });
      }
    }
  }
  return { paths, fallback: false };
}

export async function getStaticProps({ locale, params }) {
  return getCategoryPageProps(locale, params.product_id, Number(params.page));
}
