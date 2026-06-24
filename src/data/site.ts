export type NavItem = {
  label: string;
  href: string;
};

export type Collection = {
  slug: string;
  title: string;
  description: string;
  tags: string[];
};

export type Post = {
  slug: string;
  title: string;
  date: string;
  author: string;
  summary: string;
  image?: string;
  imageAlt?: string;
  tags: string[];
  collection: string;
  body: string[];
};

export type WeeklyIssue = {
  slug: string;
  issue: number;
  title: string;
  date: string;
  summary: string;
  body: string[];
};

export type Tip = {
  slug: string;
  title: string;
  date: string;
  tags: string[];
  body: string[];
};

/**
 * 站点基础信息会被页面标题、RSS、页脚和 SEO 元信息复用。
 * 修改名称或描述时，需要同步考虑导航、订阅源和搜索结果展示。
 */
export const siteConfig = {
  title: '星枕AI学习笔记',
  description: '记录 AI 编程、Agent 工作流、系统提示、设计转代码和个人知识系统的真实实践。',
  author: 'Zx',
  url: 'https://personal-ai-blog.pages.dev',
  githubUrl: 'https://github.com/xingzhen-ai',
  defaultSocialImage: '/images/og-default.jpg',
  positioning: '构建 Agent、系统提示与高效流程，将想法转化为可以运行、可以复用的作品。',
};

export const navItems: NavItem[] = [
  { label: '首页', href: '/' },
  { label: '文章', href: '/articles/' },
  { label: '周报', href: '/weekly/' },
  { label: '小贴士', href: '/tips/' },
  { label: '合集', href: '/collections/' },
  { label: '关于', href: '/about/' },
];

export const collections: Collection[] = [
  {
    slug: 'agent-building',
    title: 'Agent 构建实践',
    description: '记录从任务拆解、工具调用到验证闭环的 Agent 构建方法。',
    tags: ['Agent', '工具调用', '自动化'],
  },
  {
    slug: 'system-prompts',
    title: '系统提示与上下文工程',
    description: '沉淀系统提示、项目记忆、角色边界和上下文压缩经验。',
    tags: ['Prompt', 'Context', 'Memory'],
  },
  {
    slug: 'vibe-coding',
    title: 'Vibe Coding 工作流',
    description: '把模糊想法推进成可运行作品的节奏、工具和协作方式。',
    tags: ['Vibe Coding', '原型', '迭代'],
  },
  {
    slug: 'ai-debugging',
    title: 'AI 辅助开发与调试',
    description: '从报错、日志、链路追踪中找到真实原因，而不是停在猜测。',
    tags: ['Debug', '测试', '工程质量'],
  },
  {
    slug: 'design-to-code',
    title: '设计、编码与产品化',
    description: '关注界面、交互、内容表达如何一起服务真实用户。',
    tags: ['Design', 'Product', 'Frontend'],
  },
  {
    slug: 'knowledge-system',
    title: '高效流程与个人知识系统',
    description: '整理长期可复用的写作、学习、自动化和知识管理流程。',
    tags: ['Workflow', 'Knowledge', 'Ops'],
  },
];

