import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { posts, siteConfig, weeklyIssues } from '@/data/site';

/**
 * 生成 RSS 订阅源。
 *
 * @param context Astro API 上下文，构建时提供站点地址。
 * @returns RSS XML 响应；当站点地址未配置时使用 siteConfig.url 兜底。
 */
export function GET(context: APIContext) {
  const articles = posts.map((post) => ({
    title: post.title,
    pubDate: new Date(post.date),
    description: post.summary,
    link: `/articles/${post.slug}/`,
  }));

  const weekly = weeklyIssues.map((issue) => ({
    title: `#${issue.issue} ${issue.title}`,
    pubDate: new Date(issue.date),
    description: issue.summary,
    link: `/weekly/${issue.slug}/`,
  }));

  return rss({
    title: siteConfig.title,
    description: siteConfig.description,
    site: context.site?.toString() ?? siteConfig.url,
    items: [...weekly, ...articles],
  });
}
