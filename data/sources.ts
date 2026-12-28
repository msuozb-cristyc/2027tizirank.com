import type { SourceRecord } from '../src/types'

/**
 * 2027 TiziRank 统一信息来源库
 * 仅登记软件官方网站、官方应用商店、官方代码仓库与品牌官方渠道，严禁引用或外链任何第三方机场博客。
 */
export const SOURCES: SourceRecord[] = [
  {
    id: 'src-clash-verge-rev',
    name: 'Clash Verge Rev 官方网站',
    url: 'https://www.clashverge.dev/',
    type: 'official',
    checkedAt: '2026-12-28'
  },
  {
    id: 'src-v2rayn',
    name: 'v2rayN GitHub Releases',
    url: 'https://github.com/2dust/v2rayN/releases',
    type: 'official',
    checkedAt: '2026-12-28'
  },
  {
    id: 'src-shadowrocket',
    name: 'Shadowrocket — Apple App Store',
    url: 'https://apps.apple.com/us/app/shadowrocket/id932747118',
    type: 'store',
    checkedAt: '2026-12-28'
  },
  {
    id: 'src-v2rayng',
    name: 'v2rayNG GitHub Releases',
    url: 'https://github.com/2dust/v2rayNG/releases',
    type: 'official',
    checkedAt: '2026-12-28'
  },
  {
    id: 'src-singbox',
    name: 'sing-box 官方文档',
    url: 'https://sing-box.sagernet.org/',
    type: 'documentation',
    checkedAt: '2026-12-28'
  },
  {
    id: 'src-chatgpt',
    name: 'OpenAI ChatGPT 官方网站',
    url: 'https://chatgpt.com/',
    type: 'official',
    checkedAt: '2026-12-28'
  },
  {
    id: 'src-claude',
    name: 'Anthropic Claude 官方网站',
    url: 'https://claude.ai/',
    type: 'official',
    checkedAt: '2026-12-28'
  },
  {
    id: 'src-gemini',
    name: 'Google Gemini 官方网站',
    url: 'https://gemini.google.com/',
    type: 'official',
    checkedAt: '2026-12-28'
  },
  {
    id: 'src-official-panel',
    name: '品牌官方控制台与公开公示',
    type: 'official',
    checkedAt: '2026-12-28',
    notes: '核对品牌官网注册入口、公开套餐档位、线路说明与协议支持'
  }
]
