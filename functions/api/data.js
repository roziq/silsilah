// Cloudflare Pages Function. Butuh binding D1 "DB" serta secret "KODE_KELUARGA" (lihat) dan "KODE_ADMIN" (ubah).
export async function onRequest({ request, env }) {
  const json = (d, status = 200) =>
    Response.json(d, { status, headers: { 'cache-control': 'no-store' } });
  if (!env.DB || !env.KODE_KELUARGA || !env.KODE_ADMIN) return json({ error: 'Server belum dikonfigurasi' }, 500);
  const kode = request.headers.get('x-kode') || '';
  const admin = kode === encodeURIComponent(env.KODE_ADMIN);
  if (!admin && kode !== encodeURIComponent(env.KODE_KELUARGA))
    return json({ error: 'Kode salah' }, 401);
  if (request.method !== 'GET' && !admin) return json({ error: 'Hanya admin yang bisa mengubah' }, 403);

  await env.DB.prepare('CREATE TABLE IF NOT EXISTS silsilah (id INTEGER PRIMARY KEY, versi INTEGER, isi TEXT)').run();
  await env.DB.prepare("INSERT OR IGNORE INTO silsilah VALUES (1, 0, '[]')").run();

  await env.DB.prepare('CREATE TABLE IF NOT EXISTS foto (id TEXT PRIMARY KEY, data TEXT)').run();

  if (request.method === 'POST') {
    const f = await request.json().catch(() => null);
    if (!f || typeof f.id !== 'string' || typeof f.data !== 'string' ||
        !f.data.startsWith('data:image/jpeg;base64,') || f.data.length > 200000)
      return json({ error: 'Foto tidak valid' }, 400);
    await env.DB.prepare('INSERT OR REPLACE INTO foto VALUES (?, ?)').bind(f.id, f.data).run();
    return json({ ok: true });
  }
  if (request.method === 'GET') {
    const r = await env.DB.prepare('SELECT versi, isi FROM silsilah WHERE id = 1').first();
    const { results } = await env.DB.prepare('SELECT id, data FROM foto').all();
    return json({ admin, versi: r.versi, orang: JSON.parse(r.isi),
      foto: Object.fromEntries(results.map(f => [f.id, f.data])) });
  }
  if (request.method === 'PUT') {
    const body = await request.json().catch(() => null);
    if (!body || !Array.isArray(body.orang)) return json({ error: 'Data tidak valid' }, 400);
    const r = await env.DB.prepare('UPDATE silsilah SET versi = versi + 1, isi = ? WHERE id = 1 AND versi = ?')
      .bind(JSON.stringify(body.orang), body.versi).run();
    if (!r.meta.changes) return json({ error: 'Data sudah diubah orang lain' }, 409);
    return json({ versi: body.versi + 1 });
  }
  return json({ error: 'Metode tidak didukung' }, 405);
}
