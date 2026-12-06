# GitHub Operations

## Repository Identity

| Field | Value |
|---|---|
| Repository | `HQUGH16FHJ/BNATAN7` |
| Product | 绊谈 · 万能枢纽 |
| Website | `https://bantan.online/` |
| Description | `绊谈 · 万能枢纽｜786+ 中文在线工具、AI 助手、PWA、数字版权中心与自动化发布。` |
| Social preview | `og-image.png` |

Recommended topics:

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

Suggested repository settings:

```bash
gh repo edit HQUGH16FHJ/BNATAN7 \
  --description "绊谈 · 万能枢纽｜786+ 中文在线工具、AI 助手、PWA、数字版权中心与自动化发布。" \
  --homepage "https://bantan.online/" \
  --add-topic bantan,online-tools,ai-assistant,tool-navigation,chinese,pwa,cloudflare-pages,github-actions,digital-rights,vanilla-javascript
```

## Public Entry Points

- Source: `https://github.com/HQUGH16FHJ/BNATAN7`
- Actions: `https://github.com/HQUGH16FHJ/BNATAN7/actions`
- Releases: `https://github.com/HQUGH16FHJ/BNATAN7/releases`
- Security: `https://github.com/HQUGH16FHJ/BNATAN7/security/policy`
- Issues: `https://github.com/HQUGH16FHJ/BNATAN7/issues`
- Rights registry: `https://rights.bantan.online/`

## Required Checks

- `Site quality`
- `Verify official site codes`
- `CodeQL`
- `Dependency review` for pull requests

## Release Pipeline

`.github/release.yml` groups automatic release notes into:

- Product and Interface
- Performance and Compatibility
- Security and Reliability
- Documentation and Governance
- Other Changes

When a GitHub Release is published, `Build release assets` adds:

- Full `.tar.gz` archive
- Full `.zip` archive
- `SHA256SUMS.txt`

## Branch Protection

Protect `main` with:

- Require pull requests before merging
- Require status checks to pass
- Block force pushes
- Block branch deletion

## Repository Presentation

The public README should lead with:

1. Official domain and product identity
2. Tool-node count and release version
3. Delivery stack and architecture
4. Capability matrix and repository map
5. Screenshots and official domain network
6. Quality gates, security and license boundaries
