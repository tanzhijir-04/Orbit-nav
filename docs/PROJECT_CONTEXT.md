# Orbit Nav 项目交接文档

最后更新：2026-08-20

这份文档用于下一次 Codex 对话快速恢复上下文。开始工作前，请先阅读本文件和 `README.md`。

## 一句话定位

Orbit Nav 是面向开发者与内容创作者的工作台式浏览器导航页：以常用工具入口为主，辅以工作流、书签和轻量灵感发现。

## 已确认的产品决策

- 目标用户：开发者、内容创作者
- 首页布局：A 方案，工作台优先
- 内容策略：内置精选目录 + 本地编辑
- MVP 不需要账号和云端数据库
- 用户配置保存在浏览器 `localStorage`，键名为 `orbit-nav:v1`
- 默认分类：Build、Design、AI、Publish、Data、Read
- 发现内容：MVP 使用静态精选卡片，暂不接 RSS/API
- 产品名：Orbit Nav
- 仓库名：`Orbit-nav`

## 当前技术架构

```text
React + TypeScript + Vite
        │
        ├── 静态精选目录：src/data/catalog.json
        ├── 本地覆盖层：localStorage / src/lib/storage.ts
        ├── 合并逻辑：src/lib/mergeCatalog.ts
        └── 工作台界面：src/App.tsx + src/components/

Cloudflare Pages / Workers
        │
        └── dist/ 静态资源 + SPA fallback
```

### Rust 决策

当前不把 Rust 放进首屏或本地交互。原因是 MVP 的主要性能因素是资源加载和浏览器渲染，而不是计算量。

Rust 预留给后续 Cloudflare Worker API，适合处理：

- RSS/网页内容聚合
- 全文搜索索引
- 推荐排序
- 内容去重和清洗

未来边界建议：

```text
React/Vite 静态页面 → /api/* → Rust + workers-rs + Wasm Worker
```

## 已完成内容

- Vite + React + TypeScript 项目初始化
- Cloudflare `wrangler.toml`
- 18 个精选工具入口
- 搜索和分类筛选
- 工作台式工具卡片网格
- 静态“今天值得看”发现区
- 添加、编辑、删除自定义入口
- 隐藏和恢复默认入口
- 上移/下移排序
- JSON 导出/导入
- 恢复默认
- 响应式布局和键盘焦点样式
- Vitest 数据层和首页测试
- README、部署说明、Rust 路线说明

## 重要文件

| 文件 | 作用 |
| --- | --- |
| `src/App.tsx` | 页面状态和主布局 |
| `src/styles.css` | 全局视觉样式 |
| `src/data/catalog.json` | 精选默认入口和推荐内容 |
| `src/lib/storage.ts` | 本地配置读写、导入导出校验 |
| `src/lib/mergeCatalog.ts` | 默认目录和用户覆盖层合并 |
| `src/hooks/useLocalOverrides.ts` | 本地编辑状态管理 |
| `src/components/ToolEditor.tsx` | 添加/编辑入口弹窗 |
| `src/components/SettingsMenu.tsx` | 添加、导入、导出、恢复默认 |
| `wrangler.toml` | Cloudflare Workers 静态资源配置 |
| `README.md` | 开发、测试、部署和路线说明 |

## 本地开发

```bash
npm install
npm run dev
```

提交前运行：

```bash
npm test -- --run
npm run typecheck
npm run build
```

## Cloudflare 部署

Pages：

```bash
npm run build
npx wrangler pages deploy dist --project-name orbit-nav
```

Workers 静态资源：

```bash
npm run build
npx wrangler deploy
```

## Git 状态与提交纪律

当前主要提交：

- `30f55f0` `fix: narrow imported override result safely`
- `99d228c` `feat: add workbench-first orbit nav MVP`
- `a1602e6` `docs: document orbit nav usage and rust roadmap`

远程：`https://github.com/tanzhijir-04/Orbit-nav.git`

后续工作遵循：一个完整的小功能 → 测试/构建 → 一个独立 commit。除非用户明确要求，不要自动 push。

## 下一轮建议

建议按以下顺序继续：

1. 用浏览器实际体验首页，调整视觉层级和移动端细节。
2. 增加快捷键 `⌘/Ctrl + K` 聚焦搜索框。
3. 把工具目录编辑抽成更细的组件，并补充编辑/导入导出测试。
4. 增加图标系统或 favicon 资源，但避免引入重量级 UI 框架。
5. 设计 `workers/orbit-edge-rust` 的最小 API，再决定是否接入 Rust Worker。
6. 最后再配置 Cloudflare Pages 项目和自定义域名。

## 新对话启动提示词

可以把下面这段直接发给下一次 Codex：

> 请先阅读仓库里的 `docs/PROJECT_CONTEXT.md` 和 `README.md`，确认当前 Git 状态后再开始。Orbit Nav 是一个 React + TypeScript + Vite 的开发者/创作者导航页。当前 MVP 已完成并已推送到 GitHub。请遵守“一次完成一个小功能、验证后立即 commit”的节奏。Rust 只用于后续 Cloudflare Worker 的动态内容 API，不要为了首屏渲染引入 Rust。先从文档里的“下一轮建议”第 1 项开始，先检查现有页面并提出需要调整的地方。
