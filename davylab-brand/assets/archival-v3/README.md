# DAVYLAB · 方案 A / Archival Monograph Lab V3.0

融合 AI、视觉设计与独立开发的个人创作品牌。理性洞察世界，以设计呈现知识。把想法，做成能用的工具。

## 核心配方（附件原值）
| Role | Name | HEX | Usage |
|---|---|---|---|
| Primary Ink | Obsidian Ink 曜石墨 | #0D1321 | Logo、刊头、标题与正文 |
| Paper Base | Archival Paper 藏书暖白 | #F6F4EE | 刊头、头像、阅读纸面 |
| Structural Accent | Antique Brass 古铜金 | #BFA065 | 门窗光廊、细框、分割线 |
| Metadata Brass | Deep Brass 深古铜 | #987C46 | 浅底英文副标（见下方对比度限制） |
| Focal Signal | Signal Vermilion 朱砂信号点 | #D83A2E | 门窗 D 右下角／印章落款点，唯一视觉焦点 |

字体：Cinzel 700 字距 0.10–0.12em；中文刊头 Noto Serif CJK SC / Source Han Serif SC / Songti SC 700；Inter 600 大写技术元数据，字距 0.12–0.15em。

## 原始资产
- [刊头 SVG](svg/davylab-editorial-masthead-v3.svg) 2048×302。
- [门窗 D 浅底](svg/davylab-portal-d-light.svg) / [深底](svg/davylab-portal-d-dark.svg)，透明。
- [曜石头像](svg/davylab-avatar-obsidian.svg) / [藏书头像](svg/davylab-avatar-archival.svg) 1024×1024。
- [浅底印章](svg/davylab-stamp-light.svg) / [深底印章](svg/davylab-stamp-dark.svg) 1200×520。印章原版固定 VOL.26；不得误作真实刊期编号。
- 原附件七个 PNG 已检查尺寸及解码；原始 PNG 已按 SHA-256 核验并同步至 png/。[预期原件 SHA-256](PNG-SHA256SUMS.txt)。
- SVG 文字依赖本机字体；优先使用附件 PNG 进行生产级固定渲染，不自行重新绘制。

## Web/App 次级背书
参见 [CSS](endorsement.css)。产品独立身份优先；仅 By DAVYLAB 或 DAVYLAB 出品，不必使用整块印章。产品自有配色及功能保留。旧母品牌标识、旧配色与历史素材已停用，仅留 Git 历史归档；禁止作为现行品牌依据。
**可访问性备注（独立计算）**：#987C46 在 #F6F4EE 上对比度约 3.60:1，不满足普通小字 4.5:1；保留原色值供装饰及符合 3:1 的大字使用，普通小字使用 #0D1321 或另行核验的深色。不要修改附件原始图形。附件所述对比度达标不能视为实测通过。

## 适用范围
AI 探索、学习、创造、实践、各类自有应用开发及开源工具。方案 B 并行，见 [A/B 分流](../../references/BRAND-ROUTING.md)。唯一有效入口：[BRAND-CURRENT.json](../../../BRAND-CURRENT.json)。本目录仅在方案 A 场景按需读取。
