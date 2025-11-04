# Pokémon 3D Cards

Interfaz web tipo juego de cartas (temática Pokémon) con visualización 3D interactiva.

- Lista de cartas desde la PokeAPI (con fallback local)
- Botón "Invocar" que muestra una escena 3D (Pokéball + arte del Pokémon)
- Rotar/zoom con OrbitControls
- Sonido de invocación (WebAudio, sin archivos externos)
- React + Vite + TypeScript + Three.js (react-three-fiber)
- Deploy en GitHub Pages o Vercel

## Ejecutar localmente

```powershell
npm install
npm run dev
```

Abrir la URL que imprime el servidor (por defecto http://localhost:5173).

## Build y preview

```powershell
npm run build
npm run preview
```

## Test y lint

```powershell
npm run test
npm run lint
npm run format
```

## Deploy

- GitHub Pages (rama `gh-pages`):
  1. En `package.json` añade `homepage` si usas Pages en subruta (opcional)
  2. Build y deploy: `npm run build` y luego `npm run deploy`

- Vercel:
  1. Importa el repo en vercel.com
  2. Framework: Vite; Build Command: `npm run build`; Output: `dist`

## Notas de licencias

- No se incluyen assets 3D con copyright. La Pokéball se genera por código (CanvasTexture).
- Imágenes se cargan desde URLs públicas de la PokeAPI; no se redistribuyen archivos.

## Criterios cubiertos

1) Interfaz principal: grid de cartas con imagen, nombre y estado.
2) Visualización 3D al seleccionar/invocar: escena interactiva con Pokéball + billboard del Pokémon.
3) Integración con API: PokeAPI; fallback a JSON estático.
4) Funcionalidades extra: botón Invocar, OrbitControls, WebAudio, animación.
5) Código limpio y comentado, estructura por módulos.
6) Presentación con estilo coherente y responsivo.

