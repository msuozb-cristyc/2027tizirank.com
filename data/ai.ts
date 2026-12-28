import type { AITopicItem, AIToolRecord } from '../src/types'

export const AI_TOPICS: AITopicItem[] = [
  {
    slug: 'chatgpt',
    name: 'ChatGPT 使用指南',
    category: 'model',
    summary: '涵盖账号注册环境、常见访问限制排查、分流规则配置与桌面/移动端实用技巧。',
    officialUrl: 'https://chatgpt.com/',
    url: '/ai/chatgpt/',
    tag: 'OpenAI'
  },
  {
    slug: 'claude',
    name: 'Claude 使用指南',
    category: 'model',
    summary: '梳理 Anthropic Claude 的地区可用性、风控注意事项、长上下文编程协作与网络优化建议。',
    officialUrl: 'https://claude.ai/',
    url: '/ai/claude/',
    tag: 'Anthropic'
  },
  {
    slug: 'gemini',
    name: 'Gemini 使用指南',
    category: 'model',
    summary: '介绍 Google Gemini 网页版、Google Workspace 集成与不同出口地区下的访问策略。',
    officialUrl: 'https://gemini.google.com/',
    url: '/ai/gemini/',
    tag: 'Google'
  },
  {
    slug: 'tools',
    name: '36 款 AI 工具导航',
    category: 'tools',
    summary: '按对话大模型、AI 编程开发、图像视频与音频效率整理的 36 款主流 AI 工具官方入口与网络要点。',
    url: '/ai/tools/',
    tag: '工具大全'
  },
  {
    slug: 'tutorials',
    name: 'AI 客户端与分流教程',
    category: 'tutorial',
    summary: '教你在 Clash Verge Rev 与移动端客户端中为 AI 域名配置稳定专属策略组。',
    url: '/ai/tutorials/',
    tag: '实战教程'
  },
  {
    slug: 'troubleshooting',
    name: 'AI 网络故障排查',
    category: 'troubleshooting',
    summary: '系统定位 Access Denied、地区不可用、人机验证循环与 WebSocket 断连等常见网络异常。',
    url: '/ai/troubleshooting/',
    tag: '故障诊断'
  },
  {
    slug: 'security',
    name: 'AI 使用安全与隐私',
    category: 'security',
    summary: '涵盖账号风控预防、共享 IP 风险、API Key 保护与敏感数据脱敏基础规范。',
    url: '/ai/security/',
    tag: '安全规范'
  }
]

/**
 * 36 款主流 AI 工具与服务清单
 * 所有 Logo 均本地化托管于 /images/ai/*.svg，所有外部链接均为各 AI 服务真实官网地址。
 */
