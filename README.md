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
  1. Inicializa git y agrega remoto del repo en GitHub (solo la primera vez):
     - `git init`
     - `git remote add origin https://github.com/<usuario>/<repo>.git`
     - `git add -A && git commit -m "init" && git push -u origin main` (o la rama que uses)
  2. Si tu Pages es bajo subruta (`https://<usuario>.github.io/<repo>/`), construye con base:
     - Windows PowerShell (temporal):
       - `$env:VITE_BASE='/<repo>/' ; npm run build ; Remove-Item Env:VITE_BASE`
     - O usa el script con variable: `npm run deploy:gh` tras definir `VITE_BASE`:
       - `$env:VITE_BASE='/<repo>/' ; npm run deploy:gh ; Remove-Item Env:VITE_BASE`
  3. Si tu Pages está en raíz (`<usuario>.github.io`), no necesitas base, sólo:
     - `npm run deploy`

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

