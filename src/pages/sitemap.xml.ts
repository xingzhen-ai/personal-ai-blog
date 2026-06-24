import type { APIContext } from 'astro';
import { collections, posts, tips, toAbsoluteUrl, weeklyIssues } from '@/data/site';

/**
 * 生成站点地图。
 *
 * @param _context Astro API 上下文；当前站点使用本地配置生成 URL。
 * @returns sitemap XML 响应；内容为空时仍返回基础页面，避免搜索引擎访问失败。
 */
export function GET(_context: APIContext) {
  const staticRoutes = ['/', '/articles/', '/weekly/', '/tips/', '/collections/', '/about/'];
  const articleRoutes = posts.map((post) => `/articles/${post.slug}/`);
  const weeklyRoutes = weeklyIssues.map((issue) => `/weekly/${issue.slug}/`);
  const tipRoutes = tips.map((tip) => `/tips/${tip.slug}/`);
  const collectionRoutes = collections.map((collection) => `/collections/${collection.slug}/`);
  const routes = [...staticRoutes, ...articleRoutes, ...weeklyRoutes, ...tipRoutes, ...collectionRoutes];

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<?xml-stylesheet type="text/xsl" href="/sitemap.xsl"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map((route) => `  <url><loc>${toAbsoluteUrl(route)}</loc></url>`).join('\n')}
</urlset>`;

  return new Response(body, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
}
