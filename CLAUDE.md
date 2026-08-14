# Unfold Project Guidelines

## 项目定位

Unfold 是一个 React Web MVP，用于帮助用户在急性焦虑发作时，通过仪式化卡牌推演完成注意力锚定和链式变量拆解。

开发时以 `docs/prd.md` 为产品逻辑准绳，以 `docs/page-specs.md` 和 `docs/design-language.md` 为视觉准绳。

## 当前 MVP 范围

必须包含：

- 首页入口卡
- 文字输入页
- AI 事件解析确认卡
- 变量卡推演流程
- 里程碑卡
- 三张塔罗结果牌阵
- 复盘页时间线
- localStorage 本地存储
- 真实结局回填

暂不做：

- React Native / Expo 迁移
- 后端服务
- 用户账号
- 云同步
- 完整模式分析
- 社交或分享功能
- 推送通知

## 代码结构约定

`demo/src` 下按职责拆分：

```txt
src/
  app/          应用状态、流程编排
  components/   页面和可复用 UI 组件
  engine/       AI client、prompts、pipeline
  storage/      localStorage 读写
  data/         静态数据
  styles/       样式拆分（需要时）
```

不要把 AI prompt、API 请求、页面 JSX、localStorage 逻辑继续堆在 `App.jsx` 里。

## 安全约束

- API key 不得硬编码进源码。
- 本地开发使用 `demo/.env.local`，变量名使用 `VITE_DEEPSEEK_API_KEY`。
- `.env.local` 不得提交或复制进文档。
- 当前前端直连 DeepSeek 仅限本地 MVP 验证；公开部署前必须改为后端中转。

## 视觉与交互约束

- 使用深色、低饱和、平面设计。
- 不使用玻璃拟态、3D、写实插画、可爱风、医疗 UI、赛博霓虹。
- 卡牌交互应靠慢节奏、呼吸光、留白和文字流式浮现营造仪式感。
- 不加入 AI 安慰聊天、行动建议、强行乐观文案。

## 验证要求

每次代码修改后至少运行：

```bash
npm run build
```

涉及 lint 规则或明显 JS/React 改动时也运行：

```bash
npm run lint
```

涉及 UI 体验改动时，需要启动本地页面并手动检查核心路径。
