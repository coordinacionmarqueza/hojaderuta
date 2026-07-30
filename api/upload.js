import { put } from '@vercel/blob';

export const config = { api: { bodyParser: { sizeLimit: '5mb' } } };

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Método no permitido' });
  }
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return res.status(503).json({ code: 'blob-not-configured', error: 'Falta conectar un Blob store en Vercel.' });
  }
  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
    const m = /^data:(image\/[a-z+.-]+);base64,(.+)$/i.exec((body && body.dataUrl) || '');
    if (!m) return res.status(400).json({ error: 'Imagen en formato inválido' });
    const buf = Buffer.from(m[2], 'base64');
    if (buf.length > 4 * 1024 * 1024) return res.status(413).json({ error: 'Imagen demasiado grande' });
    const safe = String((body && body.name) || 'foto').replace(/[^a-z0-9_.-]/gi, '_').slice(0, 60);
    const blob = await put(`hojaderuta/fotos/${Date.now()}-${safe}.jpg`, buf, {
      access: 'public',
      addRandomSuffix: false,
      contentType: m[1],
    });
    return res.status(200).json({ url: blob.url });
  } catch (e) {
    return res.status(500).json({ error: String((e && e.message) || e) });
  }
}
