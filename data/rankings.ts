import type { RankingCategory, RatingDimensionKey } from '../src/types'

export interface MethodologyDimension {
  key: RatingDimensionKey
  label: string
  weight: number
  summary: string
  verificationRule: string
}

export const METHODOLOGY_DIMENSIONS: MethodologyDimension[] = [
  {
    key: 'stability',
    label: '连接稳定性',
    weight: 30,
    summary: '衡量连续多日在线率、断流频率与异常恢复速度。',
    verificationRule: '需具备统一时间窗口下的连续连通性记录，仅凭宣传文案不予赋分。'
  },
  {
    key: 'peakPerformance',
    label: '晚高峰表现',
    weight: 20,
    summary: '聚焦北京时间 20:00–23:30 跨境拥堵时段的丢包与速率保持能力。',
    verificationRule: '须记录测试时段、出口地区与本地网络环境。'
  },
  {
    key: 'latency',
    label: '延迟表现',
    weight: 15,
    summary: '评估常用亚太及欧美主要节点的往返时延与抖动稳定性。',
    verificationRule: '以同一口径的 TCP/TLS 握手与端到端延迟采样为准。'
  },
  {
    key: 'throughput',
    label: '下载上传表现',
    weight: 15,
    summary: '评估日常高码率视频、大文件传输及云端同步的持续吞吐能力。',
    verificationRule: '区分单线程与多线程场景，不采用极端峰值截图作为依据。'
  },
  {
    key: 'nodeCoverage',
    label: '节点覆盖与质量',
    weight: 10,
    summary: '核查香港、台湾、日本、新加坡、美国、欧洲等地区可用性与协议支持。',
    verificationRule: '以实际订阅下发并可连通的节点为准，不采信未经验证的宣传数字。'
  },
  {
    key: 'value',
    label: '套餐性价比',
    weight: 10,
    summary: '结合月均价格、流量额度、倍率规则、重置周期与设备限制综合评估。',
    verificationRule: '严格区分首付价、续费价与不同付费周期，避免跨周期直接比较。'
  }
]