export const AI_TOOLS: AIToolRecord[] = [
  // AI 对话与大模型 (11)
  { id: 'chatgpt', name: 'ChatGPT', category: 'chat', categoryLabel: 'AI 对话与大模型', logo: '/images/ai/chatgpt.svg', officialUrl: 'https://chatgpt.com/', entryNote: 'Web / iOS(外区) / Android / 桌面端', networkTip: '需美/日/新/台节点（避开香港出口）', guideUrl: '/ai/chatgpt/' },
  { id: 'claude', name: 'Claude', category: 'chat', categoryLabel: 'AI 对话与大模型', logo: '/images/ai/claude.svg', officialUrl: 'https://claude.ai/', entryNote: 'Web / iOS(外区) / Android / 桌面端', networkTip: '风控较严，建议固定单一支持地区出口', guideUrl: '/ai/claude/' },
  { id: 'gemini', name: 'Gemini', category: 'chat', categoryLabel: 'AI 对话与大模型', logo: '/images/ai/gemini.svg', officialUrl: 'https://gemini.google.com/', entryNote: 'Web / Android / Google App', networkTip: '需美/日/新/台节点（避开香港出口）', guideUrl: '/ai/gemini/' },
  { id: 'deepseek', name: 'DeepSeek', category: 'chat', categoryLabel: 'AI 对话与大模型', logo: '/images/ai/deepseek.svg', officialUrl: 'https://chat.deepseek.com/', entryNote: 'Web / iOS / Android', networkTip: '国内直连可用，跨境调用 API 按需分流', guideUrl: '/ai/troubleshooting/' },
  { id: 'grok', name: 'Grok', category: 'chat', categoryLabel: 'AI 对话与大模型', logo: '/images/ai/grok.svg', officialUrl: 'https://grok.com/', entryNote: 'Web / X App / iOS(外区)', networkTip: '需常规海外节点配合 X 账号访问', guideUrl: '/ai/troubleshooting/' },
  { id: 'qwen', name: 'Qwen (通义千问)', category: 'chat', categoryLabel: 'AI 对话与大模型', logo: '/images/ai/qwen.svg', officialUrl: 'https://chat.qwen.ai/', entryNote: 'Web / 客户端 / 开源权重', networkTip: '开源模型下载可走代理加速 HuggingFace', guideUrl: '/ai/tutorials/' },
  { id: 'kimi', name: 'Kimi', category: 'chat', categoryLabel: 'AI 对话与大模型', logo: '/images/ai/kimi.svg', officialUrl: 'https://kimi.moonshot.cn/', entryNote: 'Web / iOS / Android', networkTip: '国内直连，建议保留在规则模式直连名单内', guideUrl: '/ai/tutorials/' },
  { id: 'perplexity', name: 'Perplexity', category: 'chat', categoryLabel: 'AI 对话与大模型', logo: '/images/ai/perplexity.svg', officialUrl: 'https://www.perplexity.ai/', entryNote: 'Web / iOS(外区) / Android / macOS', networkTip: '需海外节点，选用纯净出口减少验证弹窗', guideUrl: '/ai/troubleshooting/' },
  { id: 'poe', name: 'Poe', category: 'chat', categoryLabel: 'AI 对话与大模型', logo: '/images/ai/poe.svg', officialUrl: 'https://poe.com/', entryNote: 'Web / 外区 App Store / 桌面端', networkTip: '需海外节点访问，多模型聚合入口', guideUrl: '/ai/tutorials/' },
  { id: 'manus', name: 'Manus', category: 'chat', categoryLabel: 'AI 对话与大模型', logo: '/images/ai/manus.svg', officialUrl: 'https://manus.im/', entryNote: 'Web 端自主任务工作台', networkTip: '长任务执行需低丢包稳定海外线路', guideUrl: '/ai/troubleshooting/' },
  { id: 'genspark', name: 'Genspark', category: 'chat', categoryLabel: 'AI 对话与大模型', logo: '/images/ai/genspark.svg', officialUrl: 'https://www.genspark.ai/', entryNote: 'Web 端 AI 搜索与工作台', networkTip: '需海外节点，避免频繁切换出口 IP', guideUrl: '/ai/troubleshooting/' },

  // AI 编程与开发 (11)
  { id: 'claude-code', name: 'Claude Code', category: 'coding', categoryLabel: 'AI 编程与开发', logo: '/images/ai/claude-code.svg', officialUrl: 'https://docs.anthropic.com/en/docs/claude-code', entryNote: 'npm CLI (@anthropic-ai/claude-code)', networkTip: '终端需开启 TUN 模式或配置 HTTP_PROXY', guideUrl: '/ai/claude/' },
  { id: 'openai-codex', name: 'OpenAI Codex CLI', category: 'coding', categoryLabel: 'AI 编程与开发', logo: '/images/ai/openai-codex.svg', officialUrl: 'https://github.com/openai/codex', entryNote: 'npm CLI (@openai/codex)', networkTip: '终端需走支持 OpenAI 的固定节点', guideUrl: '/ai/chatgpt/' },
  { id: 'gemini-cli', name: 'Gemini CLI', category: 'coding', categoryLabel: 'AI 编程与开发', logo: '/images/ai/gemini-cli.svg', officialUrl: 'https://github.com/google-gemini/gemini-cli', entryNote: 'npm CLI (@google/gemini-cli)', networkTip: '需美/日/新支持地区节点与终端代理', guideUrl: '/ai/gemini/' },
  { id: 'cursor', name: 'Cursor', category: 'coding', categoryLabel: 'AI 编程与开发', logo: '/images/ai/cursor.svg', officialUrl: 'https://www.cursor.com/', entryNote: 'Windows / macOS / Linux 桌面客户端', networkTip: '安装与扩展同步建议开启 TUN 模式', guideUrl: '/clients/clash-verge-rev/' },
  { id: 'windsurf', name: 'Windsurf', category: 'coding', categoryLabel: 'AI 编程与开发', logo: '/images/ai/windsurf.svg', officialUrl: 'https://windsurf.com/', entryNote: 'Windows / macOS / Linux 桌面客户端', networkTip: '代码补全与长对话需低延迟稳定代理', guideUrl: '/clients/clash-verge-rev/' },
  { id: 'github-copilot', name: 'GitHub Copilot', category: 'coding', categoryLabel: 'AI 编程与开发', logo: '/images/ai/github-copilot.svg', officialUrl: 'https://github.com/features/copilot', entryNote: 'VS Code / JetBrains 插件市场', networkTip: '需保证 GitHub API 与 Copilot 域名走代理', guideUrl: '/ai/tutorials/' },
  { id: 'antigravity', name: 'Antigravity', category: 'coding', categoryLabel: 'AI 编程与开发', logo: '/images/ai/antigravity.svg', officialUrl: 'https://antigravity.google/', entryNote: '桌面 AI IDE 客户端', networkTip: '建议开启 TUN 模式确保后台进程连通', guideUrl: '/clients/clash-verge-rev/' },
  { id: 'cline', name: 'Cline', category: 'coding', categoryLabel: 'AI 编程与开发', logo: '/images/ai/cline.svg', officialUrl: 'https://cline.bot/', entryNote: 'VS Code 开源 AI 编程扩展', networkTip: '插件安装与模型 API 请求均依赖代理', guideUrl: '/ai/tutorials/' },
  { id: 'roo-code', name: 'Roo Code', category: 'coding', categoryLabel: 'AI 编程与开发', logo: '/images/ai/roo-code.svg', officialUrl: 'https://roocode.com/', entryNote: 'VS Code 开源自主代理扩展', networkTip: '支持自定义 API 端点与终端代理', guideUrl: '/ai/tutorials/' },
  { id: 'opencode', name: 'OpenCode', category: 'coding', categoryLabel: 'AI 编程与开发', logo: '/images/ai/opencode.svg', officialUrl: 'https://opencode.ai/', entryNote: '终端 CLI / GitHub Release', networkTip: 'GitHub 拉取与模型调用需终端代理', guideUrl: '/ai/tutorials/' },
  { id: 'aider', name: 'Aider', category: 'coding', categoryLabel: 'AI 编程与开发', logo: '/images/ai/aider.svg', officialUrl: 'https://aider.chat/', entryNote: 'pip / uv Python 命令行工具', networkTip: '需配置 pip 代理或开启桌面 TUN 模式', guideUrl: '/clients/clash-verge-rev/' },

  // AI 图像与视频 (9)
  { id: 'midjourney', name: 'Midjourney', category: 'media', categoryLabel: 'AI 图像与视频', logo: '/images/ai/midjourney.svg', officialUrl: 'https://www.midjourney.com/', entryNote: 'Web / Discord 客户端', networkTip: '高清大图加载与 Discord 通信需稳定海外节点', guideUrl: '/ai/troubleshooting/' },
  { id: 'dalle', name: 'DALL·E', category: 'media', categoryLabel: 'AI 图像与视频', logo: '/images/ai/dalle.svg', officialUrl: 'https://openai.com/index/dall-e-3/', entryNote: '集成于 ChatGPT / OpenAI API', networkTip: '同 ChatGPT 支持地区与出口要求', guideUrl: '/ai/chatgpt/' },
  { id: 'sora', name: 'Sora', category: 'media', categoryLabel: 'AI 图像与视频', logo: '/images/ai/sora.svg', officialUrl: 'https://sora.chatgpt.com/', entryNote: 'Web / iOS(美区)', networkTip: '高清视频生成预览对带宽与专线稳定性要求较高', guideUrl: '/ai/chatgpt/' },
  { id: 'ideogram', name: 'Ideogram', category: 'media', categoryLabel: 'AI 图像与视频', logo: '/images/ai/ideogram.svg', officialUrl: 'https://ideogram.ai/', entryNote: 'Web 端文字排版与图像生成', networkTip: '需海外节点，保持浏览器登录态稳定', guideUrl: '/ai/troubleshooting/' },
  { id: 'krea', name: 'Krea AI', category: 'media', categoryLabel: 'AI 图像与视频', logo: '/images/ai/krea.svg', officialUrl: 'https://www.krea.ai/', entryNote: 'Web 实时画布与图像增强', networkTip: '实时渲染依赖 WebSocket 低延迟线路', guideUrl: '/ai/troubleshooting/' },
  { id: 'runway', name: 'Runway', category: 'media', categoryLabel: 'AI 图像与视频', logo: '/images/ai/runway.svg', officialUrl: 'https://runwayml.com/', entryNote: 'Web / iOS(外区)', networkTip: '视频素材上传下载建议选用 IPLC/IEPL 专线', guideUrl: '/rankings/dedicated/' },
  { id: 'kling', name: '可灵 (Kling AI)', category: 'media', categoryLabel: 'AI 图像与视频', logo: '/images/ai/kling.svg', officialUrl: 'https://klingai.com/', entryNote: 'Web / 移动端 App', networkTip: '国内版直连，国际版需常规海外节点', guideUrl: '/ai/tutorials/' },
  { id: 'pika', name: 'Pika', category: 'media', categoryLabel: 'AI 图像与视频', logo: '/images/ai/pika.svg', officialUrl: 'https://pika.art/', entryNote: 'Web 端视频生成工具', networkTip: '需海外节点访问与素材导出', guideUrl: '/ai/troubleshooting/' },
  { id: 'novelai', name: 'NovelAI', category: 'media', categoryLabel: 'AI 图像与视频', logo: '/images/ai/novelai.svg', officialUrl: 'https://novelai.net/', entryNote: 'Web 端二次元图像与写作', networkTip: '需海外节点与稳定图片 CDN 加载', guideUrl: '/ai/troubleshooting/' },

  // AI 音频与效率 (5)
  { id: 'suno', name: 'Suno', category: 'audio', categoryLabel: 'AI 音频与效率', logo: '/images/ai/suno.svg', officialUrl: 'https://suno.com/', entryNote: 'Web / iOS(外区)', networkTip: '需海外节点，音频试听与导出需稳定线路', guideUrl: '/ai/troubleshooting/' },
  { id: 'elevenlabs', name: 'ElevenLabs', category: 'audio', categoryLabel: 'AI 音频与效率', logo: '/images/ai/elevenlabs.svg', officialUrl: 'https://elevenlabs.io/', entryNote: 'Web / iOS / Android', networkTip: '对共享机房 IP 较敏感，避免频繁切节点', guideUrl: '/ai/troubleshooting/' },
  { id: 'notion-ai', name: 'Notion AI', category: 'audio', categoryLabel: 'AI 音频与效率', logo: '/images/ai/notion-ai.svg', officialUrl: 'https://www.notion.so/product/ai', entryNote: 'Web / Windows / macOS / 移动端', networkTip: '桌面端同步与 AI 补全建议走代理规则', guideUrl: '/ai/tutorials/' },
  { id: 'photoroom', name: 'Photoroom', category: 'audio', categoryLabel: 'AI 音频与效率', logo: '/images/ai/photoroom.svg', officialUrl: 'https://www.photoroom.com/', entryNote: 'Web / iOS(外区) / Android', networkTip: '移动端需外区应用商店获取安装包', guideUrl: '/ai/tutorials/' },
  { id: 'magnific-ai', name: 'Magnific AI', category: 'audio', categoryLabel: 'AI 音频与效率', logo: '/images/ai/magnific-ai.svg', officialUrl: 'https://magnific.ai/', entryNote: 'Web 端高清画质放大', networkTip: '大图上传下载依赖高带宽海外出口', guideUrl: '/rankings/speed/' }
]
