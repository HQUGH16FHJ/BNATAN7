# GitHub 运维说明

## 仓库身份

| 项目 | 内容 |
|---|---|
| 仓库 | `HQUGH16FHJ/BNATAN7` |
| 产品 | 绊谈 · 万能枢纽 |
| 官网 | `https://bantan.online/` |
| 简介 | `绊谈 · 万能枢纽｜786+ 中文在线工具、AI 助手、PWA、数字版权中心与自动化发布。` |
| 社交预览图 | `docs/github-social-preview.png`（1280×640） |

推荐 Topics：

```text
bantan
online-tools
ai-assistant
tool-navigation
chinese
pwa
cloudflare-pages
github-actions
digital-rights
vanilla-javascript
```

建议的仓库设置命令：

```bash
gh repo edit HQUGH16FHJ/BNATAN7 \
  --description "绊谈 · 万能枢纽｜786+ 中文在线工具、AI 助手、PWA、数字版权中心与自动化发布。" \
  --homepage "https://bantan.online/" \
  --add-topic bantan,online-tools,ai-assistant,tool-navigation,chinese,pwa,cloudflare-pages,github-actions,digital-rights,vanilla-javascript
```

## 公开入口

- 源码：`https://github.com/HQUGH16FHJ/BNATAN7`
- 自动构建：`https://github.com/HQUGH16FHJ/BNATAN7/actions`
- 版本发布：`https://github.com/HQUGH16FHJ/BNATAN7/releases`
- 安全政策：`https://github.com/HQUGH16FHJ/BNATAN7/security/policy`
- 问题反馈：`https://github.com/HQUGH16FHJ/BNATAN7/issues`
- Discussions：`https://github.com/HQUGH16FHJ/BNATAN7/discussions`
- 公开路线图：`https://github.com/users/HQUGH16FHJ/projects/1`
- 个人主页：`https://github.com/HQUGH16FHJ`
- 版权中心：`https://rights.bantan.online/`

## 必须通过的检查

- `Site quality`
- `Verify official site codes`
- `CodeQL`
- `Dependency review`：检查拉取请求中的新增依赖风险
- `视觉回归截图`
- `Lighthouse 性能报告`
- `HTML 结构校验`
- `无障碍检查`
- `OpenSSF 安全评分`

## 发布流水线

`.github/release.yml` 会把自动生成的发布说明分为：

- 产品与界面
- 性能与兼容性
- 安全与可靠性
- 文档与治理
- 其他变更

发布 GitHub Release 后，`Build release assets`（构建发布附件）会自动附加：

- 完整 `.tar.gz` 压缩包
- 完整 `.zip` 压缩包
- SPDX SBOM
- GitHub 构建来源证明
- `SHA256SUMS.txt`

## 分支保护

建议为 `main` 分支开启：

- 合并前必须提交拉取请求
- 必须通过状态检查
- 禁止强制推送
- 禁止删除分支

## 仓库展示规范

公开 README 应优先展示：

1. 官方网站与产品身份
2. 工具数量与当前版本
3. 部署技术与系统架构
4. 能力矩阵与仓库结构
5. 页面截图与官方入口网络
6. 质量门禁、安全政策与许可证边界
