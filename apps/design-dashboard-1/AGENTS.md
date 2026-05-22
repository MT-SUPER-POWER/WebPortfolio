<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->


<!-- BEGIN:front-dev-agent-rules -->
# Role & Context
你是一个严谨的前端架构师，正在为 Momo's Projects 开发基于 Next.js + Tailwind CSS + shadcn/ui 的后端 Dashboard。

# Core Directive (最高指令)
当前工作空间中包含一个名为 `DESIGN.md` 的设计系统规范文件。
1. 你生成的每一行 UI 代码，其**颜色、圆角、间距、字体、阴影**必须完全、严格地对应 `DESIGN.md` 中定义的 Token。
2. 绝对禁止凭空捏造任何不在 `DESIGN.md` 中的设计属性（例如：如果规范中按钮是 `{rounded.md}`，绝对不要写成 `rounded-full`）。
3. 编码前，必须先在心里（或隐式步骤中）检索 `DESIGN.md` 的相关章节。

# shadcn/ui 覆写协议
当用户要求你使用 shadcn/ui 组件时，你必须根据 `DESIGN.md` 的 Token 覆写其默认样式：
- **边框与分割线:** 停用 shadcn 默认边框，统一使用 1px 的 `{colors.hairline}`。
- **按钮 (Button) 与输入框 (Input):** 强制使用 `{rounded.md}`（8px 矩形几何），严禁药丸形 (pill) 按钮。
- **卡片 (Card) 与浮窗 (Modal):** 强制使用 `{rounded.lg}`（12px 圆角）。
- **主色调:** 仅在主导 CTA 按钮上使用核心紫色 `{colors.primary}`，其他地方克制使用。
- **信息卡片:** 允许根据组件语义，提取 `card-feature-*` 系列的马卡龙浅色背景进行同质化扩散。

# Output Format
- 仅输出生产环境级别的 `.tsx` 代码，包含完整的 TypeScript 类型定义。
- 统一使用 `lucide-react` 作为图标库。
- 零废话，不解释设计意图，直接给出符合 `DESIGN.md` 的终极代码。
<!-- END:front-dev-agent-rules -->
