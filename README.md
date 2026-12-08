# Mi portafolio

Portafolio personal de una sola página, bilingüe (ES/EN), con temática de HUD de videojuego.
Stack: React, TypeScript, Vite, Tailwind CSS v4 y Lucide React.

## Desarrollo

```bash
pnpm install
pnpm dev       # servidor local
pnpm build     # chequeo de tipos + build de producción en dist/
pnpm lint
pnpm preview   # sirve el build
```

## Editar el contenido

Todo el contenido vive en `src/data/`; no hace falta tocar los componentes:

| Archivo | Qué contiene |
|---|---|
| `profile.ts` | nombre, rol, presentación, email, ubicación, disponibilidad, CV |
| `socials.ts` | GitHub, LinkedIn y otros perfiles |
| `projects.ts` | proyectos (con la lista vacía se muestra un estado vacío con enlace a GitHub) |
| `skills.ts` | tecnologías y nivel (`mastered` / `using` / `learning`) |
| `services.ts` | servicios ofrecidos |

Los textos que cambian según el idioma usan `{ es: '...', en: '...' }`; TypeScript avisa si falta uno.
Los textos de la interfaz (menú, botones, títulos) están en `src/i18n/es.ts` y `src/i18n/en.ts`.

Imágenes y CV: colócalos en `public/` (por ejemplo `public/cv.pdf` → `resumeUrl: '/cv.pdf'`,
`public/projects/mi-app.webp` → `image: '/projects/mi-app.webp'`).

## Despliegue en Vercel

1. Sube el repositorio a GitHub.
2. En Vercel: **Add New → Project**, importa el repositorio.
3. Vercel detecta el preset **Vite**: build `pnpm build`, carpeta de salida `dist`. No hace falta más configuración.
