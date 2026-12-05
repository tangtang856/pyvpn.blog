# Bing Webmaster Tools 操作指南（pyvpn.blog）

> 注意：以下涉及账号登录、DNS 记录验证与后台操作的步骤需由站点管理员人工登录 Bing Webmaster Tools 完成。

## 1. 网站验证（Site Verification）
1. 登录 [Bing Webmaster Tools](https://www.bing.com/webmasters/)。
2. 添加站点 `https://pyvpn.blog`。
3. 推荐使用 **DNS TXT 验证**（在 Cloudflare DNS 面板添加 Bing 提供的 TXT 记录）或 **HTML Meta 标签验证**。

## 2. Sitemap 提交
1. 在左侧菜单进入 **Sitemaps** -> **Submit sitemap**。
2. 提交：`https://pyvpn.blog/sitemap-index.xml`。
3. 等待状态变为 `Success`，检查已发现 URL 数量是否与 `sitemap.xml`（41 个正式页面）一致。

## 3. IndexNow 验证与使用
- 本站已在根目录部署 Key 文件：`https://pyvpn.blog/f4a9c2e8b1d74e639a2f8c5e1b4d7a09.txt`。
- 上线后先在浏览器访问该文件确认返回纯文本 Key 且 HTTP 状态为 `200`。
- 仅在新增或实质性修改页面后，运行以下命令提交变更 URL（切勿每次构建无差别提交全部 URL）：
  ```bash
  # 提交最近一次 git commit 变更的 HTML 页面
  npm run indexnow -- --changed

  # 提交单个指定页面
  npm run indexnow -- --url https://pyvpn.blog/
  ```
- **重要提示：** IndexNow 返回 `200` 或 `202` 仅代表 Bing 端点已接收通知，**不代表 Bing 已立即完成索引或给予排名**。

## 4. URL Inspection（URL 检查）
在 **URL Inspection** 输入重点落地页（如 `https://pyvpn.blog/`、`https://pyvpn.blog/ranking/overall/`），点击 **Test Live URL** 检查抓取状态、Canonical 与移动可用性。

## 5. Search Performance / Index Coverage / Crawl Issues
- **Search Performance**：定期查看主攻关键词（`机场推荐`、`机场节点`、`性价比机场`、`梯子推荐`、`vpn` 等）的展示与点击趋势。
- **Index Coverage**：排查是否存在 `Excluded` 或 `Duplicate without user-selected canonical` 警告。
- **Crawl Issues**：关注 `4xx/5xx` 或 `robots.txt` 拦截报告。
