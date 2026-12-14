import { getCategoryPageProps } from '@/lib/product-category-pages';

export { default } from '@/components/ProductCategoryList';

export async function getStaticProps({ locale }) {
  return getCategoryPageProps(locale, 'metal-spinning');
}
