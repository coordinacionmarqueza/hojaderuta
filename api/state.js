import { put, list, del } from '@vercel/blob';

const PREFIX = 'hojaderuta/state-';
const KEEP = 5; // versiones recientes a conservar

function tsOf(pathname) {
  const m = /state-(\d+)/.exec(pathname || '');
  return m ? Number(m[1]) : 0;
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return res.status(503).json({
      code: 'blob-not-configured',
      error: 'Falta conectar un Blob store al proyecto en Vercel (Storage → Create Database → Blob → Connect Project → Redeploy).',
    });
  }
  try {
    if (req.method === 'GET') {
      const { blobs } = await list({ prefix: PREFIX, limit: 1000 });
      if (!blobs.length) return res.status(200).json({ exists: false });
      blobs.sort((a, b) => tsOf(b.pathname) - tsOf(a.pathname));
      const r = await fetch(blobs[0].url, { cache: 'no-store' });
      if (!r.ok) throw new Error('No se pudo leer el estado guardado (http ' + r.status + ')');
      const state = await r.json();
      return res.status(200).json({ exists: true, state });
    }
    if (req.method === 'PUT' || req.method === 'POST') {
      const state = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
      if (!state || typeof state !== 'object' || !Array.isArray(state.models)) {
        return res.status(400).json({ error: 'Estado inválido' });
      }
      // Cada guardado es un archivo NUEVO e inmutable: sin sobrescrituras ni caché de por medio
      const key = PREFIX + Date.now() + '-' + Math.random().toString(36).slice(2, 6) + '.json';
      await put(key, JSON.stringify(state), {
        access: 'public',
        addRandomSuffix: false,
        contentType: 'application/json',
      });
      // Limpieza: conservar solo las versiones más recientes (si falla, no afecta el guardado)
      try {
        const { blobs } = await list({ prefix: PREFIX, limit: 1000 });
        const old = blobs.sort((a, b) => tsOf(b.pathname) - tsOf(a.pathname)).slice(KEEP);
        if (old.length) await del(old.map(b => b.url));
      } catch (e) {}
      return res.status(200).json({ ok: true, version: state.version });
    }
    res.setHeader('Allow', 'GET, PUT, POST');
    return res.status(405).json({ error: 'Método no permitido' });
  } catch (e) {
    return res.status(500).json({ error: String((e && e.message) || e) });
  }
}
