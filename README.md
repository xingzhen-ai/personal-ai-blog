# AI 程序员的工作流笔记

这是一个面向 Cloudflare Pages 的 Astro 静态博客。博客定位：

> AI 程序员 & Vibe 编码者 | 构建 Agent、系统提示与高效流程 | 热爱设计、编码，将想法转化为影响力

站点参考内容型博客的信息架构，但文章、文案、合集和视觉表达均为原创方向。

## 本地命令

```bash
npm install
npm run dev
npm run build
npm run preview
```

## 内容位置

当前第一版使用 `src/data/site.ts` 作为内容真源：

- `posts`：长文章。
- `weeklyIssues`：周报。
- `tips`：小贴士。
- `collections`：精选合集。

新增内容时先维护这个文件。等文章量变大后，可以再迁移到 Astro Content Collections。

## 页面结构

- `/`：首页。
- `/articles/`：文章列表。
- `/weekly/`：周报列表。
- `/tips/`：小贴士列表。
- `/collections/`：合集列表。
- `/about/`：关于页面。
- `/rss.xml`：RSS 订阅。
- `/sitemap.xml`：站点地图。

## Cloudflare Pages 部署

1. 将当前目录推送到 GitHub 仓库。
2. 打开 Cloudflare Dashboard。
3. 进入 **Workers and Pages**。
4. 创建 Pages 项目并连接 GitHub 仓库。
5. 使用以下构建配置：

```text
Framework preset: Astro
Build command: npm run build
Output directory: dist
```

部署完成后会得到免费的 `*.pages.dev` 子域名。

## 后续 AdSense 准备

第一版不接 AdSense。后续建议先完成：

- 绑定正式一级域名。
- 准备足够原创文章。
- 增加隐私政策、联系方式和作者说明。
- 保持内容原创，不采集、不洗稿。
