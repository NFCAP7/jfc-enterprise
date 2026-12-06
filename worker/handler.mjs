const limits = { full_name: 160, company: 240, email: 254, purpose: 100, market: 240, referrer: 240, brief: 4000 };
export async function intake(request, env) {
  const reply = (data, status) => Response.json(data, { status, headers: { 'Cache-Control': 'no-store' } });
  if (request.method !== 'POST') return reply({}, 405);
  const origin = request.headers.get('Origin');
  if (origin && origin !== new URL(request.url).origin) return reply({}, 403);
  if (!request.headers.get('Content-Type')?.startsWith('application/json')) return reply({}, 415);
  let data;
  try {
    const body = await request.text();
    if (body.length > 12000) return reply({}, 413);
    data = JSON.parse(body);
  } catch { return reply({}, 400); }
  if (!data || !['en','es'].includes(data.language) || !/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(data.request_id)) return reply({}, 400);
  for (const [key, limit] of Object.entries(limits)) {
    if (typeof data[key] !== 'string') return reply({}, 400);
    data[key] = data[key].trim();
    if (data[key].length > limit || (key !== 'referrer' && !data[key])) return reply({}, 400);
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) return reply({}, 400);
  try {
    await env.DB.prepare('INSERT INTO introductions (request_id,language,full_name,company,email,purpose,market,referrer,brief) VALUES (?,?,?,?,?,?,?,?,?) ON CONFLICT(request_id) DO NOTHING')
      .bind(data.request_id,data.language,...Object.keys(limits).map(key => data[key])).run();
    return reply({ received: true }, 200);
  } catch { return reply({}, 503); }
}
export default {
  async fetch(request, env) {
    let path = new URL(request.url).pathname;
    if (path === '/api/introductions') return intake(request,env);
    if (path === '/') path = '/index.html';
    const file = Object.hasOwn(assets,path) && assets[path];
    if (!file || !['GET','HEAD'].includes(request.method)) return new Response('Not found',{status:404});
    return new Response(request.method === 'HEAD' ? null : Uint8Array.from(atob(file[1]), c => c.charCodeAt(0)),{headers:{'Content-Type':file[0]}});
  }
};
