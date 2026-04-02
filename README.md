# MBA Brief

Frontend de prueba para una app de microlearning MBA en texto.

## Stack

- React 19
- Vite 8
- Deploy objetivo: Vercel

## Desarrollo local

```bash
npm install
npm run dev
```

## Build de producción

```bash
npm run build
```

La salida queda en `dist/`.

## Deploy en Vercel

Este proyecto ya está preparado para Vercel con:

- `vercel.json`
- `buildCommand`: `npm run build`
- `outputDirectory`: `dist`
- `framework`: `vite`
- `.nvmrc` fijado a Node 22

### Opción recomendada: GitHub → Vercel

1. Crear repo en GitHub.
2. Subir esta carpeta (`mba-brief`) al repo.
3. Importar el repo en Vercel.
4. Vercel detectará la configuración automáticamente.
5. A partir de ahí, cada push desplegará de forma automática.

## Estado actual

- Compila correctamente
- No requiere variables de entorno
- Lista para primer deploy