export const RANKING_CATEGORIES: RankingCategory[] = [
  {
    slug: '2027',
    title: '2027 梯子综合排行榜',
    shortTitle: '2027 综合榜',
    h1: '2027 梯子综合推荐排行榜',
    description: '基于 2027 TiziRank 统一六维评分标准整理的年度综合排行榜，按实测证据与透明口径动态更新。',
    intro: '本榜单聚焦 2027 年度在稳定性、晚高峰表现、延迟、吞吐、节点覆盖与性价比六项核心维度均具备完整证据链的品牌。',
    methodologyNote: '至少具备 4 项有效实测维度方可参与正式综合评分排名，其余品牌仅作为资料档案收录。',
    badge: '年度核心',
    icon: 'trophy',
    defaultSort: 'score',
    faq: [
      {
        q: '综合排行榜的排名多久更新一次？',
        a: '当任一已收录品牌的新一轮实测记录、套餐价格变更或线路状态核验完成后，系统会自动重新计算归一化得分并同步更新榜单。'
      },
      {
        q: '为什么部分常见品牌尚未出现在正式评分榜中？',
        a: '2027 梯子推荐榜坚持证据优先原则，未完成统一口径核验或有效维度不足的品牌不会强行赋分入榜。'
      }
    ]
  },
  {
    slug: 'stability',
    title: '稳定性排行榜',
    shortTitle: '稳定性榜',
    h1: '2027 高稳定性梯子与机场排行榜',
    description: '重点评估长期在线率、晚高峰抗拥堵能力与断流恢复速度的稳定性专题榜单。',
    intro: '面向日常远程办公、代码仓库同步与长期主力使用人群，优先考察连续多日可用性与晚高峰波动控制。',
    methodologyNote: '稳定性榜单优先参考「连接稳定性 (30%)」与「晚高峰表现 (20%)」两项实测指标。',
    badge: '主力推荐',
    icon: 'shield',
    defaultSort: 'score',
    filterTag: '高稳定',
    faq: [
      {
        q: '稳定性和峰值速度哪一个更重要？',
        a: '对于日常办公和 AI 工具使用，连接不中断、晚高峰不丢包远比瞬时测速峰值更重要。'
      }
    ]
  },
  {
    slug: 'value',
    title: '性价比排行榜',
    shortTitle: '性价比榜',
    h1: '2027 高性价比机场排行榜',
    description: '以月均价格、每 100GB 有效流量成本与实际可用性综合衡量的性价比专题榜单。',
    intro: '避免单纯追求低价而牺牲可用性，重点筛选套餐规则透明、无隐性高倍率消耗且月均单价合理的服务。',
    methodologyNote: '所有套餐均统一换算为月均成本，并标注流量倍率与重置周期。',
    badge: '预算友好',
    icon: 'scale',
    defaultSort: 'price',
    filterTag: '性价比',
    faq: [
      {
        q: '如何避免低价套餐中的流量倍率陷阱？',
        a: '需同时核对基础流量额度与常用节点倍率（如 1x、2x、5x），并结合实际月使用量计算真实每 100GB 成本。'
      }
    ]
  },
  {
    slug: 'cheap',
    title: '便宜梯子排行榜',
    shortTitle: '低预算榜',
    h1: '2027 便宜梯子与低预算机场排行榜',
    description: '聚焦 10–20 元以内入门预算区间，筛选基础连通性达标且规则透明的轻量方案。',
    intro: '适合轻度查资料、收发邮件或作为备用线路的用户，明确标出低预算方案在晚高峰与节点覆盖上的边界。',
    methodologyNote: '仅收录月付或折算月均处于低预算区间且明确公示流量与续费规则的套餐。',
    icon: 'wallet',
    defaultSort: 'price',
    filterTag: '低预算',
    faq: [
      {
        q: '低预算机场适合拿来做主力吗？',
        a: '若仅用于文字检索、文档查阅等轻度场景通常够用；若需要高频 AI 对话或 4K 视频，建议提高预算或准备备用方案。'
      }
    ]
  },
  {
    slug: 'speed',
    title: '高速线路排行榜',
    shortTitle: '高速线路榜',
    h1: '2027 高速梯子与低延迟线路排行榜',
    description: '围绕吞吐能力与节点延迟表现整理的高速线路专题榜单。',
    intro: '面向大文件同步、高清流媒体及高频开发依赖拉取场景，关注持续下载/上传速率而非瞬时突发峰值。',
    methodologyNote: '重点核验单线程与晚高峰实际吞吐记录，不采信未经复核的宣传带宽数字。',
    icon: 'zap',
    defaultSort: 'score',
    filterTag: '高速',
    faq: [
      {
        q: '为什么同一节点不同地区的测速差异很大？',
        a: '本地宽带运营商（电信/联通/移动）、晚高峰国际出口拥堵情况以及本地路由器性能都会直接影响实际速率。'
      }
    ]
  },
  {
    slug: 'dedicated',
    title: '专线机场排行榜',
    shortTitle: '专线机场榜',
    h1: '2027 IEPL / IPLC 专线机场排行榜',
    description: '聚焦采用跨境专线架构（IEPL / IPLC）并经资料核验的专线服务排行榜。',
    intro: '专线传输可有效绕开公网国际出口拥堵，本榜单严格区分真实专线入口与普通公网中转线路。',
    methodologyNote: '仅当品牌明确披露线路架构且经过延迟抖动与路由特征核验后，才标记对应专线标签。',
    badge: '低抖动',
    icon: 'route',
    defaultSort: 'score',
    filterTag: 'IEPL',
    faq: [
      {
        q: 'IEPL 与普通中转线路的核心差异是什么？',
        a: 'IEPL 属于以太网点对点专线，晚高峰丢包率与延迟抖动通常显著低于公网中转，但成本也更高。'
      }
    ]
  },
  {
    slug: 'student',
    title: '学生党排行榜',
    shortTitle: '学生党榜',
    h1: '2027 学生党梯子推荐排行榜',
    description: '针对校园网环境、学术检索、论文下载与有限预算整理的学生党实用榜单。',
    intro: '兼顾低门槛月付、跨设备（笔记本＋手机）兼容以及 Google Scholar、GitHub 与 AI 辅助学习场景。',
    methodologyNote: '重点考察月付灵活性、基础设备数限制以及主流免费开源客户端兼容性。',
    icon: 'graduation',
    defaultSort: 'price',
    filterTag: '学生党',
    faq: [
      {
        q: '学生党更建议买月付还是年付？',
        a: '建议先用月付或小流量不限时套餐验证校园网环境下的实际连通性，稳定后再考虑更长周期。'
      }
    ]
  },
  {
    slug: 'monthly',
    title: '月付机场排行榜',
    shortTitle: '月付榜',
    h1: '2027 月付机场推荐排行榜',
    description: '按月付费、灵活试错、降低长期预付风险的月付套餐排行榜。',
    intro: '在网络服务存在不确定性的前提下，月付方案能显著控制单次沉没成本，适合新用户初次验证。',
    methodologyNote: '仅统计明确提供月付周期且续费规则清晰的套餐数据。',
    icon: 'calendar',
    defaultSort: 'price',
    filterTag: '月付',
    faq: [
      {
        q: '为什么评测机构通常建议优先月付？',
        a: '月付可以随时根据线路质量变化切换方案，避免因服务波动或停止运营带来的大额预付损失。'
      }
    ]
  },
  {
    slug: 'yearly',
    title: '年付机场排行榜',
    shortTitle: '年付榜',
    h1: '2027 年付机场选购排行榜',
    description: '评估长期运营记录与年付折算月均成本的年付方案参考榜单。',
    intro: '年付虽能拉低月均支出，但前提是品牌具备足够长的稳定观察期与透明的售后机制。',
    methodologyNote: '严禁将年付折算价伪装成月付价，所有条目均同时展示年付总价与折算月均价。',
    icon: 'calendar-check',
    defaultSort: 'score',
    filterTag: '年付',
    faq: [
      {
        q: '什么情况下适合考虑年付？',
        a: '仅在您已经通过月付连续实测至少 1–2 个月且确认晚高峰与常用服务稳定后，再考虑年付。'
      }
    ]
  },
  {
    slug: 'gaming',
    title: '游戏使用排行榜',
    shortTitle: '游戏加速榜',
    h1: '2027 游戏低延迟梯子排行榜',
    description: '关注 UDP 转发支持、端到端延迟与抖动控制的联机游戏参考榜单。',
    intro: '针对需要稳定低延迟及 UDP 支持的跨境联机与主机商店下载场景，明确区分普通代理与专用游戏加速器边界。',
    methodologyNote: '重点核查延迟稳定性、丢包控制及客户端分流能力。',
    icon: 'gamepad',
    defaultSort: 'score',
    filterTag: '游戏',
    faq: [
      {
        q: '梯子和专业游戏加速器有什么区别？',
        a: '传统代理主要面向通用 HTTP/SOCKS/TUN 流量，而游戏加速器针对特定游戏服务器路由和 UDP 丢包做专项优化，需按需选择。'
      }
    ]
  },
  {
    slug: 'streaming',
    title: '流媒体排行榜',
    shortTitle: '流媒体榜',
    h1: '2027 流媒体观影梯子排行榜',
    description: '面向高清视频点播与多地区内容访问需求整理的流媒体专题榜单。',
    intro: '综合评估晚高峰高码率缓冲表现、多地区节点覆盖与大流量套餐性价比。',
    methodologyNote: '流媒体可用性受目标平台 IP 策略动态变化影响，所有记录均标注核验日期。',
    icon: 'play',
    defaultSort: 'score',
    filterTag: '流媒体',
    faq: [
      {
        q: '为什么有时某些节点无法播放特定地区剧集？',
        a: '流媒体平台会持续更新数据中心 IP 识别库，导致部分节点在不同时期出现区域限制变化。'
      }
    ]
  },
  {
    slug: 'ai',
    title: 'AI 使用排行榜',
    shortTitle: 'AI 专用榜',
    h1: '2027 AI 工具（ChatGPT / Claude / Gemini）使用排行榜',
    description: '围绕 ChatGPT、Claude、Gemini 等主流 AI 服务的地区支持与连接稳定性整理的专题榜单。',
    intro: 'AI 服务对出口 IP 地区、纯净度与长连接稳定性要求较高，本榜单聚焦多地区稳定节点与分流兼容性。',
    methodologyNote: '结合 AI 专题故障排查指南，帮助用户区分本地客户端配置问题与节点地区限制。',
    badge: 'AI 热门',
    icon: 'sparkles',
    defaultSort: 'score',
    filterTag: 'AI',
    faq: [
      {
        q: '使用 ChatGPT、Claude、Gemini 时最常见的连接问题是什么？',
        a: '常见原因包括出口 IP 位于不支持地区、共享 IP 触发风控验证、DNS 泄漏或客户端规则未正确分流。'
      }
    ]
  },
  {
    slug: 'new',
    title: '新入榜品牌',
    shortTitle: '新入榜',
    h1: '2027 新入榜品牌观察列表',
    description: '集中展示近期新完成基础资料核验并进入持续观察队列的新品牌。',
    intro: '新入榜品牌通常会经历更严格的连续观察期，建议用户结合观察时长与月付方案审慎评估。',
    methodologyNote: '新品牌在积累足够长期稳定性证据前，页面会明确标注观察状态与风险提示。',
    badge: '持续观察',
    icon: 'clock',
    defaultSort: 'updated',
    filterTag: '新入榜',
    faq: [
      {
        q: '新入榜品牌可以直接购买年付吗？',
        a: '不建议。对于观察期较短的新品牌，优先选择月付并做好备用方案是更稳妥的做法。'
      }
    ]
  }
]

