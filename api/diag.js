import { put, del } from '@vercel/blob';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  const out = { funcion: true, token: !!process.env.BLOB_READ_WRITE_TOKEN, escritura: false, lectura: false, error: null };
  if (!out.token) return res.status(200).json(out);
  try {
    const key = 'hojaderuta/diag-' + Date.now() + '.txt';
    const marca = 'ok-' + Date.now();
    const b = await put(key, marca, { access: 'public', addRandomSuffix: false, contentType: 'text/plain' });
    out.escritura = true;
    const r = await fetch(b.url, { cache: 'no-store' });
    out.lectura = r.ok && (await r.text()) === marca;
    try { await del(b.url); } catch (e) {}
  } catch (e) {
    out.error = String((e && e.message) || e);
  }
  return res.status(200).json(out);
}
