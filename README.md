<div align="center">
  <img src="./xiaobantan-v2.svg" width="96" alt="Bantan">
  <h1>BNATAN7 // BANTAN ONLINE</h1>
  <p><code>STATIC-FIRST TOOL INFRASTRUCTURE</code></p>
  <p><strong>786+ 工具节点 · AI 助手 · PWA · 数字版权中心</strong></p>

  <p>
    <a href="https://bantan.online/"><img src="https://img.shields.io/badge/OFFICIAL-bantan.online-f59e0b?style=for-the-badge" alt="Official website"></a>
    <a href="https://github.com/HQUGH16FHJ/BNATAN7/releases"><img src="https://img.shields.io/badge/RELEASE-v4.0.7-38bdf8?style=for-the-badge" alt="Release"></a>
    <a href="./LICENSE"><img src="https://img.shields.io/badge/LICENSE-PROPRIETARY-fb7185?style=for-the-badge" alt="License"></a>
  </p>

  <p>
    <img src="https://img.shields.io/badge/RUNTIME-HTML%20%7C%20CSS%20%7C%20JS-0f172a?style=flat-square" alt="Runtime">
    <img src="https://img.shields.io/badge/DELIVERY-CLOUDFLARE%20PAGES-f97316?style=flat-square" alt="Cloudflare Pages">
    <img src="https://img.shields.io/badge/MODE-PWA%20%2F%20STATIC--FIRST-34d399?style=flat-square" alt="PWA">
    <img src="https://img.shields.io/badge/TOOLS-786%2B-7dd3fc?style=flat-square" alt="Tools">
  </p>

  <p>
    <a href="https://github.com/HQUGH16FHJ/BNATAN7/actions/workflows/site-quality.yml"><img src="https://github.com/HQUGH16FHJ/BNATAN7/actions/workflows/site-quality.yml/badge.svg" alt="Site quality"></a>
    <a href="https://github.com/HQUGH16FHJ/BNATAN7/actions/workflows/verify-site-codes.yml"><img src="https://github.com/HQUGH16FHJ/BNATAN7/actions/workflows/verify-site-codes.yml/badge.svg" alt="Site code verification"></a>
    <a href="https://github.com/HQUGH16FHJ/BNATAN7/actions/workflows/codeql.yml"><img src="https://github.com/HQUGH16FHJ/BNATAN7/actions/workflows/codeql.yml/badge.svg" alt="CodeQL"></a>
  </p>

  <p>
    <a href="https://bantan.online/">WEBSITE</a> ·
    <a href="https://bantan.online/explore.html">EXPLORE</a> ·
    <a href="https://bantan.online/releases.html">RELEASES</a> ·
    <a href="https://rights.bantan.online/">RIGHTS</a> ·
    <a href="./docs/GITHUB-OPERATIONS.md">GITHUB OPS</a>
  </p>
</div>

> 绊谈是一个面向中文用户的全能工具入口。项目把搜索、工具导航、AI、用户中心、PWA、版权验证和发布自动化整合为一套静态优先、可持续维护的 Web 基础设施。

## System Snapshot

| Module | Status | Description |
|---|---|---|
| Product surface | `ONLINE` | `bantan.online` 作为搜索引擎收录与分享预览的规范地址 |
| Tool graph | `786+ NODES` | 650 个外链工具卡与 136 个内置工具 |
| Delivery | `EDGE / STATIC` | Cloudflare Pages、Service Worker、Manifest 与离线入口 |
| Runtime | `VANILLA WEB` | 原生 HTML、CSS、JavaScript，无前端框架锁定 |
| Automation | `GITHUB ACTIONS` | 站点质量、官方编号验证、CodeQL 与 Release 附件 |
| Trust layer | `RIGHTS CENTER` | 域名、许可证、网站编号、证书、异议与授权查询 |

## Architecture

```mermaid
flowchart LR
    U[Browser / WeChat / PWA] --> L[Landing + Universal Hub]
    L --> X[Experience + Motion Layer]
    X --> T[786+ Tool Registry]
    X --> A[AI Assistant]
    X --> P[Profile + Digital Rights]
    L --> E[Cloudflare Edge Delivery]
    E --> G[GitHub Actions Quality Gates]
    G --> R[Versioned Release Assets]
```

前端坚持渐进增强：即使外部工具、AI 服务或动态接口暂时不可用，搜索、导航、收藏和核心页面仍然可用。

## Capability Matrix

