/** @type {import("next-sitemap").IConfig} */
module.exports = {
  siteUrl: "https://www.webierstudio.com",
  generateRobotsTxt: false,
  autoLastmod: false,
  exclude: ["/api/*", "/admin/*", "/feed.xml", "/rss.xml"],
  trailingSlash: false,
};
