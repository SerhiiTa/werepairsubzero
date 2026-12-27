async function submissionFor(proof) {
  const bytes = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode('ads-withdraw-v1:'+proof)))
  bytes[6]=(bytes[6]&15)|64
  bytes[8]=(bytes[8]&63)|128
  const hex=Array.from(bytes.slice(0,16), b=>b.toString(16).padStart(2,'0')).join('')
  return [hex.slice(0,8),hex.slice(8,12),hex.slice(12,16),hex.slice(16,20),hex.slice(20)].join('-')
}
export async function revoke(request,env,headers={}) {
  const reply=(status)=>Response.json({revoked:status===200},{status,headers:{...headers,'Cache-Control':'no-store'}})
  if(request.method!=='POST'||!request.headers.get('content-type')?.startsWith('application/json'))return reply(400)
  if(!headers['Access-Control-Allow-Origin'])return reply(403)
  const key=env.publicKey, secret=env.WRA_SOURCE_SECRET
  if(!key||!secret)return reply(503)
  try {
    const reader=request.body.getReader()
    let raw=''
    for(;;){
      const {value,done}=await reader.read()
      if(done)break
      if(raw.length+value.length>512){await reader.cancel();return reply(413)}
      raw+=new TextDecoder().decode(value)
    }
    const {proof,revokedAt}=JSON.parse(raw)
    if(typeof proof!=='string'||!/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/.test(proof)||
      typeof revokedAt!=='string'||!Number.isFinite(Date.parse(revokedAt))||Date.parse(revokedAt)>Date.now())return reply(400)
    const providerEventId='werepairsubzero-'+await submissionFor(proof)
    const result=await fetch('https://app.homefixos.com/api/public/inbound/ads-consent',{
      method:'POST',redirect:'manual',signal:AbortSignal.timeout(10000),headers:{'Content-Type':'application/json',Authorization:'WRA-Source '+key.trim()+':'+secret.trim()},
      body:JSON.stringify({providerEventId,revokedAt,adUserData:'denied',policyVersion:'homefix-ads-measurement-v1'})})
    if(!result.ok){console.warn('withdraw_status',result.status);return reply(503)}
    const data=await result.json()
    return reply(result.ok&&data.persisted===true&&data.revoked===true?200:503)
  }catch{return reply(503)}
}
