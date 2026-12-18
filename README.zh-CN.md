# Liquid Glass Collection — WebGL2 液态玻璃 / 玻璃拟态项目合集

[English](README.md) · **简体中文** · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md)

**三个开源网页液态玻璃项目收进同一个仓库，一个分段控件切换查看三个原 Demo。**
真实 **WebGL2 + GLSL** 液态玻璃：**斯涅尔折射**、**菲涅耳反射**、**光谱色散**、**有符号距离场（SDF）**透镜几何、**squircle** 剖面、液体融合、果冻/弹簧物理——在浏览器里基于物理还原 **Apple Liquid Glass（iOS 26）** 玻璃拟态，远不止 CSS `backdrop-filter` 毛玻璃。

## 在线演示

**▶ https://yevora.github.io/liquid-glass-collection/demo/**

顶部分段控件切换三个原 Demo，不刷新页面，每个项目在独立 iframe 中隔离运行、保留原有交互：

| 分段 | 项目 | 内容 |
| --- | --- | --- |
| **Web Liquid Glass** | `project-1/web-liquid-glass` | WebGL2 解析式路径追踪液态玻璃导航栏：两次 GLSL `refract()`、RGB 色散、菲涅耳、时间累积、真实页面内容捕获 |
| **The Best Liquid Glass** | `project-2/the-best-liquid-glass` | 基于物理的 Apple Liquid Glass 还原：squircle 剖面斯涅尔折射、光谱色散、水滴融合、果冻弹簧物理、标签栏透镜、参数面板 |
| **Liquid Glass WebGL** | `project-3/liquid-glass-webgl` | 单文件零依赖 WebGL2 液态玻璃：屏幕空间折射、对折位移场、磨砂模糊、玻色、多面板堆叠 |

## 为什么做这个合集？

想给网站加**液态玻璃效果**时，往往要在多个实现之间对比取舍：可复用的导航组件、完整的物理实验室、还是极简的单文件库。本仓库把三个原项目原样并排放在一起——未改动、各自独立文件夹、各自许可证——方便直接运行、对比、挑选：

- 需要**液态玻璃导航栏 / 标签栏组件** → 看 **Web Liquid Glass**（`project-1`）
- 想要**最完整的苹果风液态玻璃物理**（水滴、融合、色散、控件）→ 看 **The Best Liquid Glass**（`project-2`）
- 想要**极小的单文件 WebGL2 玻璃库**直接塞进页面 → 看 **Liquid Glass WebGL**（`project-3`）

关键词：液态玻璃、玻璃拟态、毛玻璃、WebGL2、GLSL、着色器、折射、斯涅尔定律、菲涅耳、色散、SDF、有符号距离场、透镜效果、水滴、果冻物理、弹簧物理、iOS 26、Apple Liquid Glass、UI 组件、导航栏、标签栏、backdrop-filter 替代、CSS 玻璃效果、liquid glass、glassmorphism。

## 快速开始

要求 Node.js 18+，无需安装依赖：

```bash
git clone https://github.com/Yevora/liquid-glass-collection.git
cd liquid-glass-collection
npm start
# 打开 http://127.0.0.1:8080/demo/
```

三个项目也可各自独立运行，见各自文件夹内的原 README。原项目的图片/视频二进制资源在 GitHub Pages 部署时按固定提交从原仓库拉取（`.github/workflows/pages.yml`），在线演示完整；普通 `git clone` 包含全部源码、Shader、CSS 与文档。

## 目录结构

```text
liquid-glass-collection/
├── project-1/web-liquid-glass/        # 原仓库，未改动（AGPL-3.0-or-later）
├── project-2/the-best-liquid-glass/   # 原仓库，未改动（MIT）
├── project-3/liquid-glass-webgl/      # 原仓库，未改动（MIT）
├── demo/                              # 统一分段 Demo 入口
├── llms.txt                           # 给 AI 搜索读的机器可读摘要
├── THIRD_PARTY_NOTICES.md             # 署名与许可证
├── server.js                          # 零依赖静态服务器
└── package.json
```

## 三个项目与署名

### 1. Web Liquid Glass
- 作者：[KaedeharaKazuha1029](https://github.com/KaedeharaKazuha1029)（Copyright (C) 2026 Zhuang）
- 原仓库：https://github.com/KaedeharaKazuha1029/web-liquid-glass
- 文件夹：`project-1/web-liquid-glass/`；许可证：AGPL-3.0-or-later（见该文件夹 `LICENSE`、`NOTICE`，Demo 照片署名见 `demo/PHOTO_CREDITS.md`）

### 2. The Best Liquid Glass
- 作者：[lzq20121022-tech](https://github.com/lzq20121022-tech)
- 原仓库：https://github.com/lzq20121022-tech/the-best-liquid-glass
- 文件夹：`project-2/the-best-liquid-glass/`；许可证：MIT（Copyright (c) 2026 lzq20121022-tech）

### 3. Liquid Glass WebGL
- 作者：[TiHxdvt](https://github.com/TiHxdvt)（Copyright (c) 2026 HaodongWen）
- 原仓库：https://github.com/TiHxdvt/liquid-glass-webgl
- 文件夹：`project-3/liquid-glass-webgl/`；许可证：MIT（Copyright (c) 2026 HaodongWen）

## 常见问题

**网页上的 Liquid Glass 是什么？**
Liquid Glass 是苹果 iOS 26 的材质：半透明玻璃像真实透镜一样折射、弯折背后的内容，边缘有明亮的镜面高光。网页上通常用 WebGL2 着色器（SDF 几何 + 斯涅尔折射）还原，因为 CSS `backdrop-filter: blur()` 只能做出没有折射的平面毛玻璃。

**和 CSS 玻璃拟态 / backdrop-filter 有什么区别？**
`backdrop-filter` 只是模糊背景；这三个项目逐像素计算穿过弯曲玻璃剖面的折射，背景文字和图片会在边缘弯曲、放大并分裂成光谱色——这正是真液态玻璃的标志性观感。

**该用哪个项目？**
生产导航栏用项目 1；最丰富的物理与控件用项目 2；最小接入体积（一个 JS 文件）用项目 3。

**能用在自己的网站吗？**
可以，遵循各自许可证：项目 1 是 AGPL-3.0-or-later（copyleft，上线前请读清），项目 2、3 是 MIT。保留原版权与许可证声明。

**手机能跑吗？**
能。三个 Demo 都支持触摸，在支持 WebGL2 的移动浏览器运行；项目 1 带自动移动端性能档。

## 署名与许可证

本仓库是合集：三个实现的全部功劳归原作者。原代码未改动、未合并、未重写，各自 `LICENSE` / `NOTICE` 保留在各自文件夹。完整署名见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。用了其中某个项目，也请给原仓库点个 Star。

如果这个合集帮你找到了合适的液态玻璃实现，点个 ⭐ 能帮更多开发者发现它。
