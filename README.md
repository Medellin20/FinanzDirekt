# IberCapital

Sitio de intermediación de crédito con simulador, solicitud en línea y panel de administración. Utiliza Next.js 14, TypeScript, Tailwind CSS y Framer Motion.

## Desarrollo local

```bash
npm install
npm run dev
```

Abre http://localhost:3000. Configura el acceso y, si procede, Supabase en `.env.local`.

| Variable | Uso |
| --- | --- |
| `ADMIN_PASSWORD` | Contraseña del panel de administración |
| `AUTH_SECRET` | Clave aleatoria de al menos 32 caracteres para firmar sesiones |
| `SUPABASE_URL` | URL del proyecto de Supabase |
| `SUPABASE_SERVICE_ROLE_KEY` | Clave de Supabase para uso exclusivo del servidor |

Para generar una clave aleatoria, ejecuta el siguiente comando.

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

## Producción

```bash
npm run build
npm start
```

El repositorio incluye `netlify.toml`. En Netlify, configura `ADMIN_PASSWORD` y `AUTH_SECRET` como variables de entorno del proyecto. Mantén los secretos fuera del repositorio.

Si defines ambas variables de Supabase, la aplicación utilizará Supabase. Ejecuta primero `supabase/migrations/202610110001_initial_schema.sql` en el editor SQL del proyecto. Sin Supabase se utilizan Netlify Blobs en Netlify y archivos JSON en `data/` en local.

## Páginas

| Ruta | Contenido |
| --- | --- |
| `/` | Simulador, financiación, proceso y preguntas frecuentes |
| `/solutions/[slug]` | Detalles de cada tipo de financiación |
| `/demande` | Solicitud de préstamo en línea |
| `/contact` | Datos de contacto y horario |
| `/admin/login` | Inicio de sesión |
| `/admin` | Gestión de solicitudes, búsqueda, filtros y exportación a CSV |
| `/admin/contact` | Datos de contacto, redes sociales y simulador |
| `/admin/paiement` | Datos de pago del último paso de la solicitud |

El simulador transfiere el importe y el plazo al formulario. El panel permite actualizar el estado de cada solicitud y añadir notas internas.

Los textos y formatos españoles están en `lib/content.ts`, las páginas y los componentes. La marca IberCapital es fija. Los datos personalizados del panel se muestran en el sitio. El número fijo para llamadas y WhatsApp es +34 663 62 53 54.

## Pruebas

```bash
node --test tests/*.test.cjs
npm run build
```
