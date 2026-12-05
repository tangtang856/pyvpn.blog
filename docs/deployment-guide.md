# GitHub 与 Cloudflare Pages 部署指南（pyvpn.blog）

## 1. 本地技术栈说明
- 纯静态 HTML + 原生 CSS + 极简原生 JS（无重型前端框架），支持本地直接双击 `index.html`（`file://` 协议）浏览。
- 所有站内链接与静态资源均采用相对路径。

## 2. 构建与验收命令
```bash
# 运行完整 SEO、内链与内容合规审计
npm run audit

# 生成生产输出目录 dist/（供 Cloudflare Pages 部署）
npm run build
```

## 3. Cloudflare Pages 部署配置
1. 登录 Cloudflare Dashboard -> **Workers & Pages** -> **Create** -> **Pages** -> **Connect to Git**。
2. 选择 GitHub 仓库：`tangtang856/pyvpn.blog`。
3. 填写构建配置：
   - **Production branch**：`main`
   - **Build command**：`npm run build`
   - **Build output directory**：`dist`
4. 部署完成后，在 **Custom domains** 绑定正式域名 `pyvpn.blog`（并配置 `www.pyvpn.blog` 301 重定向至 `pyvpn.blog`）。
