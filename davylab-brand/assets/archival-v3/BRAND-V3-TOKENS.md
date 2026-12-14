# DAVYLAB Brand System V3.0 — Archival Monograph Lab

> 融合 AI、视觉设计与独立开发的个人创作品牌。理性洞察世界，以设计呈现知识。把想法，做成能用的工具。

## 1. Core Palette (四色藏品配方)

| Role | Name | HEX | Usage |
| :--- | :--- | :--- | :--- |
| Primary Ink | Obsidian Ink (曜石墨) | `#0D1321` | Logo 主体、刊头外框、主标题与正文主墨色 |
| Paper Base | Archival Paper (藏书暖白) | `#F6F4EE` | 公众号刊头底色、浅色版头像、阅读纸面 |
| Structural Accent | Antique Brass (古铜金) | `#BFA065` | 门窗光廊、双框内细线、竖向分割线 |
| Metadata Brass | Deep Brass (深古铜) | `#987C46` | 浅底小字号英文副标（满足 WCAG 可读对比度） |
| Focal Signal | Signal Vermilion (朱砂信号点) | `#D83A2E` | 唯一视觉焦点（门窗 D 右下角信号点 / 印章落款点） |

## 2. Typography Stack

- **Wordmark**: `Cinzel` (700 Bold), letter-spacing `0.10em–0.12em`
- **Chinese Tagline / Editorial Display**: `Noto Serif CJK SC` / `Source Han Serif SC` / `Songti SC` (700 Bold)
- **Technical Metadata**: `Inter` (600 SemiBold), uppercase, letter-spacing `0.12em–0.15em`

## 3. Included Files

### Vector Masters (`svg/`)
- `davylab-editorial-masthead-v3.svg` — 2048×302 公众号刊头矢量母版
- `davylab-portal-d-light.svg` / `davylab-portal-d-dark.svg` — 门窗 D 独立透明矢量标（浅底 / 深底）
- `davylab-avatar-obsidian.svg` / `davylab-avatar-archival.svg` — 1:1 曜石黑 / 藏书白头像矢量版
- `davylab-stamp-light.svg` / `davylab-stamp-dark.svg` — `DAVYLAB 出品 / BY DAVYLAB ●` 工业藏品印章

### Production Retina PNGs (`png/`)
- `davylab-editorial-masthead-v3.png` — **2048×302**（可直接替换原 `davylab-editorial-masthead-v1.png`）
- `davylab-avatar-obsidian-1024.png` / `davylab-avatar-archival-1024.png` — **1024×1024** 公众号/GitHub/App 头像
- `davylab-portal-d-light-1024.png` / `davylab-portal-d-dark-1024.png` — **1024×1024** 透明底独立图形标
- `davylab-stamp-light.png` / `davylab-stamp-dark.png` — **1200×520** 透明底出品印章（用于海报、视频片尾、Web 页脚）

## 4. CSS Endorsement Token (Web / App Footer)

```css
:root {
  --dl-obsidian: #0D1321;
  --dl-archival: #F6F4EE;
  --dl-brass: #BFA065;
  --dl-vermilion: #D83A2E;
}

.dl-endorsement {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font: 600 12px/1.4 "Inter", system-ui, sans-serif;
  letter-spacing: 0.08em;
  color: #526176;
}
.dl-endorsement::after {
  content: "";
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--dl-vermilion);
}
```
