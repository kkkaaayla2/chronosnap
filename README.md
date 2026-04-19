# Chronosnap

**AI 相框 × 语音故事 × 情绪图谱 — 重新定义你和照片的关系**

Chronosnap 拒绝做冰冷的图库。它倾听你讲述那一刻的发生，感知画面背后的悲喜，将散落的瞬间，串联成一条随时可以回放的鲜活时间线。

## Features

- **AI Frame** — 智能相框自动为照片生成诗意文案与情绪标签
- **Voice Story** — 用语音记录照片背后的故事，随时回放
- **Emotion Map** — 通过情绪图谱可视化你的心情变迁
- **Timeline Calendar** — 按时间线、地点、情绪筛选回忆
- **Share** — 一键分享带有故事与相框的照片卡片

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
