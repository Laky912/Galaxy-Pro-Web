# Galaxy Pro Web

Sitio público y dashboard estático de Galaxy Pro.

## Publicación

- Hosting: GitHub Pages.
- Rama: `github-pages`.
- Carpeta publicada: `site/`.
- Sitio: https://laky912.github.io/Galaxy-Pro-Web/
- Dashboard: https://laky912.github.io/Galaxy-Pro-Web/dashboard.html

El workflow `.github/workflows/pages.yml` publica los archivos de `site/` automáticamente cuando hay cambios en esa carpeta.

## Backend

La web se conecta a la API que ejecuta el bot en Bot-Hosting:

`https://galaxy-pro.apps.bot-hosting.cloud`

La autenticación OAuth2, las sesiones y la comprobación de permisos de Discord se ejecutan en el backend Python. El navegador nunca recibe `DASHBOARD_API_TOKEN` ni `DISCORD_CLIENT_SECRET`.

## Configuración de Bot-Hosting

Define estas variables en el servicio del bot:

| Variable | Valor |
|---|---|
| `DISCORD_CLIENT_ID` | Application ID de tu aplicación de Discord |
| `DISCORD_CLIENT_SECRET` | OAuth2 Client Secret privado |
| `DISCORD_REDIRECT_URI` | `https://galaxy-pro.apps.bot-hosting.cloud/api/auth/callback` |
| `DASHBOARD_FRONTEND_URL` | `https://laky912.github.io/Galaxy-Pro-Web/dashboard.html` |
| `DASHBOARD_FRONTEND_ORIGIN` | `https://laky912.github.io` |

Conserva también las variables existentes del bot: `DISCORD_TOKEN`, `DATABASE_PATH`, `DASHBOARD_API_PORT` y `DASHBOARD_API_TOKEN` si ya las utilizas. El almacenamiento de `DATABASE_PATH` debe ser persistente.

## Discord Developer Portal

En la misma aplicación de Discord del bot, abre OAuth2 → Redirects y añade:

`https://galaxy-pro.apps.bot-hosting.cloud/api/auth/callback`

El dashboard solicita los scopes `identify` y `guilds`. Solo permite administrar servidores donde la cuenta tenga permiso de Administrador o Gestionar servidor y donde Galaxy Pro ya esté instalado.

## API del dashboard

- `GET /health`
- `GET /api/auth/login`
- `GET /api/auth/callback`
- `GET /api/auth/me`
- `POST /api/auth/logout`
- `GET /api/dashboard/guilds`
- `GET /api/dashboard/guilds/{guild_id}/settings`
- `PATCH /api/dashboard/guilds/{guild_id}/settings`

Las rutas heredadas `/api/v1/*` siguen usando `Authorization: Bearer DASHBOARD_API_TOKEN` para integraciones privadas.

## Nota

El dashboard actual permite configurar los ajustes que acepta la API del bot. Las demás páginas y sistemas de la app Next.js original siguen en el código fuente, pero no forman parte del sitio estático publicado en GitHub Pages.
