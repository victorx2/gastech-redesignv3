# Gastechca — sitio marketing

Landing corporativa (Next.js App Router, TypeScript, Tailwind CSS v4) para **Gastechca**: Microsoft Dynamics GP, consultoría y soluciones tecnológicas. Idioma principal: español; conmutador ES/EN preparado para ampliar textos.

## Desarrollo local

```bash
npm install
npm run dev
```

Abrir [http://localhost:3000](http://localhost:3000).

## Producción

```bash
npm run build
npm start
```

## Despliegue en Vercel

1. Subir el repositorio a GitHub/GitLab/Bitbucket (o usar `vercel link` con la CLI).
2. En [Vercel](https://vercel.com), **Add New Project** e importar el repo.
3. **Framework Preset**: Next.js (detectado automáticamente).
4. **Root Directory**: la carpeta del proyecto (si el repo solo contiene este sitio, raíz `.`).
5. Variables de entorno: no son obligatorias para el formulario básico (`/api/contact` valida y responde OK; en producción puedes conectar email con Resend/SendGrid/etc.).
6. Deploy. Vercel ejecutará `npm run build` por defecto.

### Dominio

En el proyecto Vercel: **Settings → Domains** y añadir `gastechca.com` (o el dominio que corresponda), siguiendo los registros DNS que indique Vercel.

## Rutas

| Ruta | Descripción |
|------|-------------|
| `/` | Landing con anclas `#inicio`, `#nosotros`, `#divisiones`, `#productos`, `#dynamics-gp`, `#clientes`, `#precios`, `#contacto` |
| `/blog` | Placeholder “Próximamente” |
| `/gracias` | Tras envío exitoso del formulario |
| `POST /api/contact` | Recibe JSON `{ name, email, subject, message }` |

## Estructura útil

- `src/content/site.ts` — copy y preparación i18n
- `src/components/` — cabecera, pie y secciones
- `src/context/LangContext.tsx` — idioma ES/EN en cliente