export const posts: Post[] = [
  {
    slug: 'local-proxy-codex-claude-chrome',
    title: '不开系统代理和 TUN，单独让 Codex、Claude Code、Chrome 走代理',
    date: '2026-06-23',
    author: 'Zx',
    summary: '通过本机代理端口、Codex 启动参数、Claude Code 临时环境变量和 Chrome ZeroOmega，实现 AI 工具局部代理，避免系统代理和 TUN 接管全局网络。',
    image: '/images/articles/local-proxy-cover.png',
    imageAlt: '局部代理工作流封面图，展示 Codex、Claude Code 和 Chrome 分别接入本机代理端口。',
    tags: ['代理', 'Codex', 'Claude Code', 'Chrome'],
    collection: 'knowledge-system',
    body: [
      'Clash Verge 只提供本机代理端口，不打开系统代理，不打开 TUN；需要代理的应用自己指定代理。',
    ],
  },
  {
    slug: 'agent-workflow-first-principles',
    title: '一个 Agent 工作流最先应该被设计的不是工具',
    date: '2026-06-23',
    author: 'Zx',
    summary: '先确定任务边界、反馈信号和失败处理，再决定接哪些工具，Agent 才不会变成一串脆弱的自动点击。',
    tags: ['Agent', '工作流', '系统设计'],
    collection: 'agent-building',
    body: [
      '我更愿意把 Agent 看成一个有边界的执行系统，而不是一个会说话的插件集合。真正决定它是否可靠的，通常不是工具数量，而是任务什么时候开始、什么时候停止、失败时如何回到可验证状态。',
      '第一步是写清楚任务边界。一个负责代码审查的 Agent 不应该顺手改代码；一个负责部署的 Agent 不应该在没有验证结果时继续发布。边界越清楚，自动化越有力量。',
      '第二步是定义反馈信号。测试、构建、截图、日志、用户确认都可以成为反馈，但它们的可信度不同。好的工作流会把高可信反馈放在关键节点，而不是把所有判断交给模型自信。',
    ],
  },
  {
    slug: 'system-prompt-as-operating-manual',
    title: '系统提示不是咒语，而是团队操作手册',
    date: '2026-06-20',
    author: 'Zx',
    summary: '稳定的系统提示应该描述职责、边界、判断标准和升级路径，而不是堆满形容词。',
    tags: ['Prompt', '上下文工程', '协作'],
    collection: 'system-prompts',
    body: [
      '很多提示词失败，不是因为措辞不够神秘，而是因为它没有告诉模型如何做判断。一个好的系统提示更像操作手册：遇到输入时先看什么，遇到冲突时谁优先，遇到不确定时如何收敛。',
      '我会把系统提示拆成四层：角色职责、约束边界、执行流程、验收标准。角色职责决定关注点，约束边界防止越权，执行流程降低随机性，验收标准让输出可以被检查。',
      '提示词不是一次写完的文案，而是一份会被真实任务反复磨损的工程资产。每次失败都应该回到具体规则，判断是缺少信息、规则冲突，还是反馈机制太弱。',
    ],
  },
  {
    slug: 'vibe-coding-from-idea-to-impact',
    title: 'Vibe Coding 的关键不是快，而是保持想法不断落地',
    date: '2026-06-18',
    author: 'Zx',
    summary: 'Vibe Coding 不是放弃工程纪律，而是用更短路径把想法、界面、代码和反馈接起来。',
    tags: ['Vibe Coding', '产品化', '效率'],
    collection: 'vibe-coding',
    body: [
      'Vibe Coding 最吸引我的地方，是它让人从“先准备完整方案”切换到“先让想法获得形状”。这个形状可以是一个页面、一个脚本、一段交互，也可以是一套提示流程。',
      '但快不等于随意。越是依赖 AI 快速生成，越需要清楚知道哪些东西不能松：数据来源、权限边界、错误处理、可回滚路径、用户体验的一致性。',
      '我的实践方式是先建立最小可运行版本，再用真实使用感受推动下一轮修改。每一轮都要留下可复用的经验，而不是只得到一堆临时代码。',
    ],
  },
  {
    slug: 'debugging-with-ai-needs-evidence',
    title: '让 AI 调试时，证据比猜测更重要',
    date: '2026-06-16',
    author: 'Zx',
    summary: '调试不是让模型列可能原因，而是让它不断缩小证据范围，直到定位真实运行链路。',
    tags: ['Debug', 'AI 编程', '验证'],
    collection: 'ai-debugging',
    body: [
      'AI 很擅长生成可能性，也很容易被可能性带偏。调试时，我会把问题拆成三件事：现象是否真实、路径是否真实、假设是否能被验证。',
      '如果只看表面报错，模型很容易给出“看似合理”的修复。更可靠的方式是让它先找调用链、配置入口、运行时数据，再决定哪里需要改。',
      '真正高效的 AI 调试流程不是一次问答，而是一组证据循环：提出假设、找最小证据、验证或推翻、再收窄范围。',
    ],
  },
  {
    slug: 'design-is-a-runtime-constraint',
    title: '设计不是装饰，而是运行时约束',
    date: '2026-06-12',
    author: 'Zx',
    summary: '好的界面设计会限制错误路径，降低理解成本，让复杂系统更容易被普通人使用。',
    tags: ['Design', 'Frontend', '产品思维'],
    collection: 'design-to-code',
    body: [
      '在 AI 生成界面越来越容易之后，设计反而变得更重要。因为代码可以很快铺开，但信息层级、操作路径和视觉节奏如果没有被约束，用户很快就会迷失。',
      '我把设计看成运行时约束：按钮应该暴露什么动作，列表应该优先展示什么信息，空状态应该推动用户去哪里，这些都会影响产品真实表现。',
      '对个人开发者来说，设计能力不是为了做漂亮截图，而是为了更快把想法变成别人愿意使用的东西。',
    ],
  },
];

