# Liquid Glass Collection — WebGL2 Liquid Glass / Glassmorphism Projects

**English** · [简体中文](README.zh-CN.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md)

**Three original Liquid Glass projects for the web in one repository, with one live segmented demo.**
Real-time **WebGL2 + GLSL** liquid glass: **Snell refraction**, **Fresnel reflection**, **spectral dispersion**, **signed distance field (SDF)** lens geometry, **squircle** profiles, liquid merging, jelly / spring physics — a physically based recreation of **Apple Liquid Glass (iOS 26)** glassmorphism in the browser, far beyond CSS `backdrop-filter` frosted glass.

**液态玻璃合集**：把三个开源的网页液态玻璃（Liquid Glass / 玻璃拟态 / 毛玻璃）项目原样收进同一个仓库，顶部一个分段控件即可切换查看三个原 Demo。每个项目保留在各自独立文件夹中，代码、Shader、资源与许可证均未改动、未合并。

[![Live Demo](https://img.shields.io/badge/Live-Demo-brightgreen)](https://yevora.github.io/liquid-glass-collection/demo/)
[![WebGL2](https://img.shields.io/badge/WebGL2-GLSL%20ES%203.00-blue)](#)
[![Glassmorphism](https://img.shields.io/badge/UI-Glassmorphism%20%2F%20Liquid%20Glass-purple)](#)

## Live Demo

**▶ https://yevora.github.io/liquid-glass-collection/demo/**

Use the segmented control at the top to switch between the three original demos — no page reload, each project runs isolated in its own iframe with its original interactions:

| Segment | Project | What it shows |
| --- | --- | --- |
| **Web Liquid Glass** | `project-1/web-liquid-glass` | WebGL2 analytic path-traced liquid glass navigation bar: two GLSL `refract()` passes, RGB dispersion, Fresnel, temporal accumulation, real page-content capture |
| **The Best Liquid Glass** | `project-2/the-best-liquid-glass` | Physically based Apple Liquid Glass recreation: Snell refraction on a squircle profile, spectral dispersion, liquid droplet merging, jelly spring physics, tab bar lens, parameter panel |
| **Liquid Glass WebGL** | `project-3/liquid-glass-webgl` | Single-file zero-dependency WebGL2 liquid glass: screen-space refraction, fold displacement field, frost blur, glass tint, stacked panels |

## Why this collection?

Searching for a **liquid glass effect for websites** usually means comparing several implementations with different trade-offs: a reusable navigation component, a full physics playground, or a minimal single-file library. This repository keeps all three original projects side by side — unmodified, each in its own folder with its own license — so you can run, compare, and pick the right one:

- Need a **liquid glass navbar / tab bar component**? Start with **Web Liquid Glass** (`project-1`).
- Want the **most complete Apple-style Liquid Glass physics** (droplets, merging, dispersion, controls)? See **The Best Liquid Glass** (`project-2`).
- Want a **tiny single-file WebGL2 glass library** to drop into a page? See **Liquid Glass WebGL** (`project-3`).

Keywords: liquid glass, glassmorphism, frosted glass, WebGL2, GLSL, shader, refraction, Snell's law, Fresnel, dispersion, chromatic aberration, SDF, signed distance field, squircle, lens effect, droplet, jelly physics, spring physics, iOS 26, Apple Liquid Glass, UI component, navigation bar, tab bar, backdrop-filter alternative, CSS glass effect, 液态玻璃， 玻璃拟态， 毛玻璃， 网页玻璃效果， 折射， 色散.

## Quick start

Requirements: Node.js 18+. No dependencies to install.

```bash
git clone https://github.com/Yevora/liquid-glass-collection.git
cd liquid-glass-collection
npm start
# open http://127.0.0.1:8080/demo/
```

Each project can also run independently — see the original README inside each project folder:

```bash
# Project 1: Web Liquid Glass
cd project-1/web-liquid-glass && npm run dev

# Project 2: The Best Liquid Glass
cd project-2/the-best-liquid-glass && npm run serve

# Project 3: Liquid Glass WebGL (static hosting, or open demo.html)
cd project-3/liquid-glass-webgl
```

> Note: image/video binary assets of the original projects are pulled from the original repositories at pinned commits during the GitHub Pages deployment (`.github/workflows/pages.yml`), so the live demo is complete. A plain `git clone` contains all source code, shaders, CSS and docs.

## Repository structure

```text
liquid-glass-collection/
├── project-1/
│   └── web-liquid-glass/        # original repo, unmodified (AGPL-3.0-or-later)
├── project-2/
│   └── the-best-liquid-glass/   # original repo, unmodified (MIT)
├── project-3/
│   └── liquid-glass-webgl/      # original repo, unmodified (MIT)
├── demo/
│   ├── index.html               # unified segmented demo entry
│   ├── style.css
│   └── script.js
├── llms.txt                     # machine-readable summary for AI search
├── THIRD_PARTY_NOTICES.md       # attribution & licenses
├── server.js                    # zero-dependency static server
├── README.md
└── package.json
```

The unified demo loads each original project in an isolated iframe, so their CSS, JavaScript, global variables and WebGL contexts never interfere with each other. Switching segments does not reload the page; a project loads on first selection and keeps its state when you switch back.

## The three projects

### 1. Web Liquid Glass

- **Author**: [KaedeharaKazuha1029](https://github.com/KaedeharaKazuha1029) (Copyright (C) 2026 Zhuang)
- **Original repository**: https://github.com/KaedeharaKazuha1029/web-liquid-glass
- **Folder**: `project-1/web-liquid-glass/`
- **License**: GNU Affero General Public License v3.0 or later (AGPL-3.0-or-later) — see `LICENSE` and `NOTICE` in that folder; demo photos are credited in `demo/PHOTO_CREDITS.md`
- **Highlights**: zero-dependency reusable WebGL2 liquid glass navigation component; captures real page content, two-pass GLSL refraction, edge reverse displacement, 4 paths/pixel + 48-frame temporal accumulation, mobile performance profile

### 2. The Best Liquid Glass

- **Author**: [lzq20121022-tech](https://github.com/lzq20121022-tech)
- **Original repository**: https://github.com/lzq20121022-tech/the-best-liquid-glass
- **Folder**: `project-2/the-best-liquid-glass/`
- **License**: MIT (Copyright (c) 2026 lzq20121022-tech) — see `LICENSE` in that folder
- **Highlights**: physically based, real-time Apple Liquid Glass in pure WebGL2; Snell refraction, 7–16 wavelength spectral dispersion, Fresnel, content-tinted specular rim light, SDF liquid merging, jelly physics, glass controls and tab bar

### 3. Liquid Glass WebGL

- **Author**: [TiHxdvt](https://github.com/TiHxdvt) (Copyright (c) 2026 HaodongWen)
- **Original repository**: https://github.com/TiHxdvt/liquid-glass-webgl
- **Folder**: `project-3/liquid-glass-webgl/`
- **License**: MIT (Copyright (c) 2026 HaodongWen) — see `LICENSE` in that folder
- **Highlights**: single-file, zero-dependency WebGL2 liquid glass; screen-space refraction, fold displacement field, linear frost blur, light/dark glass tint, RGB dispersion, stacked panels, on-demand rendering

## FAQ

**What is Liquid Glass on the web?**
Liquid Glass is Apple's iOS 26 material: translucent glass that refracts and bends the content behind it like a real lens, with bright specular edges. On the web it is usually recreated with WebGL2 shaders (SDF geometry + Snell refraction) because CSS `backdrop-filter: blur()` only produces flat frosted glass without refraction.

**How is this different from CSS glassmorphism / backdrop-filter?**
`backdrop-filter` blurs what is behind an element. These projects compute per-pixel refraction through a curved glass profile, so background text and images bend, magnify and split into spectral colors at the edges — the defining look of real Liquid Glass.

**Which project should I use?**
For a production navigation bar, use Project 1. For the richest physics and controls, use Project 2. For the smallest integration footprint (one JS file), use Project 3.

**Can I use these in my own website?**
Yes, under each project's own license: Project 1 is AGPL-3.0-or-later (copyleft — read it before shipping), Projects 2 and 3 are MIT. Keep the original copyright and license notices.

**Does it work on mobile?**
Yes. All three demos are touch-friendly and run in mobile browsers with WebGL2; Project 1 includes an automatic mobile performance profile.

## Attribution & licenses

This is a collection: all credit for the three implementations belongs to their original authors listed above. No original code was modified, merged or rewritten; each project keeps its own `LICENSE` / `NOTICE` files in its folder. See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) for full attribution. If you use one of these projects, please star the original repository too.

## 中文说明

本仓库收录三个开源网页液态玻璃项目，分别放在 `project-1/`、`project-2/`、`project-3/`，原目录结构、代码、Shader、CSS、资源和许可证全部保留，未混合、未重写、未合并成一套实现。统一 Demo 入口在 `demo/`，顶部分段控件切换三个原 Demo，各自在独立 iframe 中隔离运行。本地运行：`npm start` 后打开 `http://127.0.0.1:8080/demo/`。在线演示：https://yevora.github.io/liquid-glass-collection/demo/

相关搜索词：液态玻璃、玻璃拟态、毛玻璃、WebGL2 玻璃效果、苹果 Liquid Glass 网页版、iOS 26 玻璃、折射、色散、菲涅耳、SDF 透镜、果冻物理、导航栏玻璃、标签栏水滴。

## Star

If this collection helped you find the right liquid glass implementation, a ⭐ star helps other developers discover it — and please star the three original repositories as well.
