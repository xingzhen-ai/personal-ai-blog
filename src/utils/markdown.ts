/**
 * 去掉 Markdown 正文开头与页面标题重复的一级标题。
 *
 * @param markdown 原始 Markdown 文本。
 * @param title 页面已经渲染的文章标题。
 * @returns 去除重复标题后的 Markdown；不匹配时返回原文。
 */
export function stripLeadingMarkdownTitle(markdown: string, title: string): string {
  const normalized = markdown.replace(/\r\n/g, '\n').trimStart();
  const heading = `# ${title}`;

  if (!normalized.startsWith(heading)) {
    return markdown;
  }

  return normalized.slice(heading.length).replace(/^\n+/, '');
}

/**
 * 将受信任的站内 Markdown 转成文章页 HTML。
 *
 * @param markdown 站内 Markdown 正文，支持标题、段落、列表、引用、代码块和简单表格。
 * @returns 可用于 Astro set:html 的 HTML 字符串。
 * @throws 当输入不是字符串时抛出 TypeError，避免构建阶段吞掉内容源错误。
 */
export function renderMarkdownToHtml(markdown: string): string {
  if (typeof markdown !== 'string') {
    throw new TypeError('Markdown 内容必须是字符串。');
  }

  const lines = markdown.replace(/\r\n/g, '\n').split('\n');
  const html: string[] = [];
  let index = 0;

  while (index < lines.length) {
    const line = lines[index];

    if (line.trim() === '') {
      index += 1;
      continue;
    }

    const fence = line.match(/^```(\w+)?\s*$/);
    if (fence) {
      const language = fence[1] ? ` language-${escapeHtml(fence[1])}` : '';
      const codeLines: string[] = [];
      index += 1;

      // 代码块必须按原样保留缩进和特殊字符，否则教程里的命令、脚本会被破坏。
      while (index < lines.length && !lines[index].startsWith('```')) {
        codeLines.push(lines[index]);
        index += 1;
      }

      if (index < lines.length) {
        index += 1;
      }

      html.push(`<pre><code class="${language.trim()}">${escapeHtml(codeLines.join('\n'))}</code></pre>`);
      continue;
    }

    const heading = line.match(/^(#{2,6})\s+(.+)$/);
    if (heading) {
      const level = heading[1].length;
      html.push(`<h${level}>${renderInlineMarkdown(heading[2])}</h${level}>`);
      index += 1;
      continue;
    }

    if (isTableStart(lines, index)) {
      const tableLines: string[] = [];

      // 表格要一次性消费完整块，避免把配置清单拆成普通段落。
      while (index < lines.length && isTableLine(lines[index])) {
        tableLines.push(lines[index]);
        index += 1;
      }

      html.push(renderTable(tableLines));
      continue;
    }

    if (/^\s*-\s+/.test(line)) {
      const items: string[] = [];

      while (index < lines.length && /^\s*-\s+/.test(lines[index])) {
        items.push(lines[index].replace(/^\s*-\s+/, ''));
        index += 1;
      }

      html.push(`<ul>${items.map((item) => `<li>${renderInlineMarkdown(item)}</li>`).join('')}</ul>`);
      continue;
    }

    if (/^\s*\d+\.\s+/.test(line)) {
      const items: string[] = [];

      while (index < lines.length && /^\s*\d+\.\s+/.test(lines[index])) {
        items.push(lines[index].replace(/^\s*\d+\.\s+/, ''));
        index += 1;
      }

      html.push(`<ol>${items.map((item) => `<li>${renderInlineMarkdown(item)}</li>`).join('')}</ol>`);
      continue;
    }

    if (/^>\s?/.test(line)) {
      const quoteLines: string[] = [];

      while (index < lines.length && /^>\s?/.test(lines[index])) {
        quoteLines.push(lines[index].replace(/^>\s?/, ''));
        index += 1;
      }

      html.push(`<blockquote>${quoteLines.map((quote) => `<p>${renderInlineMarkdown(quote)}</p>`).join('')}</blockquote>`);
      continue;
    }

    const paragraphLines: string[] = [];

    while (index < lines.length && lines[index].trim() !== '' && !isBlockBoundary(lines, index)) {
      paragraphLines.push(lines[index]);
      index += 1;
    }

    html.push(`<p>${renderInlineMarkdown(paragraphLines.join(' '))}</p>`);
  }

  return html.join('\n');
}

function isBlockBoundary(lines: string[], index: number): boolean {
  const line = lines[index];
  return (
    /^```(\w+)?\s*$/.test(line) ||
    /^(#{2,6})\s+/.test(line) ||
    /^\s*-\s+/.test(line) ||
    /^\s*\d+\.\s+/.test(line) ||
    /^>\s?/.test(line) ||
    isTableStart(lines, index)
  );
}

function isTableLine(line: string): boolean {
  return /^\|.*\|\s*$/.test(line);
}

function isTableStart(lines: string[], index: number): boolean {
  return isTableLine(lines[index] ?? '') && /^\|\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|\s*$/.test(lines[index + 1] ?? '');
}

function renderTable(tableLines: string[]): string {
  const [headerLine, , ...bodyLines] = tableLines;
  const headers = splitTableRow(headerLine);
  const bodyRows = bodyLines.map(splitTableRow);

  const thead = `<thead><tr>${headers.map((cell) => `<th>${renderInlineMarkdown(cell)}</th>`).join('')}</tr></thead>`;
  const tbody = `<tbody>${bodyRows
    .map((row) => `<tr>${row.map((cell) => `<td>${renderInlineMarkdown(cell)}</td>`).join('')}</tr>`)
    .join('')}</tbody>`;

  return `<table>${thead}${tbody}</table>`;
}

function splitTableRow(line: string): string[] {
  return line
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split('|')
    .map((cell) => cell.trim());
}

function renderInlineMarkdown(value: string): string {
  const parts = value.split(/(`[^`]+`)/g);

  return parts
    .map((part) => {
      if (part.startsWith('`') && part.endsWith('`')) {
        return `<code>${escapeHtml(part.slice(1, -1))}</code>`;
      }

      return escapeHtml(part)
        .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
        .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '<a href="$2">$1</a>');
    })
    .join('');
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
