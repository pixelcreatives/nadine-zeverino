/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: 'https://www.nadinezeverino.com',
  generateRobotsTxt: false,
  generateIndexSitemap: false,
  changefreq: 'monthly',
  priority: 0.8,
  exclude: ['/api/*', '/admin/*'],
};
