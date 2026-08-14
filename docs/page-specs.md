# Unfold — 页面视觉说明 & 生图 Prompt

> 用途：每个页面/状态的布局描述 + AI 生图 prompt，生成效果图后贴入对应位置
> 风格基准：参照 Astral_Ritual_Design_Language.md

---

## 1. 首页（入口卡 + 呼吸光圈）

### 布局描述

- 全屏深色背景（#090A12 → #161226 渐变，极低透明度星云纹理）
- 屏幕正中央一张卡片，竖向，占屏幕约 60% 高度
- 卡片样式：深紫底（#171424）+ 单层极细金线边框（#D9B45C, 1px）
- 卡片正面内容极简：中央一个几何图腾（同心圆/星轨纹样），无其他文字
- 滑动时对应方向文字渐显在卡片外侧屏幕空间（左侧"开始推演"/ 右侧"复盘回顾"），默认态不可见
- 卡片周围四层呼吸光圈（紫色辉光 #6F6AE8），缓慢 5-7 秒脉动
- 无其他 UI 元素（无顶栏、无底栏、无按钮）

### 生图 Prompt

```
Mobile app home screen, dark midnight blue background (#090A12) with subtle nebula texture, single vertical tarot-style card centered on screen, card has deep purple matte background (#171424) with thin gold border (1px, #D9B45C), minimal geometric constellation symbol in center of card, NO text anywhere on the card or screen — completely clean, soft purple breathing glow (#6F6AE8) pulsing around card edges in concentric rings, no other UI elements, flat design, cosmic minimalism, restrained luxury, calm meditation atmosphere, premium mobile UI, no 3D, no realism
```

### 效果图

（待贴入）

---

## 2. 文字输入页

### 布局描述

- 全屏深色背景（同首页）
- 非卡牌形态，安静的输入空间
- 屏幕上部 1/3 留白，中部偏上一行极淡次文字（#A8A0B8）作为 placeholder 引导
- 输入区域：无明显边框，文字直接浮于深色背景上，暖白色（#F2E9D8）
- 右下角一个极简圆形提交按钮（✓），金色描边
- 底部呼吸光圈微弱存在（比首页更淡），保持氛围连续
- 整体感觉：深夜里安静地写字

### 生图 Prompt

```
Mobile app text input screen, dark midnight blue background with subtle star texture, minimalist layout, upper third is empty space, center shows faint placeholder text in muted lavender (#A8A0B8), user input text in warm white (#F2E9D8) floating on dark background with no visible text field border, small circular confirm button with thin gold outline in bottom right corner, very subtle purple glow at bottom edge, flat design, no card element, feels like writing quietly in the dark, cosmic minimalism, premium mobile UI, elegant typography, calm atmosphere, no 3D, no realism
```

### 效果图

（待贴入）

---

## 3. 转场（洗牌动画）

### 布局描述

- 全屏深色背景
- 屏幕中央偏下一叠卡片（背面朝上，星轨几何纹样 + 金线边框）
- 几张卡从牌堆飞起，在空中以不同高度和角度缓慢旋转
- 旋转后以新顺序柔和地落回牌堆归位
- 整个过程表达"打乱重排"，动作慢、轻柔、仪式感
- 呼吸光圈此时完全启动，浮起的卡片周围有紫色辉光
- 归位完成后顶部一张翻转为正面（过渡到推演页）

### 生图 Prompt

```
Dark midnight blue screen, a neat stack of tarot cards at center bottom area. Three cards have lifted off the stack and float above it at slightly different heights and gentle rotation angles — one turning slowly, one drifting slightly to the side, one hovering just above the stack about to land back. The floating cards show their backs with constellation patterns and thin gold borders. The sense is these cards just rose up, shuffled their order mid-air with a slow spin, and are settling back down into the stack in a new arrangement. Motion is gentle, unhurried, and graceful — like a slow-motion card trick. Soft purple glow around the floating cards, stack below has subtle golden edge glow. Flat design, calm ritual feeling, no fast action, no explosion, no scatter across full screen, no hands, premium mobile UI, astral ritual atmosphere, no 3D, no realism
```

### 效果图

（待贴入）

---

## 4. 推演页 — 变量卡默认态

### 布局描述

- 全屏深色背景，呼吸光圈常驻
- 屏幕中央一张变量卡，占屏幕约 55% 高度
- 卡片：深紫底（#171424）+ 单层金线边框 + 四角极细装饰纹样
- 卡面内容（文字流式浮现中）：
  - 中央：标题（变量描述），暖白色，仅此一行文字
  - 底部：一个小型几何符号（装饰用）
- 卡片以外的屏幕区域无任何文字（选项文字只在滑动时才出现在卡片外侧）
- 卡片轮廓呼吸灯效果（紫色辉光缓慢脉动）
- 左上角极小的退出图标（×或←），金色描边，低调

### 生图 Prompt

