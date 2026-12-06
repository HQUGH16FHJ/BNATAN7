# 系统架构

## 总览

绊谈 · 万能枢纽采用静态优先的 Web 架构。登录、VIP、AI 代理和用户数据通过独立后端边界处理，前端本身保持无框架依赖，可直接作为静态文件部署。

## 前端分层

| 层级 | 职责 |
|---|---|
| 页面骨架 | `index.html`、`landing.html`、`about.html`、`changelog.html`、`license.html`、`404.html` |
| 核心体验 | `experience-v4.js` 与 `experience-v4.css` |
| 动效与视觉 | `reactbits-v4.*`、`uiverse-v4.*`、`advanced-motion-v4.*` |
| 交互细节 | `ui-interactions-v4.*` |
| 用户中心 | `profile-center.*` |
| 小绊谈状态 | `mascot-state.*` |
| 经典工具 | `legacy-tools.js` |
| 归档页面 | `archive-v5.*` |
| 确认弹窗 | `confirm-dialog.*` |

## 运行边界

前端可能依赖后端处理：

- 注册与登录
- 用户资料与 VIP 状态
- AI 代理请求
- 公告与使用记录
- 云端内容同步

这些服务与静态视觉实现相互独立。前端改动不得静默改变接口契约。

## 内容流程

1. 浏览器加载静态 HTML 页面。
2. 公共 CSS 与 JavaScript 增强导航、搜索、动效和响应式行为。
3. 需要登录的页面可请求后端 API。
4. 本地偏好保存在浏览器存储中。
5. 外部工具在新标签页打开，不破坏原页面状态。

## 缓存策略

`sw.js` 定义 PWA 缓存。修改 JavaScript 或 CSS 时：

1. 更新资源文件名或查询版本号。
2. 增加 `CACHE_NAME`。
3. 确认旧缓存脚本会被清理。
4. 在无痕窗口和手机浏览器中测试。

## 安全边界

禁止把密钥放入：

- HTML
- CSS
- 客户端 JavaScript
- Service Worker
- Git 历史

API 凭证必须保存在服务端。

