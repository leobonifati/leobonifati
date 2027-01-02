# Changelog

Todos los cambios notables del sitio LEOBONIFATI se documentan en este archivo.

El formato sigue [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/)
y el versionado sigue [Semantic Versioning](https://semver.org/lang/es/).

## [Unreleased]

### Added

- Botones SVG para el sitio (`leobonifati.vercel.app`) y X (`@leobonifati`) en el README de perfil, con el mismo tamaño y formato que Buy Me a Coffee (`assets/support/website-button.svg`, `assets/support/x-button.svg`).

### Fixed

- Enlace visible de X en el README de perfil: `x.com/auvryon` → `x.com/leobonifati`.

## [1.6.1] - 2027-01-02

### Fixed

- Tarjeta de **Obsidian: The Last Run**: versión `v4.2.0` → `v5.0.0` y descripción ES/EN de la V5, que es la publicada.
- Versión del sitio actualizada a **v1.6.1** en el pie.

## [1.6.0] - 2027-01-02

### Added

- Nuevo proyecto **SpanStrike v1.3.0** en la categoría Games, con portada real `assets/spanstrike-cover.webp` (960×540), descripción ES/EN, estado **Available online** y botón **Play Game** → https://spanstrike.vercel.app/.

### Changed

- Versión del sitio actualizada a **v1.6.0** en el pie.

## [1.5.0] - 2027-01-01

### Added

- Nuevo proyecto **Master Zombie v1.0.0** en la categoría Games, con portada real `assets/masterzombie-cover.webp` (960×540), descripción ES/EN, estado **Available online** y botón **Play Game** → https://masterzombie.vercel.app/.

### Changed

- Versión del sitio actualizada a **v1.5.0** en el pie.

## [1.4.0] - 2026-12-27

### Added

- Enlaces sociales en **Let's connect** con iconos para GitHub, X, Buy Me a Coffee y Pixabay.
- Iconos de redes y apoyo también visibles en el pie del sitio.

### Changed

- Enlaces actualizados: X → https://x.com/leobonifati, Buy Me a Coffee → https://buymeacoffee.com/leobonifati y Pixabay → https://pixabay.com/users/leobonifati-41857870/.
- Versión del sitio actualizada a **v1.4.0** en el pie.

## [1.3.1] - 2026-12-25

### Added

- `vercel.json` con `ignoreCommand` para omitir deployments de Vercel en los commits `chore: redraw profile` del workflow de perfil.

### Changed

- Catálogo actualizado con **Explode-Links v1.1.0**: descripción ES/EN, tags (Offline, MIT) y versión visible; la app ahora es 100% offline con licencia MIT.
- Catálogo actualizado con **rapidbox-flows v1.1.0**: descripción ES/EN, tags (3D Views) y versión visible; rotación interactiva de vistas 3D.
- Versión del sitio actualizada a **v1.3.1** en el pie.

## [1.3.0] - 2026-12-25

### Added

- Catálogo actualizado con **Explode-Kanban v1.0.0** y **Explode-Links v1.0.0** (Applications), con portadas reales proporcionadas por el titular, estado **Available online** y botón **Launch App**.
- Portadas optimizadas `assets/explode-kanban-cover.webp` (960×540, 34.538 B) y `assets/explode-links-cover.webp` (960×540, 38.544 B).
- Descripciones, textos alternativos y contenido traducidos en ES/EN para los nuevos proyectos.

### Changed

- Versión del sitio actualizada a **v1.3.0** en el pie.

## [1.2.0] - 2026-12-25

### Added

- Foto de perfil local `assets/avatar.webp` (512×512, 12.386 B) en el hero, en reemplazo del avatar remoto de GitHub; tamaño 120 px en desktop y 96 px en mobile.
- Selector de idioma ES/EN en la navegación con preferencia persistente (`localStorage.leobonifati-lang`): textos estáticos, tarjetas de proyectos, filtros, estados, botones, accesibilidad, gráfico y estadísticas dinámicas de GitHub traducidos.
- Etiquetas de meses en la actividad de GitHub (ES/EN): eje de meses en la vista 2D y labels 3D en la escena Three.js.

### Changed

- Versión del sitio actualizada a **v1.2.0** en el pie.

## [1.1.0] - 2026-12-25

### Added

- Catálogo actualizado con **rapidbox-flows v1.0.0** (Applications), portada real `assets/rapidbox-flows-cover.webp`, estado **Available online** y botón **Launch App** → https://rapidbox-flows.vercel.app/.
- Portada optimizada `assets/rapidbox-flows-cover.webp` (960×540) derivada de la imagen proporcionada por el titular.

### Changed

- Versión del sitio actualizada a **v1.1.0** en el pie.

## [1.0.0] - 2026-12-25

### Added

- Catálogo actualizado con **Duskbolt v1.0.0** y **Obsidian: The Last Run v4.2.0**, con portadas reales, versión visible, estado y botones **Play Game**.
- Portadas optimizadas en `assets/duskbolt-cover.webp` y `assets/obsidian-cover.webp`.
- `CHANGELOG.md`, `.gitignore` y versión del sitio en el pie.

### Changed

- Reemplazo de la tarjeta “Black Panther” por “Obsidian: The Last Run”.
- Eliminación del enlace roto `auvryon.gamer.free`.
- Los proyectos no publicados muestran **Coming Soon** sin URLs inventadas.

### Preserved

- Actividad real de GitHub, gráfico Three.js, selector 2D/3D y estadísticas.
- API serverless `/api/contributions` y variables de entorno de Vercel.
- Identidad visual, filtros, responsive y enlaces sin repositorios privados.
