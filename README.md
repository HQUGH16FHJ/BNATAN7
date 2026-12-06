<div align="center">
  <img src="./xiaobantan-v2.svg" width="96" alt="绊谈">
  <h1>BNATAN7 // 绊谈在线</h1>
  <p><code>静态优先 · 在线工具基础设施</code></p>
  <p><strong>786+ 工具节点 · AI 助手 · PWA · 数字版权中心</strong></p>

  <p>
    <a href="https://bantan.online/"><img src="https://img.shields.io/badge/%E5%AE%98%E6%96%B9-bantan.online-f59e0b?style=for-the-badge" alt="官方网站"></a>
    <a href="https://github.com/HQUGH16FHJ/BNATAN7/releases"><img src="https://img.shields.io/badge/%E7%89%88%E6%9C%AC-v4.0.7-38bdf8?style=for-the-badge" alt="最新版本"></a>
    <a href="./LICENSE"><img src="https://img.shields.io/badge/%E8%AE%B8%E5%8F%AF%E8%AF%81-%E4%B8%93%E6%9C%89-fb7185?style=for-the-badge" alt="使用许可"></a>
  </p>

  <p>
    <img src="https://img.shields.io/badge/%E6%8A%80%E6%9C%AF-HTML%20%7C%20CSS%20%7C%20JS-0f172a?style=flat-square" alt="运行技术">
    <img src="https://img.shields.io/badge/%E9%83%A8%E7%BD%B2-Cloudflare%20Pages-f97316?style=flat-square" alt="部署平台">
    <img src="https://img.shields.io/badge/%E6%A8%A1%E5%BC%8F-PWA%20%2F%20%E9%9D%99%E6%80%81%E4%BC%98%E5%85%88-34d399?style=flat-square" alt="交付模式">
    <img src="https://img.shields.io/badge/%E5%B7%A5%E5%85%B7-786%2B-7dd3fc?style=flat-square" alt="工具数量">
  </p>

  <p>
    <a href="https://github.com/HQUGH16FHJ/BNATAN7/actions/workflows/site-quality.yml"><img src="https://github.com/HQUGH16FHJ/BNATAN7/actions/workflows/site-quality.yml/badge.svg" alt="站点质量检查"></a>
    <a href="https://github.com/HQUGH16FHJ/BNATAN7/actions/workflows/verify-site-codes.yml"><img src="https://github.com/HQUGH16FHJ/BNATAN7/actions/workflows/verify-site-codes.yml/badge.svg" alt="官网编号验证"></a>
    <a href="https://github.com/HQUGH16FHJ/BNATAN7/actions/workflows/codeql.yml"><img src="https://github.com/HQUGH16FHJ/BNATAN7/actions/workflows/codeql.yml/badge.svg" alt="代码安全扫描"></a>
  </p>

  <p>
    <a href="https://bantan.online/">官方网站</a> ·
    <a href="https://bantan.online/explore.html">探索绊谈</a> ·
    <a href="https://bantan.online/releases.html">版本发布</a> ·
    <a href="https://rights.bantan.online/">版权中心</a> ·
    <a href="https://github.com/HQUGH16FHJ/BNATAN7/discussions">GitHub 社区</a> ·
    <a href="https://github.com/users/HQUGH16FHJ/projects/1">公开路线图</a> ·
    <a href="./docs/GITHUB-OPERATIONS.md">GitHub 运维</a> ·
    <a href="./README.en.md">English</a>
  </p>
</div>

> 绊谈是一个面向中文用户的全能工具入口。项目把搜索、工具导航、AI、用户中心、PWA、版权验证和发布自动化整合为一套静态优先、可持续维护的 Web 基础设施。

## 系统快照

| 模块 | 状态 | 说明 |
|---|---|---|
| 产品入口 | `在线运行` | `bantan.online` 作为搜索引擎收录与分享预览的规范地址 |
| 工具图谱 | `786+ 个节点` | 650 个外链工具卡与 136 个内置工具 |
| 交付方式 | `边缘 / 静态` | Cloudflare Pages、Service Worker、Manifest 与离线入口 |
| 运行技术 | `原生 Web` | HTML、CSS、JavaScript，无前端框架锁定 |
| 自动发布 | `GitHub Actions` | 站点质量、官方编号验证、CodeQL 与 Release 附件 |
| 信任体系 | `数字版权中心` | 域名、许可证、网站编号、证书、异议与授权查询 |

## 系统架构

```mermaid
flowchart LR
    U[浏览器 / 微信 / PWA] --> L[入口页 + 万能枢纽]
    L --> X[体验与动效层]
    X --> T[786+ 工具注册表]
    X --> A[AI 助手]
    X --> P[个人中心 + 数字版权]
    L --> E[Cloudflare 边缘交付]
    E --> G[GitHub Actions 质量门禁]
    G --> R[版本化发布附件]
```

前端坚持渐进增强：即使外部工具、AI 服务或动态接口暂时不可用，搜索、导航、收藏和核心页面仍然可用。

## 能力矩阵

| 能力 | 实现方式 | 用户价值 |
|---|---|---|
| 全局搜索 | 站内工具、分类和多搜索引擎入口 | 一个输入框快速找到需要的工具 |
| 工具导航 | 桌面、平板、手机和微信适配 | 在高密度信息中保持可扫描性 |
| AI 助手 | 多模式助手与自定义 API 接口 | 工具推荐、解释和任务拆解 |
| 开发者工具 | JWT、正则、Hash、Base64、JSON、实时预览 | 无需安装桌面软件的开发效率工具 |
| 学习与效率 | 计算器、GPA、倒计时、课程表、错题本 | 覆盖学习和日常工作流 |
| 电竞诊断 | 帧率、输入延迟、轮询率、刷新率、坏点检测 | 快速检查设备和游戏体验 |
| 用户中心 | 头像、签名、背景、边框与挂件 | 本地优先的个人化状态 |
| 版权与信任 | 官网编号、域名验证、许可证、证书和异议 | 可核对、可追溯的站点身份 |
| PWA 交付 | Manifest、离线页和缓存版本控制 | 安装到主屏并降低弱网中断 |

