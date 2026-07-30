# MARQUEZA · Hoja de Ruta Modelos — v3 (guardado en Supabase, gratis)

Web app compartida: hoja de ruta por modelo + tablero de TAREAS por jornada.
Sin login: cualquier persona con el link edita y todo se guarda automáticamente para el equipo.

## Qué cambió en la v3
- El guardado compartido ahora usa **Supabase** (gratis, 500 MB — la app usa menos de 5 MB):
  se acabaron los problemas de espacio del Blob de Vercel.
- El navegador escribe DIRECTO en Supabase: ya no depende de funciones del servidor,
  así que la app funciona igual en Vercel, Netlify o cualquier hosting estático.
- Estado liviano: las fotos se guardan aparte (una fila por modelo) y la sincronización
  entre usuarios consulta solo un número de versión — consumo mínimo de datos.
- Migración automática: si la app venía funcionando con el guardado anterior, al abrirla
  la primera vez copia sola los datos existentes a Supabase y separa las fotos.
- Diagnóstico en vivo adaptado: clic en el chip de guardado y te dice el paso exacto
  que falte (credenciales, tabla, permisos, escritura, lectura).

## Puesta en marcha (una sola vez, ~5 minutos)
Sigue **INSTRUCCIONES-SUPABASE.md**: crear cuenta → pegar un SQL → copiar 2 claves
en `config.js` → subir al repositorio. Nada más.

## Archivos
- `index.html` + `seed.js` — la aplicación
- `config.js` — AQUÍ van la URL y la clave de Supabase (único archivo a editar)
- `INSTRUCCIONES-SUPABASE.md` — guía paso a paso con el SQL listo para pegar
- `api/` — guardado anterior (Vercel Blob); queda solo para migrar datos, puede borrarse después
