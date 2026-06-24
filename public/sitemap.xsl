<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
  xmlns:sitemap="http://www.sitemaps.org/schemas/sitemap/0.9">
  <xsl:output method="html" encoding="UTF-8" />
  <xsl:template match="/">
    <html lang="zh-CN">
      <head>
        <meta charset="UTF-8" />
        <title>站点地图 - 星枕AI学习笔记</title>
        <style>
          :root {
            color-scheme: light;
            --bg: #f3f1eb;
            --text: #1d211c;
            --muted: #646a5d;
            --line: #d6d1c4;
            --accent: #254c3f;
          }
          body {
            margin: 0;
            padding: 48px 20px;
            background: var(--bg);
            color: var(--text);
            font-family: "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
            line-height: 1.7;
          }
          main {
            max-width: 920px;
            margin: 0 auto;
          }
          h1 {
            margin: 0 0 8px;
            font-family: "Songti SC", "Noto Serif CJK SC", Georgia, serif;
            font-size: clamp(34px, 6vw, 60px);
            line-height: 1.08;
          }
          p {
            margin: 0 0 28px;
            color: var(--muted);
          }
          table {
            width: 100%;
            border-collapse: collapse;
            background: rgba(255, 255, 255, 0.58);
          }
          th,
          td {
            padding: 13px 16px;
            border-top: 1px solid var(--line);
            text-align: left;
          }
          th {
            color: var(--muted);
            font-size: 13px;
            letter-spacing: 0.04em;
            text-transform: uppercase;
          }
          a {
            color: var(--accent);
            text-decoration: none;
            word-break: break-all;
          }
          a:hover {
            text-decoration: underline;
            text-underline-offset: 4px;
          }
        </style>
      </head>
      <body>
        <main>
          <h1>站点地图</h1>
          <p>这是给搜索引擎读取的 sitemap.xml，同时提供一层样式方便人工检查。</p>
          <table>
            <thead>
              <tr>
                <th>URL</th>
              </tr>
            </thead>
            <tbody>
              <xsl:for-each select="sitemap:urlset/sitemap:url">
                <tr>
                  <td>
                    <a>
                      <xsl:attribute name="href"><xsl:value-of select="sitemap:loc" /></xsl:attribute>
                      <xsl:value-of select="sitemap:loc" />
                    </a>
                  </td>
                </tr>
              </xsl:for-each>
            </tbody>
          </table>
        </main>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
