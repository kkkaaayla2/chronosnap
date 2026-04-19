# Chronosnap

**AI 相框 × 语音故事 × 情绪图谱 — 重新定义你和照片的关系**

Chronosnap 拒绝做冰冷的图库。它倾听你讲述那一刻的发生，感知画面背后的悲喜，将散落的瞬间，串联成一条随时可以回放的鲜活时间线。

## 功能亮点

- **AI 相框** — 智能相框自动为照片生成诗意文案与情绪标签
- **语音故事** — 用语音记录照片背后的故事，随时回放
- **情绪图谱** — 通过情绪图谱可视化你的心情变迁
- **时间线日历** — 按时间线、地点、情绪筛选回忆
- **分享** — 一键分享带有故事与相框的照片卡片

## 项目结构

```
chronosnap/
├── prototype/          # 交互原型（HTML）
│   ├── index.html      # 原型总览 & 交互查看器
│   ├── landing.html    # 欢迎页
│   ├── signin.html     # 登录
│   ├── camera.html     # 拍照
│   ├── album.html      # 相册选择
│   ├── edit-*.html     # 编辑流程（AI 相框、语音、结果）
│   ├── calendar*.html  # 日历 & 地点筛选
│   ├── story-detail.html
│   ├── success.html
│   └── profile.html
└── miniprogram-1/      # 微信小程序源码
```

## 交互原型

交互原型展示了完整的用户操作流程，支持可点击热区和页面间导航。

**在线演示**：[prototype-cyan-xi.vercel.app](https://prototype-cyan-xi.vercel.app)

### 使用方式

1. 打开在线演示或本地访问 `prototype/index.html`
2. 点击任意屏幕卡片，打开全屏交互查看器
3. 跟随红色脉冲圆点，体验完整的应用流程
4. 使用方向键或两侧按钮浏览所有页面

## 技术栈

- **原型**：原生 HTML / CSS / JavaScript
- **小程序**：微信小程序（TypeScript + WXML + LESS）
- **部署**：Vercel

---

# Chronosnap (English)

**AI Frame × Voice Story × Emotion Map — Redefine your relationship with photos**

Chronosnap refuses to be a cold photo gallery. It listens to your stories behind each moment, senses the emotions within every frame, and weaves scattered snapshots into a vivid timeline you can revisit anytime.

## Features

- **AI Frame** — Automatically generates poetic captions and emotion tags for your photos
- **Voice Story** — Record the story behind your photos with voice, replay anytime
- **Emotion Map** — Visualize your emotional journey through an emotion map
- **Timeline Calendar** — Filter memories by timeline, location, or emotion
- **Share** — Share photo cards with stories and frames in one tap

## Project Structure

```
chronosnap/
├── prototype/          # Interactive prototype (HTML)
│   ├── index.html      # Prototype overview & interactive viewer
│   ├── landing.html    # Welcome screen
│   ├── signin.html     # Sign in
│   ├── camera.html     # Camera capture
│   ├── album.html      # Album picker
│   ├── edit-*.html     # Edit flow (AI frame, voice, result)
│   ├── calendar*.html  # Calendar & place filter
│   ├── story-detail.html
│   ├── success.html
│   └── profile.html
└── miniprogram-1/      # WeChat Mini Program source
```

## Prototype

The interactive prototype showcases the full user flow with clickable hotspots and screen-to-screen navigation.

**Live Demo**: [prototype-cyan-xi.vercel.app](https://prototype-cyan-xi.vercel.app)

### How to Use

1. Open the live demo or `prototype/index.html` locally
2. Click any screen card to open the full-size interactive viewer
3. Follow the red pulsing dots to navigate through the app flow
4. Use arrow keys or side buttons to browse all screens

## Tech Stack

- **Prototype**: Vanilla HTML / CSS / JavaScript
- **Mini Program**: WeChat Mini Program (TypeScript + WXML + LESS)
- **Deployment**: Vercel

## License

MIT
