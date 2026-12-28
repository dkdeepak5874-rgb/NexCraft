const json=(d,s=200)=>new Response(JSON.stringify(d),{status:s,headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}});
async function admin(r,env){
  if(typeof env.ADMIN_PASSWORD!=='string'||env.ADMIN_PASSWORD.length<16)return false;
  try{
    const authorization=r.headers.get('authorization')||'';
    if(!authorization.startsWith('Basic '))return false;
    const decoded=atob(authorization.slice(6)),pos=decoded.indexOf(':');
    if(pos<0||decoded.slice(0,pos)!=='owner')return false;
    const encode=new TextEncoder();
    const actual=new Uint8Array(await crypto.subtle.digest('SHA-256',encode.encode(decoded.slice(pos+1))));
    const expected=new Uint8Array(await crypto.subtle.digest('SHA-256',encode.encode(env.ADMIN_PASSWORD)));
    let diff=0;for(let i=0;i<actual.length;i++)diff|=actual[i]^expected[i];
    return diff===0;
  }catch{return false}
}
function serve(p){const f=files[p];if(!f)return new Response('Not found',{status:404});return new Response(Uint8Array.from(atob(f.b64),c=>c.charCodeAt(0)),{headers:{'Content-Type':f.mime,'X-Content-Type-Options':'nosniff','Cache-Control':p.startsWith('/assets/')?'public, max-age=31536000, immutable':'no-store'}})}
function mobile(value){if(!value)return '';const cleaned=value.replace(/[\s()-]/g,'');if(/^\+\d{8,15}$/.test(cleaned))return cleaned;if(/^[6-9]\d{9}$/.test(cleaned))return '+91'+cleaned;return null}
export default {async fetch(r,env){const u=new URL(r.url),p=u.pathname;try{
if(p==='/admin'||p==='/admin.html')return (await admin(r,env))?serve('/admin.html'):new Response('Owner sign-in required.',{status:401,headers:{'WWW-Authenticate':'Basic realm="NexCraft owner", charset="UTF-8"','Cache-Control':'no-store'}});
if(!['GET','HEAD'].includes(r.method)){const origin=r.headers.get('Origin');if(origin&&origin!==u.origin)return json({error:'Invalid origin'},403)}
if(p==='/api/leads'&&r.method==='POST'){if(!r.headers.get('content-type')?.includes('application/json'))return json({error:'Expected JSON'},415);let raw=await r.text(),b;if(raw.length>10000)return json({error:'Request too large'},413);try{b=JSON.parse(raw)}catch{return json({error:'Invalid request'},400)}if(!b||typeof b!=='object')return json({error:'Invalid request'},400);
const caps={name:80,business:120,service:80,message:2000};for(const [k,max] of Object.entries(caps))if(typeof b[k]!=='string'||!b[k].trim()||b[k].length>max)return json({error:'Please complete all fields correctly.'},400);
const email=typeof b.email==='string'?b.email.trim():'',whatsapp=typeof b.whatsapp==='string'?b.whatsapp.trim():'';if(!email&&!whatsapp)return json({error:'Provide either a WhatsApp number or email.'},400);if(email&&(!/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email)||email.length>160))return json({error:'Please enter a valid email.'},400);if(whatsapp&&(whatsapp.length>25||!mobile(whatsapp)))return json({error:'Enter a valid WhatsApp number including country code, e.g. +91.'},400);if(b.contactConsent!==true)return json({error:'Please agree to be contacted about this enquiry.'},400);
const id=crypto.randomUUID();await env.DB.prepare('INSERT INTO leads (id,name,email,business,service,message,whatsapp,contact_consent) VALUES (?,?,?,?,?,?,?,?)').bind(id,b.name.trim(),email,b.business.trim(),b.service.trim(),b.message.trim(),mobile(whatsapp),1).run();return json({reference:id.slice(0,8).toUpperCase()},201)}
if(p==='/api/leads'&&r.method==='GET'){if(!await admin(r,env))return json({error:'Owner access required'},403);const {results}=await env.DB.prepare('SELECT * FROM leads ORDER BY created_at DESC LIMIT 500').all();return json({leads:results})}
const m=p.match(/^\/api\/leads\/([a-f0-9-]{36})$/);if(m&&r.method==='PATCH'){if(!await admin(r,env))return json({error:'Owner access required'},403);let b;try{b=await r.json()}catch{return json({error:'Invalid request'},400)}if(!['new','contacted','closed'].includes(b?.status))return json({error:'Invalid status'},400);const result=await env.DB.prepare("UPDATE leads SET status=?,updated_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE id=?").bind(b.status,m[1]).run();if(!result.meta?.changes)return json({error:'Lead not found'},404);return json({id:m[1],status:b.status});}
if(p.startsWith('/api/'))return json({error:'Not found'},404);if(!['GET','HEAD'].includes(r.method))return new Response('Method not allowed',{status:405});return serve(p==='/'?'/index.html':p)
}catch(e){console.error('NexCraft service error',e.message);return json({error:'Service temporarily unavailable. Please try again.'},500)}}};
