# Kevin Parra — portafolio de desarrollo

Versión del portafolio enfocada en desarrollo de software (la de videojuegos sigue en `../portfolio`).
Next.js (App Router) + React + TypeScript, en español e inglés (`/es`, `/en`).

## Correr en local

```bash
npm install
npm run dev
```

Node está instalado en `~/.local/node`; si `npm` no se encuentra, antes de lo anterior:

```bash
export PATH="$HOME/.local/node/bin:$PATH"
```

## Dónde se cambia cada cosa

- Proyectos, experiencia y habilidades: `data/content.ts`.
- Textos fijos (menú, títulos, botones): `i18n/dictionaries.ts`.
- Estilos: `app/globals.css`.
- CV que se descarga: `public/cv/` (y `CV_URL` en `data/content.ts`).

Las capturas de Despegue usan un juego de ejemplo inventado ("Nebula Run") para no mostrar datos del estudio.