```
Mobile app card game screen, dark midnight blue background with subtle nebula texture, single vertical tarot-style card centered on screen occupying about 55% height, card has deep purple matte background (#171424) with thin gold border and delicate corner ornaments, card shows ONLY a warm white title text centered (single line, the variable description), small geometric symbol at card bottom as decoration, NO other text visible anywhere on screen — no left/right option text, no hint text, no labels, soft purple breathing glow pulsing around card edges, tiny gold exit icon in top left corner of screen, flat design, Reigns-style card game feel but at rest state before any swipe, cosmic minimalism, astral ritual atmosphere, premium mobile UI, no 3D, no realism
```

### 效果图

（待贴入）

---

## 5. 推演页 — 滑动中状态

### 布局描述

- 与默认态相同的背景和光圈
- 卡片以底部中心为轴，在 2D 平面内顺时针旋转约 12 度（右滑示例）
- 卡片本身保持完全平整的矩形，无任何透视变形、无弯曲、无扭曲
- 底部锚点不动，只有卡片顶部向右摆动
- 选项文字位置：出现在卡片右上方的屏幕空间（卡片顶部摆开后露出的区域），垂直居中于卡片上半部分对应的高度
- 文字暖白色，透明度随旋转角度增加而提高
- 右侧辉光增强
- 左侧屏幕完全空白

### 生图 Prompt

```
Mobile app card swipe interaction, strictly flat 2D illustration, dark midnight blue background. A single rectangular tarot-style card with deep purple flat background and thin gold border. The card is rotated 12 degrees clockwise in the 2D plane, pivoting from its bottom center anchor point — bottom stays fixed, top swings right. THE CARD MUST REMAIN A PERFECT FLAT RECTANGLE — no warping, no bending, no perspective, no 3D distortion whatsoever. Card shows centered title text in warm white. A short line of warm white option text appears in the upper right area of the screen, positioned at the same height as the upper half of the card, in the dark space beside the tilted card top. Soft purple glow on the right side. Left side completely empty and dark. Flat design only, 2D graphic design, no depth, no shadow, no perspective, premium mobile UI, astral ritual atmosphere
```

### 效果图

（待贴入）

---

## 6. 推演页 — 卡片输入态（双击后）

### 布局描述

- 卡片保持在屏幕中央，形态不变（金线边框、四角装饰仍在）
- 卡面内容（标题+符号）淡出消失
- 卡面变为可输入状态：出现光标闪烁，暖白色文字
- placeholder 文案（灰色/淡紫）显示引导
- 卡片底部出现一个小型 ✓ 提交按钮（金色描边）
- 呼吸光圈继续脉动，整体氛围不中断
- 键盘从底部弹起（标准系统键盘）

### 生图 Prompt

```
Mobile app card in text input mode, dark midnight blue background, same card shape centered on screen with thin gold border and corner ornaments intact, but card face content has faded out, now showing a blinking text cursor with warm white input text, faint placeholder text in muted lavender, small gold-outlined confirm button at bottom of card, soft purple breathing glow still pulsing around card, keyboard visible at bottom of screen, flat design, cosmic minimalism, the card itself has become an input field, premium mobile UI, no 3D, no realism
```

### 效果图

（待贴入）

---

## 7. 推演页 — 里程碑卡

### 布局描述

- 屏幕中央一张卡片，略区别于普通变量卡：
  - 背景色更深/偏暖紫（#21192F）
  - 双层边框（外层细金线 + 内层更细金线，间距约 4px）
  - 顶部一个徽章/皇冠式小型装饰图标
  - 暖金色光晕笼罩卡片（区别于普通卡的紫色光）
- 卡面内容：
  - 中央文案："想休息一下还是继续？"（暖白色）
  - 下方三个选项指示（文字或小图标）：继续 / 结束 / 补充
- 整体感觉比普通卡更"重要"、更有仪式感

### 生图 Prompt

```
Mobile app milestone card screen, dark midnight blue background, single card centered but visually distinct from regular cards: deeper warm purple background (#21192F), double-layer thin gold border with small gap between layers, small badge/crown ornament at top of card, warm golden glow around card (instead of purple), card text in warm white asking "rest or continue?" with three subtle option indicators below, feels more ceremonial and important than regular cards, flat design, cosmic minimalism, astral ritual atmosphere, premium mobile UI, no 3D, no realism
```

### 效果图

（待贴入）

---

## 8. 结果牌阵页

### 布局描述

- 全屏深色背景，呼吸光圈偏暖（金+紫混合）
- 屏幕中央三张塔罗牌横向排列，初始为背面朝上
- 牌位从左到右：恐惧本身 / 最大不利 / 希望所在
- 用户点击（或自动逐张）触发翻转，每翻一张卡，下方出现该牌的解读文字
- 三张全部翻完后完整牌阵呈现，解读文字完整展示
- 牌面使用塔罗大阿尔卡纳/小阿尔卡纳的经典意象，配合星轨仪式视觉风格
- 翻转后：左滑回到推演继续补卡 / 右滑回首页

### 生图 Prompt

