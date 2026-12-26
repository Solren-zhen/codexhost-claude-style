# Claude Style for CodexHost Web

面向 **CodexHost Web** 的 `manifestVersion: 2` 外观与伴侣扩展。提供 Claude 风格的编辑风主题和细致的输入区美化，同时保留 CodexHost 原生的模型选择、思考强度和对话行为。

[English](README.md) · [更新记录](CHANGELOG.md) · [参与贡献](CONTRIBUTING.md)

## 功能亮点

- **Claude 风格模型与思考菜单**：沿用宿主同一原生弹层中的模型/思考双视图，保留模型搜索、收藏、刷新和键盘行为。
- **磁吸思考强度拉杆**：按宿主提供的真实档位吸附并设置强度；包含档位配色、Fast/Ultrafast 原生菜单主题适配、键盘操作和减少动态效果支持。
- **可移动快捷 dock**：拖动 `⌘K` / 活跃会话铃铛，避开聊天头部按钮；位置会保存，双击恢复默认位置。
- **对齐 dsh-claude-style 视觉**：Claude 纯白画布、蓝色正文链接、中性 Markdown / 代码块 / 表格、18px 输入框、中性焦点环与 28px 侧栏行，对齐上游 `0.23.5` 令牌。
- **编辑风主题与自定义**：预设配色、自定义方案、字体、侧栏玻璃效果、背景与 Claude 品牌标识。
- **像素风伙伴**：Clawd Crab、Deepy Whale 与 Whale Girl，提供动画和互动选项。
- **对话与工作区工具**：快捷搜索、活跃会话抽屉、流式显示、Markdown/Math 预览、思考过程显示选项与用量/上下文组件。

## 安装

从 CodexHost Web 插件市场安装 **Claude Style**，并在插件的 Studio 页面配置主题和功能。本项目面向 CodexHost Web，不是 Codex Desktop 插件。

## 开发与验证

需要 Node.js；无需安装运行时依赖。

```bash
node scripts/verify.mjs              # 静态契约 + 纯逻辑（113 项）
node scripts/verify-browser.mjs      # 无头 Chrome DOM 集成测试（11 项）
node scripts/verify-market-fixes.mjs # 市场基线 + CodexHost 0.61 兼容契约
node scripts/verify-all.mjs          # 静态 + 浏览器全套
```

本项目仅面向 Web：`web/index.mjs` 负责挂载主题，`page/index.mjs` 负责 Studio 页面，二者都从 `shared/` 导入，不存在需要重新生成的 Desktop bundle。

`shared/host-engine.mjs` 是事件驱动运行时：分类后的 `MutationObserver` 记录只标记脏标记，由 `requestAnimationFrame` 合并刷新，并仅更新受影响的子系统（配色、布局/浮层、输入区、导航、对话、特效、工作区、思考强度菜单、宠物）。宿主探测结果会被缓存、DOM 写入保持幂等，因此空闲会话中查询、布局与样式写入均为零。

浏览器测试需要 Google Chrome 或 Chromium（可用 `CHROME_PATH` 指定路径）。测试通过临时本地 HTTP 服务加载 `scripts/browser-tests.html`，并把 `requestAnimationFrame` 映射到虚拟定时器队列，以确定性地覆盖 rAF 刷新管线。设置 `VERIFY_BROWSER_DEBUG=1` 可在失败时保留页面 DOM 与 stderr 到 `/tmp`。

## 贡献

提交问题时请提供 CodexHost Web 与插件版本、浏览器和窗口尺寸、最小复现步骤及预期/实际结果。需要截图时请隐藏私人对话内容；请勿粘贴会话令牌、私人提示词或账户信息。UI 问题也请注明关闭插件后是否仍会出现。

提交代码时请保持改动范围聚焦，不接管宿主原生行为，使用语义明确且尽可能窄的 DOM 选择器，补充回归检查，并在提交前运行 `node scripts/verify-all.mjs` 与 `node scripts/verify-market-fixes.mjs`。

## 许可与致谢

项目及第三方许可说明见 [`assets/licenses/`](assets/licenses/)。配色、宠物精灵图与字体打包基于 `Nwflower/dsh-claude-style`（`0.23.5`，MIT）；Inter、Noto Serif、JetBrains Mono 的 Latin 与 Cyrillic 切片采用 SIL Open Font License 1.1，详情见 `assets/fonts/OFL.txt`。Anthropic Sans、Anthropic Serif 与 Anthropic Mono 为 Anthropic 专有字体，仅随包供个人使用，不适用 MIT 许可。
