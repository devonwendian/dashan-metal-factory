/**
 * After deploy: submit https://dsmetalstamping.com/sitemap.xml in
 * Google Search Console (https://search.google.com/search-console) and
 * Bing Webmaster Tools (https://www.bing.com/webmasters).
 */
const { locales, defaultLocale } = require('./locales.json');

module.exports = {
  siteUrl: 'https://dsmetalstamping.com', // 替换为你的域名
  generateRobotsTxt: true, // 自动生成 robots.txt
  // /products 各语言入口均为 308 跳转，只排除入口，保留分类、分页和详情页。
  exclude: locales.map((locale) => locale === defaultLocale ? '/products' : `/${locale}/products`),
  // 没有可靠的逐页修改时间时，省略 lastmod，避免把构建时间当成内容更新时间。
  autoLastmod: false,
  sitemapSize: 7000, // 每个 sitemap 文件的最大 URL 数
  changefreq: 'weekly', // 更新频率，可选：always, hourly, daily, weekly, monthly, yearly, never
  priority: 1, // 默认优先级
  i18n: {
    defaultLocale,
    locales,
  },
  transform: async (config, path) => {
    let changefreq = 'monthly';
    let priority = 0.7; // 默认优先级

    const localePrefixes = locales.filter((l) => l !== defaultLocale).join('|');
    const homeRe = new RegExp(`^\\/(${localePrefixes})?$`);

    // 首页
    if (path === '/' || homeRe.test(path)) {
      changefreq = 'weekly';
      priority = 1.0; // 最高优先级
    }
    // 产品页面
    else if (path.includes('/products') || path.includes('/knowledge')) {
      changefreq = 'weekly';
      priority = 0.9; // 中等优先级
    }
    // 关于我们、联系我们页面
    else if (path.includes('/about') || path.includes('/contact')) {
      changefreq = 'weekly';
      priority = 0.7; // 较低优先级
    }

    return {
      loc: path,
      changefreq,
      priority,
    };
  },
};