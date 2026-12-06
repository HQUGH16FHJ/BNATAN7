# 部署说明

## 静态部署

前端可部署到任何静态托管平台，包括 GitHub Pages、Cloudflare Pages、Netlify、Vercel 或传统 Web 服务器。

当前完整前端由 GitHub Release 提供：

```text
bantan-online-v4.0.7.zip
```

静态文件不需要额外构建命令。

## 必要文件

部署时请确保以下文件同时存在：

```text
index.html
landing.html
about.html
changelog.html
license.html
404.html
sw.js
manifest.json
robots.txt
sitemap.xml
llms.txt
LICENSE
```

同时部署同一版本对应的 CSS、JavaScript、SVG、PNG、ICO 和 JSON 资源。

## 缓存版本

部署前确认：

- `sw.js` 使用最新 `CACHE_NAME`
- 带版本号的脚本和样式地址与当前发布一致
- 旧 Service Worker 不会返回过期手机导航或界面
- 部署后测试微信和 Android Edge

## GitHub Pages

仓库内置 GitHub Pages 部署工作流。启用前：

1. 打开仓库 Settings。
2. 选择 Pages。
3. 将部署来源设为 GitHub Actions。
4. 运行 Pages 工作流。
5. 验证发布地址和自定义域名。

## Cloudflare Pages

通过 Cloudflare 部署时：

- 保持相对资源路径
- 替换 `sw.js` 后清理缓存
- 将 Worker 与前端部署边界分开
- 不要在前端文件中暴露 `ADMIN_TOKEN`、API 密钥或 KV 凭证

## 发布检查

- [ ] 桌面端已检查
- [ ] 平板端已检查
- [ ] iPhone 已检查
- [ ] Android Edge 已检查
- [ ] 微信内置浏览器已检查
- [ ] 没有横向溢出
- [ ] 没有意外控制台错误
- [ ] 登录和路由行为不变
- [ ] PWA 缓存已刷新
- [ ] `llms.txt` 和 `LICENSE` 可访问
- [ ] 保留可回滚版本