```
Mobile app tarot reading result screen, dark midnight blue background with warm golden-purple glow, three tarot cards arranged horizontally in the center — left card face-up showing a tarot illustration in flat geometric gold-line art style, middle card mid-flip revealing its face, right card still face-down showing constellation pattern back. Below the revealed cards, warm white text showing the card interpretation. Cards have deep purple matte background with thin gold borders and geometric tarot imagery (tower, swords, pentacles etc rendered in minimal gold linework). Overall feels like receiving a tarot spread reading, mystical but calm, flat design, no 3D, no realism, premium mobile UI, astral ritual atmosphere
```

### 效果图

（待贴入）

---

## 9. 复盘页 — 时间线 tab

### 布局描述

- 深色背景
- 顶部：两个 tab 切换（"时间线" / "模式分析"），当前选中 tab 有金色下划线
- 右上角：返回按钮（金色描边小图标）
- 主体区域：收藏架式网格排列
  - 每格展示一组三张牌叠放的缩略牌阵
  - 每组下方显示日期
  - 已回填真实结局的：有金色验证标记
  - 未完成推演的：半透明/虚线边框区分
- 可纵向滚动浏览全部历史
- 整体感觉：个人塔罗牌收藏架

### 生图 Prompt

```
Mobile app review page with timeline tab active, dark midnight blue background, top has two tabs with gold underline on active tab, small gold back button in top right, main area shows a grid/shelf layout with multiple small stacked tarot card sets (3 cards stacked with slight offset per set), each set has a date below it, some sets have a small gold verification stamp, some appear semi-transparent indicating incomplete, scrollable vertically, feels like a personal tarot card collection shelf, flat design, cosmic minimalism, premium mobile UI, no 3D, no realism
```

### 效果图

（待贴入）

---

## 10. 复盘页 — 模式分析 tab

### 布局描述

- 深色背景，tab 切换到"模式分析"
- MVP 阶段为占位状态：
  - 中央一个几何图腾（与品牌一致的星轨纹样）
  - 下方一行次文字："数据积累中，即将开放"
  - 整体安静、不突兀
- 后续完整版预期：数据可视化（环形图/雷达图风格，展示各维度统计）

### 生图 Prompt

```
Mobile app review page with patterns tab active, dark midnight blue background, tab header showing "Patterns" selected with gold underline, center of screen shows a subtle geometric constellation symbol, below it a single line of muted lavender text saying "coming soon" equivalent, overall quiet and placeholder-like, no data visualizations yet, flat design, cosmic minimalism, premium mobile UI, no 3D, no realism
```

### 效果图

（待贴入）

---

## 11. 翻转卡详情 — 正面（牌阵回顾）

### 布局描述

- 从复盘页点击某组牌阵进入
- 全屏深色背景，三张牌横向排列展示（正面朝上）
- 每张牌下方对应的解读文字
- 牌位标注：恐惧本身 / 最大不利 / 希望所在
- "恐惧本身"那张牌可点击翻转查看背面（真实结局）

### 生图 Prompt

```
Mobile app tarot spread detail view, dark midnight blue background, three tarot cards arranged horizontally all face-up showing geometric gold-line tarot illustrations, below each card a short line of warm white interpretation text, small muted labels above each card indicating their position meaning, warm golden-purple ambient glow, flat design, cosmic minimalism, premium mobile UI, no 3D, no realism
```

### 效果图

（待贴入）

---

## 12. 翻转卡详情 — 背面（真实结局回填）

### 布局描述

- "恐惧本身"那张牌翻转后，视觉风格切换：
  - 背景：羊皮纸/暖黄色（#EEE6D8）
  - 文字：深灰棕（#3A3936）
  - 边框：浅金色
- 卡面内容：
  - 已回填：用户填写的真实结局文字 + 底部"Reality Verified"印章标记
  - 未回填：空白羊皮纸，双击变为输入态
- 翻转形成从"深色推演世界"到"暖色现实世界"的情绪转场
- 另外两张牌（最大不利、希望所在）不翻转

### 生图 Prompt

```
Mobile app single tarot card flipped to back side, warm parchment/aged paper background (#EEE6D8), text in dark warm gray (#3A3936) describing what actually happened, light gold border, subtle stamp or seal at bottom saying "Reality Verified", warm and grounding contrast to the dark front side, flat design, feels like an old journal entry, no dark colors on this side, premium mobile UI, no 3D, no realism
```

### 效果图

（待贴入）

---

## 13. 退出确认弹窗

### 布局描述

- 推演页左上角退出按钮点击后弹出
- 半透明深色遮罩覆盖背景
- 中央一个小型卡片式弹窗：
  - 深紫底 + 金线边框（与卡片体系一致）
  - 文案："推演已保存，可在复盘中继续"（暖白色）
  - 两个按钮：确认退出 / 继续推演（金色描边，文字按钮风格）
- 整体风格与 App 一致，不突兀

### 生图 Prompt

```
Mobile app exit confirmation dialog, dark midnight blue background with semi-transparent overlay, small card-shaped modal in center with deep purple background and thin gold border, warm white text confirming progress is saved, two minimal text buttons with gold outlines (confirm exit / continue), consistent with the app's astral ritual design language, flat design, cosmic minimalism, premium mobile UI, no 3D, no realism
```

### 效果图

（待贴入）
