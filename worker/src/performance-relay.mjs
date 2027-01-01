import {validateConsent} from '../../app/lib/privacy-consent.mjs';
import {site,paths} from './performance-paths.mjs';
import {events,validId,keyFor,readSmall} from './performance-protocol.mjs';

function allowed(req,env) {
  return env.PERFORMANCE_ENABLED==='true' && req.headers.get('sec-gpc')!=='1' &&
    ['https://'+site,'https://www.'+site].includes(req.headers.get('origin'));
}
async function deliver(env,event,path,id) {
  const data=JSON.stringify([site,event,path,id,Date.now()]);
  const mac=await crypto.subtle.sign('HMAC',await keyFor(env.PERFORMANCE_KEY),new TextEncoder().encode(data));
  const signature=Array.from(new Uint8Array(mac),v=>v.toString(16).padStart(2,'0')).join('');
  const res=await fetch('https://app.homefixos.com/api/public/website-performance',{
    method:'POST',redirect:'manual',body:data,headers:{'x-performance-signature':signature,...(event==='check'?{'x-performance-check':'1'}:{})},
    signal:AbortSignal.timeout(1500),cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer'
  });
  if(res.status>=300 && res.status<400)return 503;
  return res.status===204?204:res.status===429?429:503;
}
export async function ingest(req,env) {
  const reply=status=>new Response(null,{status,headers:{'Cache-Control':'no-store'}});
  if(env.PERFORMANCE_ENABLED==='false' && req.method==='POST' &&
     req.headers.get('origin')==='https://'+site && req.headers.get('sec-gpc')!=='1' &&
     req.headers.get('x-performance-check')==='1'){
    try{if(req.body && (await readSmall(req))!=='')return reply(400);}catch{return reply(400);}
    try{return reply(await deliver(env,'check','/',crypto.randomUUID()));}catch{return reply(503);}
  }
  if(!allowed(req,env))return reply(403);
  if(req.method!=='POST'||req.headers.get('content-type')?.split(';')[0]!=='text/plain')return reply(400);
  let data;
  try { data=JSON.parse(await readSmall(req)); } catch {return reply(400);}
  if(!Array.isArray(data)||data.length!==3)return reply(400);
  const [event,path,id]=data;
  if(!events.includes(event)||event==='form_success'||!paths.has(path)||!validId(id))return reply(400);
  try{return reply(await deliver(env,event,path,id));}catch{return reply(503);}
}
// Domain-separated pseudorandom retry key. Never send the booking reference to analytics.
export function accepted(req,env,defer,consent,submissionId,marker=req.headers.get('x-performance')) {
  try {
    if(!allowed(req,env)||validateConsent(consent)?.adUserData!=='granted'||typeof marker!=='string'||marker.length>240)return;
    const [id,path,...extra]=marker.split(':');
    if(!validId(id)||!paths.has(path)||extra.length)return;
    defer(async()=>{
      try{
        let retryKey=id;
        if(typeof submissionId==='string' && submissionId.length>0 && submissionId.length<=150){
          const mac=await crypto.subtle.sign('HMAC',await keyFor(env.PERFORMANCE_KEY),
            new TextEncoder().encode('website-performance:form:'+site+':'+submissionId));
          retryKey=Array.from(new Uint8Array(mac),v=>v.toString(16).padStart(2,'0')).join('');
        }
        await deliver(env,'form_success',path,retryKey);
      }catch{}
    });
  } catch {}
}
