// A fixed-value cookie suppresses repeat visits without assigning a visitor ID.
export default async function visits(req, res) {
  res.setHeader('Cache-Control','private, no-store');
  const method = req.method;
  if (!['GET','POST'].includes(method)) return res.status(405).end();
  const origin = req.headers.origin;
  if (method==='POST' && (origin !== 'https://'+req.headers.host || req.headers['x-rusukh-page']!=='library')) return res.status(403).end();
  const known = /(?:^|;\s*)rusukh_visit=1(?:;|$)/.test(req.headers.cookie || '');
  const count = method==='POST' && !known && !/bot|crawler|spider|preview|headless/i.test(req.headers['user-agent'] || '');
  const {VITE_SUPABASE_URL:url,VITE_SUPABASE_PUBLISHABLE_KEY:key,RUSUKH_VISIT_TOKEN:token}=process.env;
  if (!url || !key || !token) return res.status(503).end();
  try {
    const r=await fetch(url+'/rest/v1/rpc/rusukh_visits',{
      method:'POST',headers:{apikey:key,'Content-Type':'application/json'},
      body:JSON.stringify({p_token:token,p_count:count}),signal:AbortSignal.timeout(4500)
    });
    if(!r.ok) return res.status(503).end();
    const total=await r.json();
    if(!Number.isSafeInteger(total)||total<0) return res.status(503).end();
    if(method==='POST') res.setHeader('Set-Cookie','rusukh_visit=1; Max-Age=1800; Path=/api/visits; HttpOnly; Secure; SameSite=Strict');
    return res.status(200).json({total});
  } catch { return res.status(503).end(); }
}
