# CLAUDE.md

Guía para Claude Code en este repositorio. Leer también `AGENTS.md`: esta versión de Next.js tiene cambios respecto de lo conocido, y la documentación vigente está en `node_modules/next/dist/docs/`.

## Qué es

DJ-CMS-v2 es el panel de administración de Diario Jornada (Next.js, TypeScript, Tailwind). Reemplaza gradualmente al CMS Web Forms (`DJ-CMS`). **No accede a la base de datos**: todo pasa por la API (`DJ-API-v2`).

## Comandos

```bash
npm run dev         # desarrollo en http://localhost:3000
npm run lint
npm run typecheck
npm test            # vitest
npm run build
npm run gen:api     # regenera src/lib/api/schema.d.ts (requiere DJ-API-v2 corriendo en :5080)
```

## Estructura

```
src/app/                 Rutas (App Router). Server Components por defecto.
src/lib/api/cliente.ts   Único lugar que llama a la API (fetch tipado)
src/lib/api/schema.d.ts  GENERADO desde OpenAPI: no editar a mano
```

## Convenciones

- Código, comentarios y textos de UI en **español** (es-AR).
- Los datos se piden a la API desde el **servidor** (Server Components / Server Actions), usando `API_URL`. El navegador no habla directo con la API ni ve credenciales.
- Los tipos de la API salen de `schema.d.ts`. Si cambia un endpoint en DJ-API-v2: levantar la API y correr `npm run gen:api`.
- Nunca usar `alert()`, `confirm()` ni `prompt()` del navegador: usar diálogos o paneles dentro de la UI.
- Todo cliente nuevo de la API lleva test en `*.test.ts` (fetch simulado).

## Configuración

Copiar `.env.example` a `.env.local`. No commitear `.env.local`.

## Seguridad

- Hook de pre-commit con gitleaks: activarlo en cada clon con `git config core.hooksPath .githooks` (requiere `winget install gitleaks.gitleaks`).
- Dependabot y gitleaks también corren en CI.

## Regla de arquitectura

- **Este proyecto nunca accede a la base de datos.** Todo dato pasa por DJ-API-v2 (también S3/Linode, email, IA). Si falta un endpoint, se agrega en la API.
