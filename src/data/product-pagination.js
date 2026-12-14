import { PRODUCT_CATEGORIES } from './product-categories';
import productListData from './product-list-data';

const PER_PAGE = 12;

// Keep the full catalog out of the gallery's browser bundle.
function productsFor(slug) {
  return productListData[PRODUCT_CATEGORIES[slug].dataKey];
}

export function categoryPageCount(slug) {
  return Math.max(1, Math.ceil(productsFor(slug).length / PER_PAGE));
}

export function categoryPageProducts(slug, page) {
  const start = (page - 1) * PER_PAGE;
  return productsFor(slug)
    .slice(start, start + PER_PAGE)
    .map(({ product_id, name, images }) => ({
      product_id,
      name,
      thumbnail: images[5] || images[0],
    }));
}
