import { NextResponse } from 'next/server';
import { categoryPagePath } from '@/data/product-categories';
import { categoryPageCount } from '@/data/product-pagination';

// Redirect legacy gallery links without forwarding ?page= to the new URL.
export function middleware(request) {
  const url = request.nextUrl.clone();
  const slug = url.pathname.split('/')[2];
  const requested = Number(url.searchParams.get('page'));
  const page = Number.isInteger(requested) && requested > 1
    ? Math.min(requested, categoryPageCount(slug))
    : 1;

  url.pathname = categoryPagePath(slug, page);
  url.searchParams.delete('page');
  return NextResponse.redirect(url, 308);
}

export const config = {
  matcher: [
    {
      source: '/products/:category(deep-drawing|metal-spinning)',
      has: [{ type: 'query', key: 'page' }],
    },
    '/products/:category(deep-drawing|metal-spinning)/page/1',
  ],
};
