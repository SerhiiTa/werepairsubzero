import {readConsent,CONSENT_KEY} from './privacy-consent.mjs';
import {paths,site} from './performance-paths.mjs';
const enabled=process.env.NEXT_PUBLIC_WEBSITE_PERFORMANCE==='true';
const endpoint='https://werepairsubzero-booking.werepairsubzero.workers.dev/api/website-performance/';
let last, viewed=false;
const started=new WeakSet(), submissions=new WeakMap();
function page(){
  try {
    if(!enabled || location.protocol!=='https:' || ![site,'www.'+site].includes(location.hostname) ||
       navigator.globalPrivacyControl || readConsent()?.adUserData!=='granted'||
       JSON.parse(window.localStorage.getItem(CONSENT_KEY)||'null')?.performanceVersion!=='website-performance-v1')return;
    const path=location.pathname.replace(/\/+$/,'')||'/';
    if(paths.has(path))return path;
  }catch{}
}
function emit(event){
  try{
    const path=page();
    if(!path || document.visibilityState!=='visible'||document.prerendering)return false;
    void fetch(endpoint,{method:'POST',credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store',
      redirect:'error',keepalive:true,body:JSON.stringify([event,path,crypto.randomUUID()])}).catch(()=>{});
    return true;
  }catch{return false;}
}
export function submission(kind){
  try{
    const path=page();
    if(!path)return;
    const form=document.querySelector('form[data-performance="'+kind+'"]');
    if(!form)return;
    if(!submissions.has(form))submissions.set(form,crypto.randomUUID());
    return submissions.get(form)+':'+path;
  }catch{}
}
/** @returns {Record<string,string>} */
export function headers(kind){
  const value=submission(kind);
  return value?{'x-performance':value}:{};
}
export function observe(){
  if(!enabled)return;
  function view(){
    if(last!==location.pathname){last=location.pathname;viewed=false;}
    if(!viewed)viewed=emit('page_view');
  }
  function start(e){
    const form=e.target.closest?.('form[data-performance]');
    if(e.isTrusted && form && !started.has(form) && emit('form_start'))started.add(form);
  }
  function click(e){
    if(!e.isTrusted)return;
    const el=e.target.closest?.('a,button');
    if(!el)return;
    if(!viewed)setTimeout(view,0);
    const href=el.getAttribute('href')||'';
    const label=(el.getAttribute('aria-label')||el.textContent||'').trim();
    if(/^tel:/i.test(href))emit('phone_click');
    else if(el.matches('[data-open-chat], [aria-label="Open chat"], #ifx-chat-btn')&&!document.querySelector('#ifx-chat.open'))emit('chat_open');
    else if(!el.closest('form')){
      if(/^request (online|repair|service)|^online request/i.test(label)||/^\/request-repair/.test(href))emit('request_click');
      else if(/^(schedule|book)(\s|$)/i.test(label)||/^\/(schedule|book)/.test(href))emit('schedule_click');
    }
  }
  view();
  const events=[['click',click],['input',start],['visibilitychange',view],['prerenderingchange',view]];
  for(const [type,fn] of events)document.addEventListener(type,fn,true);
  return ()=>{for(const [type,fn] of events)document.removeEventListener(type,fn,true);};
}
