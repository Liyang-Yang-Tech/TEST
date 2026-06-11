---
name: GameHub
description: 3A游戏推荐榜单 — 动态主题引擎驱动的沉浸式视觉系统
colors:
  abyss-black: "#050810"
  void-glass: "#0f1226"
  void-glass-hover: "#141832"
  observatory-blue: "#4da6ff"
  void-purple: "#7c5cf0"
  starlight-white: "#eef2f9"
  nebula-gray: "#8893b0"
  deep-nebula: "#525e7a"
  golden-signal: "#d4a02c"
typography:
  display:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', 'Helvetica Neue', sans-serif"
    fontSize: "clamp(1.7rem, 3.8vw, 2.6rem)"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.6px"
  headline:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', 'Helvetica Neue', sans-serif"
    fontSize: "clamp(1.4rem, 3vw, 2rem)"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.3px"
  title:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', 'Helvetica Neue', sans-serif"
    fontSize: "clamp(1.1rem, 2.2vw, 1.4rem)"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.3px"
  body:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', 'Helvetica Neue', sans-serif"
    fontSize: "0.91rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', 'Helvetica Neue', sans-serif"
    fontSize: "0.73rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "0.3px"
rounded:
  sm: "12px"
  md: "18px"
  lg: "22px"
  pill: "26px"
  full: "36px"
spacing:
  xs: "7px"
  sm: "14px"
  md: "22px"
  lg: "38px"
  xl: "64px"
components:
  button-primary:
    backgroundColor: "{colors.observatory-blue}"
    textColor: "#ffffff"
    rounded: "{rounded.pill}"
    padding: "11px 26px"
  card-glass:
    backgroundColor: "rgba(15,18,38,0.72)"
    textColor: "{colors.starlight-white}"
    rounded: "{rounded.md}"
  chip-filter:
    backgroundColor: "rgba(77,166,255,0.12)"
    textColor: "{colors.observatory-blue}"
    rounded: "{rounded.pill}"
---

# Design System: GameHub

## 1. Overview

**Creative North Star: "The Neon Observatory"**

GameHub 是一个天文台——用户透过深空玻璃，观测50颗星辰（3A游戏）。每颗星辰有独特的光谱（主题色），点击任意星辰，整个观测站的辉光、滤镜、氛围即时切换为该星辰的光谱特征。深色背景不是「暗色模式」，而是宇宙底色；辉光不是装饰，而是导航信号。

核心美学哲学：**暗色承载光影，辉光传递信息，玻璃制造距离感。** 用户与游戏之间不是列表与数据的工具关系，而是观测者与被观测者之间的审美距离——透过一层玻璃拟态材质，保持「近在咫尺但触不可及」的渴望感。

系统明确拒绝：SaaS白底蓝调模板、极简冷淡排版、AI模型中泛滥的 beige/cream 暖色背景、卡片网格的机械重复。这里没有「hero-metric 数字统计模板」，没有 tiny uppercase 眉毛标签。

**Key Characteristics:**
- **深空底色**：`#050810` 接近纯黑但有微妙蓝移，避免死黑色
- **辉光层级**：阴影被主题色辉光取代——深度通过辉光的强度和扩散半径表达
- **玻璃拟态**：卡片和导航使用 `backdrop-filter: blur()` 制造空间层次
- **动态主题**：50款游戏各自拥有独立的光谱特征（主色+辉光），全局CSS变量即时切换
- **暖色锚点**：在蓝紫冷调系统中引入金色信号色（`#d4a02c`），用于评分高亮和特殊标记

## 2. Colors

冷色调主导，金色为暖色锚点。蓝色观测主色在 ≤15% 的屏幕面积上出现，辉光承担剩余的视觉权重。

### Primary
- **Observatory Blue** (`#4da6ff`): 主强调色。导航Logo、链接、激活态按钮、辉光、评分徽章。出现在用户注意力最集中的位置。不铺满，不滥用——稀有感本身就是信号。
- **Void Purple** (`#7c5cf0`): 渐变伙伴。与 Observatory Blue 组成 `linear-gradient(135deg, #4da6ff, #7c5cf0)`，用于主按钮和强调渐变文字。单独不出现，始终与蓝色成对。

### Secondary
- **Golden Signal** (`#d4a02c`): 暖色锚点。最高评分标记（9.5+）、特别推荐标识、"年度游戏"类徽章。在冷色海洋中作为稀有信号，出现频率 ≤3%。克制使用——金色泛滥则失去信号意义。