export const weeklyIssues: WeeklyIssue[] = [
  {
    slug: 'weekly-001-agent-first',
    issue: 1,
    title: '先设计 Agent 的停止条件',
    date: '2026-06-23',
    summary: '这一期记录我对 Agent 工作流、系统提示和 Cloudflare Pages 博客搭建的思考。',
    body: [
      '本周最强烈的感受是：Agent 的能力越强，停止条件越重要。没有停止条件的自动化会不断扩大范围，最后很难判断它到底完成了什么。',
      '我开始把每个流程都写成三段：输入是什么、完成证据是什么、失败时怎么交还给人。这个结构很朴素，但能明显减少“看起来做了很多，其实没有闭环”的情况。',
      '博客也会沿着这个方向记录：少写工具清单，多写真实流程和复盘。',
    ],
  },
  {
    slug: 'weekly-002-context-memory',
    issue: 2,
    title: '上下文不是越多越好',
    date: '2026-06-30',
    summary: '记录如何把项目记忆、提示词和当前任务拆开，减少模型被噪声牵走。',
    body: [
      '当上下文变长时，真正的问题通常不是模型不知道，而是它不知道哪些信息应该优先。项目记忆、用户偏好、当前任务和历史尝试混在一起，会让判断变慢。',
      '我更喜欢把上下文拆成稳定规则、任务事实和临时证据。稳定规则放在系统层，任务事实放在当前说明里，临时证据用完就丢。',
      '这不是为了让提示词更短，而是让每一层信息都有明确用途。',
    ],
  },
];

export const tips: Tip[] = [
  {
    slug: 'prompt-with-failure-mode',
    title: '写提示词时顺手写失败场景',
    date: '2026-06-23',
    tags: ['Prompt', '可靠性'],
    body: [
      '如果一个提示词只描述成功输出，很容易在边界场景失控。更稳的写法是补一句：当信息不足、权限不足或验证失败时，应该停止并说明缺口。',
    ],
  },
  {
    slug: 'keep-one-source-of-truth',
    title: '页面内容先保留一个真源',
    date: '2026-06-22',
    tags: ['架构', '内容管理'],
    body: [
      '静态博客早期不要让首页、列表页和 RSS 各自维护内容。先用一个数据文件作为真源，等内容量上来后再迁移到 Markdown collection。',
    ],
  },
  {
    slug: 'design-before-agent-tools',
    title: '接工具前先画出决策点',
    date: '2026-06-21',
    tags: ['Agent', '工具调用'],
    body: [
      'Agent 工具越多，越需要先写清楚在哪些节点做判断。否则工具只是扩大动作空间，并不会自然提升任务完成率。',
    ],
  },
];

/**
 * 根据合集标识查找合集配置。
 *
 * @param slug 合集的 URL 标识。
 * @returns 匹配的合集；不存在时返回 undefined，调用方应展示 404 或空态。
 */
export function getCollectionBySlug(slug: string): Collection | undefined {
  return collections.find((collection) => collection.slug === slug);
}

/**
 * 获取指定合集下的文章。
 *
 * @param slug 合集的 URL 标识。
 * @returns 属于该合集的文章列表；没有匹配文章时返回空数组。
 */
export function getPostsByCollection(slug: string): Post[] {
  return posts.filter((post) => post.collection === slug);
}

/**
 * 生成绝对地址。
 *
 * @param path 站内路径或完整 URL；站内路径允许传入带或不带开头斜杠的格式。
 * @returns 基于站点配置拼出的完整 URL；传入完整 URL 时原样返回。
 */
export function toAbsoluteUrl(path: string): string {
  if (/^https?:\/\//.test(path)) {
    return path;
  }

  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return `${siteConfig.url}${normalizedPath}`;
}
