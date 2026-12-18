# Liquid Glass Collection — WebGL2 リキッドグラス / グラスモーフィズム集

[English](README.md) · [简体中文](README.zh-CN.md) · **日本語** · [한국어](README.ko.md) · [Español](README.es.md)

**3つのオープンソース Web リキッドグラス（Liquid Glass）プロジェクトを1つのリポジトリにまとめ、セグメントコントロールで切り替えて表示できるライブデモ付きコレクション。**
本物の **WebGL2 + GLSL** リキッドグラス：**スネルの法則による屈折**、**フレネル反射**、**スペクトル分散**、**符号付き距離場（SDF）**レンズ形状、**squircle** プロファイル、液体の融合、ジェリー／スプリング物理。CSS `backdrop-filter` のすりガラスを超えた、**Apple Liquid Glass（iOS 26）** グラスモーフィズムの物理ベース再現です。

## ライブデモ

**▶ https://yevora.github.io/liquid-glass-collection/demo/**

上部のセグメントコントロールで3つのオリジナルデモを切り替えられます。ページのリロードなし、各プロジェクトは独立した iframe で隔離実行され、元のインタラクションを保持します。

| セグメント | プロジェクト | 内容 |
| --- | --- | --- |
| **Web Liquid Glass** | `project-1/web-liquid-glass` | WebGL2 解析的パストレーシング・リキッドグラス・ナビゲーションバー：2回の GLSL `refract()`、RGB 分散、フレネル、時間蓄積、実ページコンテンツのキャプチャ |
| **The Best Liquid Glass** | `project-2/the-best-liquid-glass` | 物理ベースの Apple Liquid Glass 再現：squircle 断面のスネル屈折、スペクトル分散、水滴の融合、ジェリー物理、タブバーレンズ、パラメータパネル |
| **Liquid Glass WebGL** | `project-3/liquid-glass-webgl` | 単一ファイル・依存ゼロの WebGL2 リキッドグラス：スクリーンスペース屈折、折り返し変位場、フロストぼかし、ガラスの色合い、パネルの重ね合わせ |

## クイックスタート

Node.js 18+ が必要です。依存関係のインストールは不要です。

```bash
git clone https://github.com/Yevora/liquid-glass-collection.git
cd liquid-glass-collection
npm start
# http://127.0.0.1:8080/demo/ を開く
```

各プロジェクトは個別にも実行できます（各フォルダ内のオリジナル README を参照）。画像・動画などのバイナリアセットは GitHub Pages デプロイ時に固定コミットで元リポジトリから取得されるため、ライブデモは完全です。通常の `git clone` には全ソースコード、シェーダー、CSS、ドキュメントが含まれます。

## どれを使えばいい？

- 本番用**リキッドグラス・ナビバー／タブバー** → **Web Liquid Glass**（`project-1`）
- 最も完全な**Apple 風リキッドグラス物理**（水滴、融合、分散、コントロール）→ **The Best Liquid Glass**（`project-2`）
- 最小の**単一ファイル WebGL2 ガラスライブラリ** → **Liquid Glass WebGL**（`project-3`）

キーワード：liquid glass、glassmorphism、すりガラス、WebGL2、GLSL、シェーダー、屈折、スネルの法則、フレネル、分散、SDF、符号付き距離場、squircle、レンズ効果、水滴、ジェリー物理、iOS 26、Apple Liquid Glass、UI コンポーネント、ナビゲーションバー、タブバー、backdrop-filter 代替、CSS ガラス効果、リキッドグラス、グラスモーフィズム。

## クレジットとライセンス

1. **Web Liquid Glass** — 作者 [KaedeharaKazuha1029](https://github.com/KaedeharaKazuha1029)（Copyright (C) 2026 Zhuang）、元リポジトリ https://github.com/KaedeharaKazuha1029/web-liquid-glass 、フォルダ `project-1/web-liquid-glass/`、ライセンス AGPL-3.0-or-later
2. **The Best Liquid Glass** — 作者 [lzq20121022-tech](https://github.com/lzq20121022-tech)、元リポジトリ https://github.com/lzq20121022-tech/the-best-liquid-glass 、フォルダ `project-2/the-best-liquid-glass/`、ライセンス MIT
3. **Liquid Glass WebGL** — 作者 [TiHxdvt](https://github.com/TiHxdvt)（Copyright (c) 2026 HaodongWen）、元リポジトリ https://github.com/TiHxdvt/liquid-glass-webgl 、フォルダ `project-3/liquid-glass-webgl/`、ライセンス MIT

これはコレクションです。3つの実装の功績はすべて原作者に帰属します。元のコードは変更・マージ・書き換えされていません。各 `LICENSE` / `NOTICE` は各フォルダに保持されています。詳細は [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) を参照してください。使ったプロジェクトの元リポジトリにも Star をお願いします。

このコレクションが役に立ったら ⭐ Star をいただけると、他の開発者が見つけやすくなります。