export const HOME_FAQS: { q: string; a: string }[] = [
  {
    q: '2027 梯子推荐榜的排名依据是什么？商业合作会影响排名吗？',
    a: '本站采用公开的六维归一化评分体系（连接稳定性 30%、晚高峰表现 20%、延迟表现 15%、下载上传表现 15%、节点覆盖与质量 10%、套餐性价比 10%）。商业合作展示位与独立编辑排名完全隔离，任何赞助均不能购买或修改评分。'
  },
  {
    q: '为什么部分品牌在数据库中尚未显示综合评分或节点数量？',
    a: '本站严格执行数据真实性红线：严禁伪造节点数量、测速数据、套餐价格或综合评分。只有当有效实测维度达到至少 4 项且全部附带可追溯来源时，才会生成正式综合评分并进入排名。'
  },
  {
    q: '新手第一次配置客户端，应该优先选择哪款软件？',
    a: 'Windows 与 macOS 桌面端可优先参考开源维护活跃的 Clash Verge Rev 或 Mihomo Party；Android 可参考 v2rayNG 或 NekoBox；iOS 需通过非中国大陆区 Apple ID 在 App Store 获取 Shadowrocket、Stash 或 Quantumult X 等工具。'
  },
  {
    q: '购买套餐时如何避免隐性成本？',
    a: '重点核对四项：实际月均价格（区分年付折算与月付）、续费是否同价、常用节点的流量倍率规则（如 1x 与高倍率节点），以及每月流量重置日期与设备数限制。'
  },
  {
    q: '使用 ChatGPT、Claude 或 Gemini 遇到访问异常怎么办？',
    a: '建议按顺序排查：确认出口节点所在国家/地区位于目标 AI 平台支持列表、检查客户端是否启用了正确的规则分流与 Fake-IP / DNS 设置、尝试切换低负载地区节点，必要时清理浏览器缓存与 Cookie。'
  }
]