## 仓库结构

```text
BNATAN7/
├─ landing.html                 # 公开入口页
├─ index.html                   # 万能工具枢纽
├─ developers.html              # 开发者文档与 GitHub 控制台
├─ releases.html                # 版本发布中心
├─ changelog.html               # 版本归档
├─ license.html                 # 许可证与使用范围
├─ explore.html                 # 信任、域名、指南与故事
├─ experience-v4.*              # 搜索、导航与响应式体验
├─ reactbits-v4.*               # 文本、画布与背景特效
├─ advanced-motion-v4.*         # 滚动与交互动效
├─ ui-interactions-v4.*         # 悬停、预览、提示与验证
├─ profile-center.*             # 本地优先的用户个性化
├─ sw.js / manifest.json        # PWA 缓存与安装信息
├─ .github/workflows/           # 质量检查、CodeQL 与自动发布
└─ docs/                        # 架构、设计、常见问题与运维
```

## 本地运行

```bash
git clone https://github.com/HQUGH16FHJ/BNATAN7.git
cd BNATAN7
python -m http.server 8000
```

浏览器打开：

```text
http://localhost:8000/landing.html
```

Service Worker、页面跳转和相对资源需要通过 HTTP 服务访问，不建议直接双击 HTML 文件。

## 页面预览

| 公开入口 | 万能枢纽 |
|---|---|
| <img src="./docs/screenshots/landing-desktop.jpg" alt="公开入口页" width="100%"> | <img src="./docs/screenshots/index-desktop.jpg" alt="万能枢纽" width="100%"> |

| 关于我 / 播客 | 更新日志 |
|---|---|
| <img src="./docs/screenshots/about-desktop.jpg" alt="关于我" width="100%"> | <img src="./docs/screenshots/changelog-desktop.jpg" alt="更新日志" width="100%"> |

| 使用许可 | 移动端 |
|---|---|
| <img src="./docs/screenshots/license-desktop.jpg" alt="使用许可" width="100%"> | <img src="./docs/screenshots/index-mobile.jpg" alt="移动端体验" width="32%"> |

## 官方入口网络

| 入口 | 地址 | 用途 |
|---|---|---|
| 主站 | [bantan.online](https://bantan.online/) | 搜索引擎收录与分享预览的规范地址 |
| WWW 主站 | [www.bantan.online](https://www.bantan.online/) | 官方别名入口 |
| 备用域名 | [bantan.eu.cc](https://bantan.eu.cc/) | 同步发布的正式入口 |
| Pages | [bnatan7.pages.dev](https://bnatan7.pages.dev/) | Cloudflare Pages 项目入口 |
| 版权中心 | [rights.bantan.online](https://rights.bantan.online/) | 权属、许可证与验证 |
| GitHub | [HQUGH16FHJ/BNATAN7](https://github.com/HQUGH16FHJ/BNATAN7) | 源码、Actions 与 Releases |

## 质量门禁

- `Site quality`：检查必要文件、JSON、JavaScript 语法和响应式页面信息。
- `Verify official site codes`：核对官网编号与公开版权数据。
- `CodeQL`：分析 JavaScript 工作流中的安全问题。
- `Dependency review`：检查拉取请求新增依赖的风险。
- `Release assets`（发布附件）：生成可复现压缩包和 `SHA256SUMS.txt`。
- `SBOM`：为发布内容生成 SPDX 软件物料清单。
- `构建来源证明`：通过 GitHub Attestations 记录构建来源。
- `视觉回归截图`：桌面和手机双视口检查横向溢出并保存页面截图。
- `Lighthouse 性能报告`：生成性能、SEO、PWA 和最佳实践报告。
- `HTML 结构校验`：检查关键页面的 HTML 结构和可访问名称。
- `无障碍检查`：使用 axe 生成 WCAG A/AA 报告。

## 项目文档

[系统架构](./ARCHITECTURE.md) · [部署文档](./DEPLOYMENT.md) · [设计系统](./docs/DESIGN-SYSTEM.md) · [常见问题](./docs/FAQ.md) · [GitHub 运维](./docs/GITHUB-OPERATIONS.md) · [安全政策](./SECURITY.md) · [隐私说明](./PRIVACY.md) · [贡献指南](./CONTRIBUTING.md) · [治理说明](./GOVERNANCE.md) · [发布流程](./RELEASE.md)

## 使用许可

**绊谈专有许可证**

- 允许个人使用、学习参考和小范围分享。
- 禁止商业使用、二次分发、公开发布和移除品牌标识。
- 完整条款：[LICENSE](./LICENSE)

Copyright (c) 2026 绊谈 Bantan. 保留所有权利。

## 联系方式

- 官方网站：[bantan.online](https://bantan.online/)
- GitHub：[HQUGH16FHJ/BNATAN7](https://github.com/HQUGH16FHJ/BNATAN7)
- Discussions：[GitHub 社区](https://github.com/HQUGH16FHJ/BNATAN7/discussions)
- Projects：[公开路线图](https://github.com/users/HQUGH16FHJ/projects/1)
- Profile：[HQUGH16FHJ](https://github.com/HQUGH16FHJ)
- 邮箱：`g125668039@163.com`
- 微信：`HQUGH16FHJ`
