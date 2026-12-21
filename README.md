# Galaxy Pro Web

Dashboard y sitio público de Galaxy Pro, separado del proceso Python del bot.

## Stack
- Next.js App Router
- React + TypeScript
- Netlify para despliegue
- Discord OAuth2 para iniciar sesión
- API privada del bot para leer y guardar ajustes

## Desarrollo
```bash
npm install
cp .env.example .env.local
npm run dev
```

## Variables de entorno

Configura estas variables en Netlify (Site configuration → Environment variables):

| Variable | Uso |
|---|---|
| `DISCORD_CLIENT_ID` | Application ID de Discord |
| `DISCORD_CLIENT_SECRET` | OAuth2 Client Secret |
| `DISCORD_REDIRECT_URI` | URL exacta terminada en `/api/auth/callback` |
| `SESSION_SECRET` | Secreto aleatorio de 32+ caracteres |
| `BOT_API_URL` | URL pública HTTPS de la API HTTP del bot |
| `DASHBOARD_API_TOKEN` | Debe coincidir con el secreto configurado en Bot-Hosting |
| `NEXT_PUBLIC_BOT_CLIENT_ID` | Application ID público usado para crear el enlace de invitación |
| `NEXT_PUBLIC_SUPPORT_URL` | Invitación del servidor de soporte |

No configures `DISCORD_TOKEN` ni el token del bot en el frontend. El token del bot permanece únicamente en Bot-Hosting. Nunca publiques archivos `.env`.

## Discord OAuth2
En Discord Developer Portal → OAuth2 añade como Redirect URI la URL exacta de `DISCORD_REDIRECT_URI`, por ejemplo:
`https://TU-SITIO.netlify.app/api/auth/callback`

El login solicita `identify guilds`. El servidor verifica que el usuario sea propietario o tenga permiso Manage Server/Administrator antes de exponer ajustes.

## Netlify
- Build command: `npm run build`
- El plugin oficial `@netlify/plugin-nextjs` gestiona el runtime de Next.js.
- Añade las variables de entorno antes de probar login y dashboard.

## Integración con el bot
La web consume:
- `GET /api/v1/guilds`
- `GET /api/v1/guilds/:guildId/settings`
- `PATCH /api/v1/guilds/:guildId/settings`

El PATCH de la API Python espera `{ "settings": { ... } }`. La web valida permisos de Discord y que el bot esté dentro del servidor antes de reenviar los cambios.

## Estado
La página Premium muestra el plan de $1 USD/mes como información. No hay cobros habilitados ni se debe anunciar una suscripción activa hasta integrar y verificar un proveedor de pagos.
