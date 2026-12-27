import test from 'node:test';
import assert from 'node:assert/strict';
import worker from '../worker/src/index.js';
test('only a valid explicit consent and one click reach the CRM; never put IDs in the page URL',async()=>{
 const original=globalThis.fetch;
 const tasks=[],sent=[];
 globalThis.fetch=async(url,options)=>{if(String(url).includes('inbound/website')){sent.push(JSON.parse(options.body));return Response.json({ok:true,accepted:true,persisted:true});}return Response.json({ok:true});};
 try{
 const consent={adUserData:'granted',policyVersion:'homefix-ads-measurement-v1',recordedAt:new Date().toISOString()};
 for(const [choice,utm,gpc,allowed] of [[consent,{gclid:'test-click'},false,true],[null,{gclid:'test-click'},false,false],[consent,{gclid:'test-click',gbraid:'other'},false,false],[consent,{gclid:'test-click'},true,false]]){
 const providerEventId='werepairsubzero-'+crypto.randomUUID();
 const body={providerEventId,name:'Example',phone:'3465550100',address:'123 Example St',zip:'77450',issue:'Mock test only',date:'2026-12-29',time:'Morning',page:'https://werepairsubzero.com/book/?gclid=private',adsMeasurement:choice,attribution:{utm}};
 const req=new Request('https://worker.example/',{method:'POST',headers:{Origin:'https://werepairsubzero.com','Content-Type':'application/json',...(gpc?{'sec-gpc':'1'}:{})},body:JSON.stringify(body)});
 const res=await worker.fetch(req,{BOOKINGS_KV:{get:async()=>null,put:async()=>{}},WRA_SOURCE_SECRET:'mock',BOT_TOKEN:'mock',CHAT_ID:'mock'},{waitUntil:p=>tasks.push(p)});
 assert.equal(res.status,200);await Promise.all(tasks);
 const p=sent.at(-1);assert.equal(p.attribution.landingPageUrl,'https://werepairsubzero.com/book/');assert.equal(Boolean(p.attribution.metadata),allowed);
 if(allowed){assert.deepEqual(p.attribution.metadata.googleAdsClickIds,{gclid:'test-click'});assert.equal(p.attribution.metadata.googleAdsMeasurementConsent.providerEventId,providerEventId);}
 }
 }finally{globalThis.fetch=original;}
});