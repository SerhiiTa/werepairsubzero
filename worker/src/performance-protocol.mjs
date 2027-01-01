export const events = ['page_view','phone_click','schedule_click','request_click','form_start','chat_open','form_success'];
export const validId = id => typeof id === 'string' && /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(id);
export async function readSmall(req) {
  if (!req.body || req.headers.get('content-encoding') || Number(req.headers.get('content-length')) > 512) throw Error();
  const r=req.body.getReader(), decoder=new TextDecoder('utf8',{fatal:true});
  let body='', size=0;
  try {
    for (;;) {
      const {done,value}=await r.read();
      if(done) return body+decoder.decode();
      if((size+=value.length)>512) {void r.cancel().catch(()=>{});throw Error();}
      body+=decoder.decode(value,{stream:true});
    }
  } finally { r.releaseLock(); }
}
export async function keyFor(secret) {
  if(typeof secret!=='string'||secret.length<32) throw Error();
  return crypto.subtle.importKey('raw',new TextEncoder().encode(secret),{name:'HMAC',hash:'SHA-256'},false,['sign','verify']);
}
