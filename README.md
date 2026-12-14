# Xiaofeng — Python 开发作品集

面向 Python 开发工程师求职方向的一页式静态作品集。内容基于本人已提供的经历，明确区分已有实践、正在学习的能力和规划中的项目。

## 文件结构

```text
.
├── index.html       # 页面内容与 SEO 信息
├── css/style.css    # 响应式布局、深浅色主题与组件样式
├── js/main.js       # 主题切换和移动端导航
├── favicon.svg      # 网站图标
├── CNAME            # 保留现有自定义域名 xiaofengyou.top
└── .nojekyll        # 按静态文件直接发布，不经过 Jekyll 处理
```

## 本地预览

这是无构建依赖的静态网站。在当前目录运行以下命令（本次已使用此方式验证）：

```bash
npx serve .
```

然后访问终端显示的本地地址。如果电脑已配置 Python，也可以运行 `python -m http.server 8000`，再访问 `http://localhost:8000`。

## GitHub Pages 部署

目标仓库：`xiaofengyou/xiaofengyou.github.io`，网站文件位于 `main` 分支根目录。

1. 更新 `index.html`、`css/`、`js/`、`favicon.svg` 和 `.nojekyll`，保留内容为 `xiaofengyou.top` 的 `CNAME`。
2. 检查首页、移动端导航、深浅色切换、项目详情和联系方式。
3. 提交并推送到 `main` 分支。
4. 等待 GitHub Pages 完成后，分别检查 `https://xiaofengyou.top` 和 `https://xiaofengyou.github.io` 的实际内容。

## 内容维护

- 新项目完成后，在 `index.html` 的 `projects` 区域增加项目，并提供真实代码或效果链接。
- “规划中”的数据报表项目完成后，应更新状态并补充仓库链接，不要提前写成已完成。
- 技能发生变化时，同步修改首页代码面板和 `skills` 区域，保持表述一致。