### Neutral
- **Abyss Black** (`#050810`): 页面底色。固定在最底层（`z-index: -2`），通过双层伪元素系统承载背景图片和渐变叠加。不直接作为任何UI元素的背景。
- **Void Glass** (`rgba(15, 18, 38, 0.72)`): 卡片、面板的玻璃表面。半透明+模糊，在 Abyss Black 之上制造第一层空间深度。
- **Void Glass Hover** (`rgba(20, 24, 50, 0.88)`): 卡片悬停态。更亮、更不透明，模拟「靠近光源」的物理直觉。
- **Starlight White** (`#eef2f9`): 正文色。略带蓝移的冷白，在深色背景上阅读舒适。对比度 ≥12:1（对 `#050810`），远超 WCAG AAA 标准。
- **Nebula Gray** (`#8893b0`): 辅助文字。描述、元数据、次要导航。对比度 ≥5.5:1，满足 AAA 大文本标准。
- **Deep Nebula** (`#525e7a`): 最弱文字。版权信息、水印、骨架屏。仅用于不需要用户阅读的信息，对比度约 3.5:1——低于标准，不得用于功能文本。

### Named Rules

**The Observatory Rule.** 主色 Observatory Blue 出现在 ≤15% 的任意屏幕面积。它的力量来自稀有性，不是覆盖率。全屏蓝色 = 没有蓝色。

**The Golden Signal Rule.** Golden Signal (`#d4a02c`) 仅用于评分 ≥9.5 的游戏或「年度游戏」级别徽章。在50款游戏中出现不超过5次。金色泛滥则信号失效。

**The Glass Depth Rule.** 所有半透明表面（卡片、导航、弹窗）必须叠加 `backdrop-filter: blur()`。透明度 + 模糊 = 玻璃；透明度无模糊 = 脏污。

## 3. Typography

**Display Font:** System UI — -apple-system, BlinkMacSystemFont, Segoe UI, PingFang SC, Microsoft YaHei, Helvetica Neue, sans-serif
**Body Font:** Same system stack
**Label/Mono Font:** Same system stack

**Character:** 系统字体栈优先，确保中英文混排的清晰度和加载性能。单一字体族通过 weight（400/600/700/800/900）和 size 制造层次，而非多字体对比。面向硬核玩家的设计：不需要衬线体的「人文温度」，系统字体的中性精确本身就是态度。

### Hierarchy
- **Display** (700, `clamp(1.7rem, 3.8vw, 2.6rem)`, 1.2): 页面主标题。首页 "探索次世代游戏艺术" 的史诗宣言。只用一次，不重复。
- **Headline** (700, `clamp(1.4rem, 3vw, 2rem)`, 1.2): 区块标题。分类筛选、相关推荐、排行榜标题。
- **Title** (700, `clamp(1.1rem, 2.2vw, 1.4rem)`, 1.2): 卡片标题、详情页游戏名。与 Display/Headline 的区分在于场景，而非仅尺寸。
- **Body** (400, `0.91rem`, 1.65): 正文。描述、详情段落。最大行宽 68 字符（中文约 34 字）。
- **Label** (600, `0.73rem`, 1.3, `letter-spacing: 0.3px`): 徽章、标签、筛选按钮、表头。全大写时 tracking 增至 1px。

### Named Rules

**The Single Family Rule.** 整个系统使用单一系统字体栈。不引入 web font——零额外加载、零 FOIT/FOUT、零字体对抗。深度通过 weight 和 spacing 创造，不通过字体对比创造。

**The Gradient Title Exception.** Display 级标题允许 `background-clip: text` 渐变填充（Observatory Blue → Void Purple）。这是唯一合法的渐变文本场景——仅限 h1，仅限首页 hero。所有其他标题、正文、标签使用纯色。

## 4. Elevation

辉光层级系统。在深色背景上，传统 `box-shadow` 的暗影不可见且不自然。GameHub 使用**主题色辉光**来表达深度——元素越靠近用户，辉光越亮、扩散半径越大。

### Glow Vocabulary
- **Ambient Glow** (`0 0 32px rgba(77, 166, 255, 0.18)`): 默认卡片辉光。静态时极微弱，仅暗示「这片玻璃是可交互的」。
- **Signal Glow** (`0 0 40px rgba(77, 166, 255, 0.40)`): 悬停/激活辉光。卡片 hover、导航展开、按钮焦点——用户注意力被辉光信号引导。
- **Game-Specific Glow** (动态注入): 每款游戏拥有自定义辉光颜色和强度。Elden Ring 的金色辉光 (`rgba(201,157,74,0.55)`)、DOOM Eternal 的血红辉光 (`rgba(255,0,0,0.58)`)。主题切换时全局辉光变量同步更新。

### Named Rules

**The No-Dark-Shadow Rule.** 禁止在深色背景上使用暗色 `box-shadow`。深度用辉光表达，不是阴影。唯一的例外是 `0 8px 40px rgba(0,0,0,0.35)` 的 lift 阴影，它与辉光叠加使用，提供「卡片抬升」的物理暗示。

**The Glow-Scaling Rule.** 辉光扩散半径与元素尺寸成正比。卡片 (≤300px): 28-40px；轮播 hero (≥400px 高): 48-64px。辉光不应溢出元素边界超过20%。

## 5. Components

