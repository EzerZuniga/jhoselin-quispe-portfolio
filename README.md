# Portfolio Jhoselin Quispe Luque

Portfolio academico construido con Astro, TypeScript y Tailwind CSS. El sitio esta orientado a presentar perfil, proyectos, eventos, blog y contacto con una arquitectura estatica, rapida y mantenible.

## Stack

- Astro 4 con salida estatica.
- TypeScript en modo estricto.
- Tailwind CSS con tokens semanticos por variables CSS.
- React solo para islas interactivas puntuales.
- Astro Content Collections para blog, eventos y proyectos.
- Vitest para pruebas unitarias.
- Netlify como destino de despliegue.

## Estructura

```txt
src/
├── components/     # layout y UI reutilizable
├── config/         # sitio, navegacion, redes y SEO
├── content/        # colecciones Markdown tipadas
├── layouts/        # shells HTML y metadata global
├── modules/        # dominios: profile, projects, blog, events
├── pages/          # rutas publicas de Astro
├── services/       # servicios transversales reales
├── styles/         # Tailwind y estilos globales minimos
├── types/          # tipos globales no derivables
└── utils/          # utilidades puras
```

`public/` contiene favicons, manifest, robots y assets servidos tal cual. Las imagenes criticas deberian migrarse progresivamente a `src/assets` para usar optimizacion de Astro.

## Scripts

| Comando | Descripcion |
| --- | --- |
| `npm run dev` | Servidor local de desarrollo. |
| `npm run build` | Genera el sitio estatico en `dist/`. |
| `npm run preview` | Previsualiza la build. |
| `npm run lint` | Ejecuta ESLint. |
| `npm run check` | Ejecuta `astro check`. |
| `npm run typecheck` | Ejecuta `tsc --noEmit`. |
| `npm run test` | Vitest en modo interactivo. |
| `npm run test:run` | Vitest en modo CI. |
| `npm run test:coverage` | Reporte de cobertura. |

En Windows, si PowerShell bloquea `npm.ps1`, usa `npm.cmd run <script>`.

## Contenido

- Blog: `src/content/blog/*.md`
- Eventos: `src/content/events/*.md`
- Proyectos: `src/content/projects/*.md`

Los esquemas estan definidos en `src/content/config.ts`. Las paginas dinamicas renderizan el cuerpo Markdown mediante Content Collections, por lo que cada entrada debe tener frontmatter valido y contenido real.

## Configuracion

- Identidad del sitio: `src/config/site.config.ts`
- Navegacion: `src/config/navigation.config.ts`
- Redes/contacto: `src/config/social.config.ts`
- SEO y structured data: `src/config/seo.config.ts`

Variables opcionales documentadas en `.env.example`:

```txt
PUBLIC_SITE_URL
PUBLIC_GA_ID
PUBLIC_PLAUSIBLE_DOMAIN
PUBLIC_TWITTER_HANDLE
PUBLIC_GITHUB_HANDLE
PUBLIC_LINKEDIN_HANDLE
PUBLIC_IMAGE_CDN_URL
PUBLIC_DEFAULT_OG_IMAGE
```

No guardes secretos reales en el repositorio. Las variables con prefijo `PUBLIC_` son visibles en el cliente.

## Seguridad

Netlify configura headers base en `netlify.toml`, incluyendo CSP, HSTS, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy` y proteccion contra framing.

La CSP conserva temporalmente `unsafe-inline` porque el sitio aun usa scripts inline de tema, filtros y JSON-LD. Para endurecerla, primero hay que mover esos scripts a archivos procesados o usar nonces/hashes.

## Testing y calidad

Antes de abrir un PR o desplegar:

```bash
npm run lint
npm run check
npm run typecheck
npm run test:run
npm run build
```

El workflow de calidad ejecuta lint, Astro check, typecheck, tests, build y `npm audit --audit-level=high`.

## Deployment

Netlify usa:

- Build command: `npm run build`
- Publish directory: `dist`
- Node: `20.10.0`

El sitio no usa fallback SPA global; Astro genera rutas estaticas.

## Convenciones

- Componentes Astro por defecto.
- React solo para interacciones con estado real.
- Datos editoriales en Content Collections.
- Configuracion compartida en `src/config`.
- Nombres de componentes en `PascalCase`.
- Slugs de contenido en `kebab-case`.
- Utilidades puras en `src/utils`.
