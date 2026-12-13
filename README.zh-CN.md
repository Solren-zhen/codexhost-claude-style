# Claude Style for CodexHost Web

面向 **CodexHost Web** 的 `manifestVersion: 2` 外观与伴侣扩展。提供 Claude 风格的编辑风主题和细致的输入区美化，同时保留 CodexHost 原生的模型选择、思考强度和对话行为。

[English](README.md) · [更新记录](CHANGELOG.md) · [参与贡献](CONTRIBUTING.md)

## 功能亮点

- **Claude 风格模型与思考菜单**：沿用宿主同一原生弹层中的模型/思考双视图，保留模型搜索、收藏、刷新和键盘行为。
- **磁吸思考强度拉杆**：按宿主提供的真实档位吸附并设置强度；包含档位配色、Fast/Ultrafast 原生菜单主题适配、键盘操作和减少动态效果支持。
- **可移动快捷 dock**：拖动 `⌘K` / 活跃会话铃铛，避开聊天头部按钮；位置会保存，双击恢复默认位置。
- **编辑风主题与自定义**：预设配色、自定义方案、字体、侧栏玻璃效果、背景与 Claude 品牌标识。
- **像素风伙伴**：Clawd Crab、Deepy Whale 与 Whale Girl，提供动画和互动选项。
- **对话与工作区工具**：快捷搜索、活跃会话抽屉、流式显示、Markdown/Math 预览、思考过程显示选项与用量/上下文组件。

## 安装

从 CodexHost Web 插件市场安装 **Claude Style**，并在插件的 Studio 页面配置主题和功能。本项目面向 CodexHost Web，不是 Codex Desktop 插件。

## 开发与验证

需要 Node.js；无需安装运行时依赖。

```bash
node scripts/build-desktop.mjs
node scripts/verify.mjs
```

`shared/` 保存 Web 入口使用的扩展逻辑和生成 Desktop bundle 所需的共享模块。修改共享模块后请同步生成的 `desktop/index.js` 并运行验证脚本。项目检查包含 manifest、设置规范化、UI 选择器、安全 Markdown 渲染和模块加载。

## 贡献

提交问题时请提供 CodexHost Web 与插件版本、浏览器和窗口尺寸、最小复现步骤及预期/实际结果。需要截图时请隐藏私人对话内容；请勿粘贴会话令牌、私人提示词或账户信息。UI 问题也请注明关闭插件后是否仍会出现。

提交代码时请保持改动范围聚焦，不接管宿主原生行为，使用语义明确且尽可能窄的 DOM 选择器，补充回归检查，并运行上述两个命令。

## 许可与致谢

项目及第三方许可说明见 [`assets/licenses/`](assets/licenses/)。配色、宠物精灵图与字体打包基于 `Nwflower/dsh-claude-style`（`0.22.1`，MIT）；字体采用 SIL Open Font License 1.1，详情见 `assets/fonts/OFL.txt`。
