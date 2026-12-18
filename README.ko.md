# Liquid Glass Collection — WebGL2 리퀴드 글래스 / 글래스모피즘 모음

[English](README.md) · [简体中文](README.zh-CN.md) · [日本語](README.ja.md) · **한국어** · [Español](README.es.md)

**세 개의 오픈소스 웹 리퀴드 글래스(Liquid Glass) 프로젝트를 하나의 저장소에 모으고, 세그먼트 컨트롤로 전환해 볼 수 있는 라이브 데모를 제공합니다.**
진짜 **WebGL2 + GLSL** 리퀴드 글래스: **스넬 굴절**, **프레넬 반사**, **스펙트럼 분산**, **부호 거리장(SDF)** 렌즈 기하, **squircle** 프로파일, 액체 병합, 젤리/스프링 물리 — CSS `backdrop-filter` 반투명 유리를 넘어선 **Apple Liquid Glass(iOS 26)** 글래스모피즘의 물리 기반 재현입니다.

## 라이브 데모

**▶ https://yevora.github.io/liquid-glass-collection/demo/**

상단 세그먼트 컨트롤로 세 개의 오리지널 데모를 전환합니다. 페이지 새로고침 없이, 각 프로젝트는 독립 iframe에서 격리 실행되며 원래 인터랙션을 유지합니다.

| 세그먼트 | 프로젝트 | 내용 |
| --- | --- | --- |
| **Web Liquid Glass** | `project-1/web-liquid-glass` | WebGL2 해석적 패스 트레이싱 리퀴드 글래스 내비게이션 바: GLSL `refract()` 2회, RGB 분산, 프레넬, 시간 누적, 실제 페이지 콘텐츠 캡처 |
| **The Best Liquid Glass** | `project-2/the-best-liquid-glass` | 물리 기반 Apple Liquid Glass 재현: squircle 단면 스넬 굴절, 스펙트럼 분산, 물방울 병합, 젤리 물리, 탭 바 렌즈, 파라미터 패널 |
| **Liquid Glass WebGL** | `project-3/liquid-glass-webgl` | 단일 파일·무의존성 WebGL2 리퀴드 글래스: 스크린 공간 굴절, 접힘 변위장, 프로스트 블러, 유리 색조, 패널 스태킹 |

## 빠른 시작

Node.js 18+ 필요, 의존성 설치 불필요:

```bash
git clone https://github.com/Yevora/liquid-glass-collection.git
cd liquid-glass-collection
npm start
# http://127.0.0.1:8080/demo/ 열기
```

각 프로젝트는 개별 실행도 가능합니다(각 폴더의 오리지널 README 참조). 이미지/동영상 바이너리 자산은 GitHub Pages 배포 시 고정 커밋으로 원본 저장소에서 가져오므로 라이브 데모는 완전합니다. 일반 `git clone`에는 모든 소스 코드, 셰이더, CSS, 문서가 포함됩니다.

## 어떤 것을 써야 하나요?

- 프로덕션 **리퀴드 글래스 내비바/탭 바** → **Web Liquid Glass** (`project-1`)
- 가장 완전한 **Apple 스타일 리퀴드 글래스 물리**(물방울, 병합, 분산, 컨트롤) → **The Best Liquid Glass** (`project-2`)
- 가장 작은 **단일 파일 WebGL2 글래스 라이브러리** → **Liquid Glass WebGL** (`project-3`)

키워드: liquid glass, glassmorphism, 반투명 유리, WebGL2, GLSL, 셰이더, 굴절, 스넬의 법칙, 프레넬, 분산, SDF, 부호 거리장, squircle, 렌즈 효과, 물방울, 젤리 물리, iOS 26, Apple Liquid Glass, UI 컴포넌트, 내비게이션 바, 탭 바, backdrop-filter 대안, CSS 유리 효과, 리퀴드 글래스, 글래스모피즘.

## 크레딧 및 라이선스

1. **Web Liquid Glass** — 제작 [KaedeharaKazuha1029](https://github.com/KaedeharaKazuha1029) (Copyright (C) 2026 Zhuang), 원본 https://github.com/KaedeharaKazuha1029/web-liquid-glass , 폴더 `project-1/web-liquid-glass/`, 라이선스 AGPL-3.0-or-later
2. **The Best Liquid Glass** — 제작 [lzq20121022-tech](https://github.com/lzq20121022-tech), 원본 https://github.com/lzq20121022-tech/the-best-liquid-glass , 폴더 `project-2/the-best-liquid-glass/`, 라이선스 MIT
3. **Liquid Glass WebGL** — 제작 [TiHxdvt](https://github.com/TiHxdvt) (Copyright (c) 2026 HaodongWen), 원본 https://github.com/TiHxdvt/liquid-glass-webgl , 폴더 `project-3/liquid-glass-webgl/`, 라이선스 MIT

이 저장소는 컬렉션입니다. 세 구현의 공로는 모두 원작자에게 있습니다. 원본 코드는 수정·병합·재작성되지 않았으며, 각 `LICENSE` / `NOTICE`는 각 폴더에 유지됩니다. 자세한 내용은 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)를 참조하세요. 사용한 프로젝트의 원본 저장소에도 Star를 눌러 주세요.

이 컬렉션이 도움이 되었다면 ⭐ Star를 눌러 다른 개발자들이 찾을 수 있게 해 주세요.
