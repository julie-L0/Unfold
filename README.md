# Unfold

一个帮助用户在急性焦虑发作时完成认知拆解的 React Web MVP。

不讲道理、不给方案、不劝乐观。核心机制是「注意力锚定 + 链式变量拆解」：用仪式化的卡牌推演，把「必然迎来最坏结局」的自动负向推演，拆成一条由多个独立条件叠加而成的链条。

推演结束后生成一个三张牌的塔罗牌阵存入复盘架，事后可回填真实结局。

## 当前状态

功能原型阶段。AI pipeline 已跑通，正式 UI、滑卡交互和本地存储仍在补全。

已实现的主流程：

```txt
输入 → 事件解析 → 确认卡 → 变量卡推演 → 里程碑卡 → 三张塔罗牌阵
```

## 目录结构

```txt
demo/       React + Vite 前端工程
hardware/   ESP32 手势与心率适配层（与 demo 隔离，尚未接入）
docs/       PRD、页面规格、设计语言、工作日志
```

## 本地运行

```bash
cd demo
npm install
cp .env.example .env.local   # 填入 VITE_DEEPSEEK_API_KEY
npm run dev
```

主页面 `http://localhost:5173/`，Prompt 调试页 `http://localhost:5173/dev`。

详见 [demo/README.md](demo/README.md)。

## 安全说明

当前前端直连 DeepSeek，仅用于本地验证。API key 通过 `demo/.env.local` 注入，不进仓库。公开部署前必须改为后端中转，否则 key 会随构建产物泄露。

## 文档

- [产品需求文档](docs/prd.md)
- [页面规格](docs/page-specs.md)
- [设计语言](docs/design-language.md)
- [测试场景](docs/test-scenarios.md)
- [工作日志](docs/worklogs/)
- [硬件适配](hardware/README.md)
