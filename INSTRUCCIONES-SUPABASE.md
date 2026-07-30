# Guardado compartido GRATIS con Supabase — guía paso a paso

Supabase es una base de datos gratuita en la nube. Plan gratis: 500 MB de base de datos —
esta app usa menos de 5 MB, así que jamás volverás a quedarte sin espacio.
Toda la configuración se hace UNA sola vez y toma unos 5 minutos.

## Paso 1 · Crear la cuenta y el proyecto
1. Entra a **supabase.com** → **Start your project** → crea la cuenta (con Google o GitHub es un clic).
2. **New project** → nombre: `marqueza` → crea una contraseña cualquiera (guárdala) →
   Region: **South America (São Paulo)** → **Create new project**. Espera ~2 minutos a que arranque.

## Paso 2 · Crear la tabla (copiar y pegar)
1. En el menú izquierdo abre **SQL Editor** → **New query**.
2. Pega TODO este código y pulsa **Run**:

create table if not exists kv (
  k text primary key,
  v jsonb,
  updated_at timestamptz default now()
);

alter table kv enable row level security;

create policy "lectura publica"       on kv for select using (true);
create policy "escritura publica"     on kv for insert with check (true);
create policy "actualizacion publica" on kv for update using (true);
create policy "borrado publico"       on kv for delete using (true);
```

Debe decir "Success. No rows returned".

## Paso 3 · Copiar las dos claves
1. Menú izquierdo → **Settings** (engranaje) → **API**.
2. Copia estos dos valores:
   - **Project URL** (ej: `https://abcdefgh.supabase.co`)
   - **anon public** (la clave larga, bajo "Project API keys")

## Paso 4 · Pegarlas en la app
1. Abre el archivo **config.js** del proyecto y pega los dos valores entre las comillas:
   ```js
   window.CONFIG = {
     SUPABASE_URL: "https://abcdefgh.supabase.co",
     SUPABASE_KEY: "eyJhbGciOi...la-clave-larga...",
   };
   ```
2. Sube el config.js editado al repositorio de GitHub (reemplazando el anterior).
   Vercel redespliega solo en un minuto.

## Paso 5 · Verificar
Abre la app → clic en el chip de guardado (arriba a la derecha) → el diagnóstico debe
mostrar todos los pasos en ✅ y "Todo en orden". Listo: cada cambio de cualquier usuario
queda guardado en Supabase.

## Extra
- Si la app venía funcionando con el guardado anterior (Vercel Blob), al abrirla por primera
  vez en modo Supabase migra sola los datos existentes y separa las fotos del estado.
- El plan gratis pausa el proyecto si pasa 1 SEMANA entera sin ningún uso; con el uso diario
  del estudio nunca ocurre. Si algún día pasara, se reactiva con un clic en supabase.com.
- Nota de privacidad: igual que hasta ahora, cualquiera con el link de la app puede leer y
  editar. Si algún día quieres restringirlo, se puede añadir un código de acceso.
