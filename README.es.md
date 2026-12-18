# Liquid Glass Collection — Proyectos WebGL2 de Liquid Glass / Glassmorphism

[English](README.md) · [简体中文](README.zh-CN.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · **Español**

**Tres proyectos originales de Liquid Glass para la web en un solo repositorio, con una demo en vivo con control segmentado.**
Liquid Glass real con **WebGL2 + GLSL**: **refracción de Snell**, **reflexión de Fresnel**, **dispersión espectral**, geometría de lente con **campo de distancia con signo (SDF)**, perfiles **squircle**, fusión de gotas líquidas y física jelly / de resortes: una recreación físicamente basada del **Apple Liquid Glass (iOS 26)** en el navegador, mucho más allá del cristal esmerilado de CSS `backdrop-filter`.

## Demo en vivo

**▶ https://yevora.github.io/liquid-glass-collection/demo/**

Usa el control segmentado superior para cambiar entre las tres demos originales, sin recargar la página; cada proyecto se ejecuta aislado en su propio iframe con sus interacciones originales.

| Segmento | Proyecto | Qué muestra |
| --- | --- | --- |
| **Web Liquid Glass** | `project-1/web-liquid-glass` | Barra de navegación Liquid Glass con trazado analítico WebGL2: dos pasadas GLSL `refract()`, dispersión RGB, Fresnel, acumulación temporal, captura real del contenido de la página |
| **The Best Liquid Glass** | `project-2/the-best-liquid-glass` | Recreación físicamente basada de Apple Liquid Glass: refracción de Snell sobre perfil squircle, dispersión espectral, fusión de gotas, física jelly, lente en tab bar, panel de parámetros |
| **Liquid Glass WebGL** | `project-3/liquid-glass-webgl` | Liquid Glass WebGL2 en un solo archivo sin dependencias: refracción en espacio de pantalla, campo de desplazamiento plegado, desenfoque frost, tinte de cristal, paneles apilados |

## Inicio rápido

Requiere Node.js 18+. Sin dependencias que instalar.

```bash
git clone https://github.com/Yevora/liquid-glass-collection.git
cd liquid-glass-collection
npm start
# abre http://127.0.0.1:8080/demo/
```

Cada proyecto también puede ejecutarse por separado (ver el README original en cada carpeta). Los recursos binarios (imágenes/vídeo) se obtienen de los repositorios originales en commits fijos durante el despliegue de GitHub Pages (`.github/workflows/pages.yml`), así que la demo en vivo está completa. Un `git clone` normal contiene todo el código fuente, shaders, CSS y documentación.

## ¿Cuál deberías usar?

- **Barra de navegación / tab bar** Liquid Glass para producción → **Web Liquid Glass** (`project-1`)
- La **física Liquid Glass estilo Apple más completa** (gotas, fusión, dispersión, controles) → **The Best Liquid Glass** (`project-2`)
- La **librería de cristal WebGL2 más pequeña, un solo archivo** → **Liquid Glass WebGL** (`project-3`)

Palabras clave: liquid glass, glassmorphism, cristal esmerilado, WebGL2, GLSL, shader, refracción, ley de Snell, Fresnel, dispersión, SDF, campo de distancia con signo, squircle, efecto lente, gota, física jelly, iOS 26, Apple Liquid Glass, componente UI, barra de navegación, tab bar, alternativa a backdrop-filter, efecto cristal CSS.

## Créditos y licencias

1. **Web Liquid Glass** — autor [KaedeharaKazuha1029](https://github.com/KaedeharaKazuha1029) (Copyright (C) 2026 Zhuang), original https://github.com/KaedeharaKazuha1029/web-liquid-glass, carpeta `project-1/web-liquid-glass/`, licencia AGPL-3.0-or-later
2. **The Best Liquid Glass** — autor [lzq20121022-tech](https://github.com/lzq20121022-tech), original https://github.com/lzq20121022-tech/the-best-liquid-glass, carpeta `project-2/the-best-liquid-glass/`, licencia MIT
3. **Liquid Glass WebGL** — autor [TiHxdvt](https://github.com/TiHxdvt) (Copyright (c) 2026 HaodongWen), original https://github.com/TiHxdvt/liquid-glass-webgl, carpeta `project-3/liquid-glass-webgl/`, licencia MIT

Esto es una colección: todo el mérito de las tres implementaciones pertenece a sus autores originales. Ningún código original fue modificado, fusionado ni reescrito; cada `LICENSE` / `NOTICE` se mantiene en su carpeta. Ver [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md). Si usas uno de estos proyectos, dale una estrella también al repositorio original.

Si esta colección te ayudó a encontrar la implementación adecuada, una ⭐ ayuda a que otros desarrolladores la descubran.
