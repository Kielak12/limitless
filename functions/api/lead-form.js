
export async function onRequestGet(context) {
  const url = new URL(context.request.url);
  const limit = Math.min(parseInt(url.searchParams.get('limit') || '20', 10), 500);
  try {
    const rows = await context.env.DB.prepare(
      `SELECT * FROM lead-form ORDER BY id DESC LIMIT ?`
    ).bind(limit).all();
    return new Response(JSON.stringify({ ok: true, items: rows.results || [] }), {
      headers: { 'content-type': 'application/json' }
    });
  } catch (err) {
    return new Response(JSON.stringify({ ok: false, error: String(err) }), { status: 500, headers: { 'content-type': 'application/json' } });
  }
}

export async function onRequestPost(context) {
  try {
    const formData = await context.request.formData();
    const fields = ["name", "email", "phone", "company", "website", "message", "plan"];
    const values = fields.map(k => (formData.get(k) ?? '').toString().slice(0, 1000));
    const required = ["name", "email", "message"];
    for (const r of required) {
      if (!formData.get(r) || String(formData.get(r)).trim() === '') {
        return new Response(JSON.stringify({ ok: false, error: `Brak pola: ${r}` }), { status: 400, headers: { 'content-type': 'application/json' } });
      }
    }
    const placeholders = fields.map(() => '?').join(', ');
    const sql = `INSERT INTO lead-form (name, email, phone, company, website, message, plan) VALUES (${placeholders})`;
    const stmt = context.env.DB.prepare(sql).bind(...values);
    const result = await stmt.run();
    return new Response(JSON.stringify({ ok: true, id: result.lastRowId }), {
      headers: { 'content-type': 'application/json' }
    });
  } catch (err) {
    return new Response(JSON.stringify({ ok: false, error: String(err) }), { status: 500, headers: { 'content-type': 'application/json' } });
  }
}