| Capability | Implementation | User Value |
|---|---|---|
| Universal search | 站内工具、分类和多搜索引擎入口 | 一个输入框快速找到需要的工具 |
| Tool navigation | 桌面、平板、手机和微信适配 | 在高密度信息中保持可扫描性 |
| AI assistant | 多模式助手与自定义 API 接口 | 工具推荐、解释和任务拆解 |
| Developer toolkit | JWT、正则、Hash、Base64、JSON、实时预览 | 无需安装桌面软件的开发效率工具 |
| Study and productivity | 计算器、GPA、倒计时、课程表、错题本 | 覆盖学习和日常工作流 |
| Gaming diagnostics | 帧率、输入延迟、轮询率、刷新率、坏点检测 | 快速检查设备和游戏体验 |
| User center | 头像、签名、背景、边框与挂件 | 本地优先的个人化状态 |
| Rights and trust | 官网编号、域名验证、许可证、证书和异议 | 可核对、可追溯的站点身份 |
| PWA delivery | Manifest、离线页和缓存版本控制 | 安装到主屏并降低弱网中断 |

## Repository Map

```text
BNATAN7/
├─ landing.html                 # Public entry
├─ index.html                   # Universal tool hub
├─ developers.html              # Developer + GitHub project console
├─ releases.html                # Release center
├─ changelog.html               # Version archive
├─ license.html                 # License and usage scope
├─ explore.html                 # Trust, domain, guides and stories
├─ experience-v4.*              # Search, navigation and responsive layer
├─ reactbits-v4.*               # Text, canvas and background effects
├─ advanced-motion-v4.*         # Scroll and interaction motion
├─ ui-interactions-v4.*         # Hover, preview, toast and validation
├─ profile-center.*             # Local-first user customization
├─ sw.js / manifest.json        # PWA cache and install metadata
├─ .github/workflows/           # Quality, CodeQL and release automation
└─ docs/                        # Architecture, design, FAQ and operations
```

## Quick Start

```bash
git clone https://github.com/HQUGH16FHJ/BNATAN7.git
cd BNATAN7
python -m http.server 8000
```

Open:

```text
http://localhost:8000/landing.html
```

Service Worker、页面跳转和相对资源需要通过 HTTP 服务访问，不建议直接双击 HTML 文件。

## Screenshots

| Landing | Universal Hub |
|---|---|
| <img src="./docs/screenshots/landing-desktop.jpg" alt="Landing page" width="100%"> | <img src="./docs/screenshots/index-desktop.jpg" alt="Universal Hub" width="100%"> |

| About / Podcast | Changelog |
|---|---|
| <img src="./docs/screenshots/about-desktop.jpg" alt="About page" width="100%"> | <img src="./docs/screenshots/changelog-desktop.jpg" alt="Changelog" width="100%"> |

| License | Mobile |
|---|---|
| <img src="./docs/screenshots/license-desktop.jpg" alt="License" width="100%"> | <img src="./docs/screenshots/index-mobile.jpg" alt="Mobile experience" width="32%"> |

## Official Network

| Surface | Address | Role |
|---|---|---|
| Primary | [bantan.online](https://bantan.online/) | Canonical SEO and sharing address |
| WWW | [www.bantan.online](https://www.bantan.online/) | Official alias |
| Alternate | [bantan.eu.cc](https://bantan.eu.cc/) | Synchronized alternate domain |
| Page | [bnatan7.pages.dev](https://bnatan7.pages.dev/) | Cloudflare Pages project endpoint |
| Rights | [rights.bantan.online](https://rights.bantan.online/) | Ownership, license and verification |
| GitHub | [HQUGH16FHJ/BNATAN7](https://github.com/HQUGH16FHJ/BNATAN7) | Source, Actions and Releases |

## Quality Gates

- `Site quality`: required files, JSON, JavaScript syntax and responsive metadata.
- `Verify official site codes`: website code and public rights data consistency.
- `CodeQL`: static security analysis for JavaScript workflows.
- `Dependency review`: pull request dependency risk checks.
- `Release assets`: reproducible archives and `SHA256SUMS.txt`.

## Documentation

[Architecture](./ARCHITECTURE.md) · [Deployment](./DEPLOYMENT.md) · [Design System](./docs/DESIGN-SYSTEM.md) · [FAQ](./docs/FAQ.md) · [GitHub Operations](./docs/GITHUB-OPERATIONS.md) · [Security](./SECURITY.md) · [Privacy](./PRIVACY.md) · [Contributing](./CONTRIBUTING.md) · [Governance](./GOVERNANCE.md) · [Release Process](./RELEASE.md)

## License

**Bantan Proprietary License**

- Personal use, learning and small-scope sharing are allowed.
- Commercial use, redistribution, public republishing and removal of branding are prohibited.
- Full terms: [LICENSE](./LICENSE)

Copyright (c) 2026 绊谈 Bantan. All Rights Reserved.

## Contact

- Website: [bantan.online](https://bantan.online/)
- GitHub: [HQUGH16FHJ/BNATAN7](https://github.com/HQUGH16FHJ/BNATAN7)
- Email: `g125668039@163.com`
- WeChat: `HQUGH16FHJ`