### Buttons
- **Shape:** 胶囊形，`border-radius: 26px`。全圆角消除方向性——按钮不是箭头，是动作入口。
- **Primary:** Observatory Blue → Void Purple 渐变背景，白色文字，主题色辉光 `box-shadow`。hover 时上移 2px + 辉光增亮。
- **Outline:** 透明背景，1.5px 半透明边框，Observatory Blue 文字。hover 时边框变为主色 + 浅蓝背景 + 上移 2px。
- **Transition:** `0.18s cubic-bezier(0.4, 0, 0.2, 1)` — 快且柔，不拖沓。

### Chips / Filter Pills
- **Style:** 半透明 Observatory Blue 背景 (`rgba(77,166,255,0.12)`)，主色文字，无边框。
- **Inactive:** 透明背景，1px 半透明边框，Nebula Gray 文字。
- **Active:** 蓝色背景徽章式，主色文字 + 主色边框。

### Cards
- **Corner Style:** `border-radius: 18px`（大屏），`14px`（移动端）。
- **Background:** Void Glass (`rgba(15,18,38,0.72)`)，`backdrop-filter: blur(12px)`。
- **Border:** `1px solid rgba(255,255,255,0.06)` — 极细半透白边框，给予玻璃材质「厚度感」。
- **Hover:** 上移 4-8px + 辉光增强 + Void Glass Hover 背景 + 边框变为主色透明度 + 底部主题色光条展开。
- **Internal Padding:** `14px 16px`（卡片体内边距）。

### Navigation
- **Style:** 固定悬浮胶囊，`top: 14px`，水平居中。`border-radius: 36px`（完整胶囊）。
- **Background:** 深色半透明 `rgba(8,11,26,0.78)`，`backdrop-filter: blur(24px)` 强模糊。
- **Links:** 内边距 `7px 16px`，`border-radius: 22px`。hover/active 时浅蓝背景 + 主色文字。
- **Mobile:** 滑入式侧边栏，全高，28px 强模糊背景。

### Hero Carousel
- **Shape:** `border-radius: 22px`，`overflow: hidden`。
- **Slide:** 全宽，`min-height: 440px`（桌面）。游戏背景图片 + 底部渐变遮罩。
- **Info Overlay:** 绝对定位，底部左对齐，最大宽度 600px。标题白色 800 粗体，评分徽章半透明底。
- **Controls:** 圆形半透明按钮，hover 时主色辉光。
- **Dots:** 小圆点指示器，active 时主色填充 + 1.35× 缩放。

### Ranking Table
- **Shape:** `border-radius: 18px` 容器，`overflow-x: auto` 支持横向滚动。
- **Header:** 浅蓝背景 (`rgba(77,166,255,0.04)`) + 主色文字 + 大写 tracking。
- **Rows:** hover 时浅蓝背景。前三名金/银/铜渐变徽章。
- **Game Cell:** 缩略图 (48×64px) + 标题 + 副标题的双行布局。

### Rating Hero
- **Shape:** `border-radius: 12px`，Void Glass 背景 + 边框。
- **Big Score:** 超大渐变数字 (`2.8rem`, 900 weight) — Observatory Blue → Void Purple。
- **Detail:** 评分人数、平台信息以 Nebula Gray 小字显示。

## 6. Do's and Don'ts

### Do:
- **Do** 使用主题色辉光替代阴影来表达深度。暗色背景 + 暗阴影 = 不可见。
- **Do** 保持 Observatory Blue 覆盖率 ≤15%。稀有感 = 高级感。
- **Do** 每张卡片使用 `backdrop-filter: blur()` 叠加 `1px solid rgba(255,255,255,0.06)` 边框——没有边框的玻璃看起来像脏污。
- **Do** 标题使用 `text-wrap: balance` 确保行长度均匀。
- **Do** 为所有动画提供 `@media (prefers-reduced-motion: reduce)` 降级方案。
- **Do** Golden Signal 仅在顶级评分（≥9.5）时使用，每页出现 ≤3 次。
- **Do** 使用 `clamp()` 实现流体字号，避免断点级联。

### Don't:
- **Don't** 使用 `border-left` 或 `border-right` 大于 1px 的彩色侧边条纹。这是 AI 生成代码的标志性模式。
- **Don't** 在非 Display 标题上使用 `background-clip: text` 渐变文字。仅首页 h1 例外。
- **Don't** 使用 beige/cream/sand/parchment 暖色背景。这是 2025-2026 AI 设计模型最泛滥的底色。暗色是 GameHub 的身份。
- **Don't** 添加 tiny uppercase tracked 眉毛标签 ("ABOUT" / "FEATURES" / "PROCESS") 在每个区块上方。这是 AI 脚手架，不是设计。
- **Don't** 使用 SaaS hero-metric 模板（大数字+小标签+渐变强调+统计卡片）。排行榜页面已有数据，但它们是真正的游戏数据，不是空洞的「10K+ Users」。
- **Don't** 堆叠嵌套卡片。卡中卡是懒设计的标志。
- **Don't** 使用 `z-index: 999` 或 `9999`。构建语义化 z-index 层级：dropdown → sticky → modal → toast。
- **Don't** 使用玻璃拟态（blur + 半透明）作为纯装饰。每次使用必须有功能性目的——区分层级、暗示可交互性、或制造审美距离。
