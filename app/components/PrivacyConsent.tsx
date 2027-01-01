'use client';
import {usePathname} from 'next/navigation';
import {useEffect,useState} from 'react';
import {createConsentMeter} from '../lib/consent-metrics.mjs';
import {readConsent,saveConsent,CONSENT_KEY} from '../lib/privacy-consent.mjs';
import {captureRequestAttribution} from '../lib/request-attribution.mjs';
type GoogleWindow=Window&{dataLayer?:unknown[];gtag?:(...args:unknown[])=>void;[key:string]:unknown};
const host='werepairsubzero.com';
const meter=createConsentMeter(host);
const denied={ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied'};
const granted={...denied,ad_storage:'granted',ad_user_data:'granted',analytics_storage:'granted'};
function syncAnalytics(id:string|undefined,allowed:boolean){
 if(!id||![host,'www.'+host].includes(location.hostname))return;
 const w=window as unknown as GoogleWindow;
 w['ga-disable-'+id]=!allowed;
 if(!allowed){
   w.gtag?.('consent','update',denied);
   return;
 }
 if(!w.gtag){
   w.dataLayer=w.dataLayer||[];
   // Google tag expects an arguments object in the dataLayer.
   // eslint-disable-next-line prefer-rest-params
   w.gtag=function(){w.dataLayer!.push(arguments);};
   w.gtag('consent','default',denied);
   w.gtag('consent','update',granted);
   w.gtag('js',new Date());
   w.gtag('config',id,{allow_google_signals:false,allow_ad_personalization_signals:false});
   const script=document.createElement('script');
   script.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(id);
   script.async=true;document.head.appendChild(script);
 }else w.gtag('consent','update',granted);
}
export function PrivacySettingsButton(){return <button className="privacy-settings-link" type="button" onClick={()=>window.dispatchEvent(new Event('homefix:privacy-settings'))}>Privacy settings</button>;}
export function PrivacyConsent({analyticsId}:{analyticsId?:string}){
 const path=usePathname();
 const [visible,setVisible]=useState(false),[gpc,setGpc]=useState(false);
 const [settings,setSettings]=useState(false);
 useEffect(()=>{if(visible)meter.show(settings?'settings':'initial');else meter.hide();},[visible,settings]);
 useEffect(()=>{
   const signal=(navigator as Navigator&{globalPrivacyControl?:boolean}).globalPrivacyControl===true;
   setGpc(signal);
   function sync(){const choice=readConsent();syncAnalytics(analyticsId,choice?.adUserData==='granted');captureRequestAttribution();setSettings(false);setVisible(!signal&&!choice);}
   sync();
   const open=()=>{setSettings(true);setVisible(true);};
   const storage=(event:StorageEvent)=>{if(event.key===CONSENT_KEY||event.key===null)sync();};
   window.addEventListener('homefix:privacy-settings',open);window.addEventListener('storage',storage);
   window.addEventListener('pageshow',sync);
   return ()=>{window.removeEventListener('homefix:privacy-settings',open);window.removeEventListener('storage',storage);window.removeEventListener('pageshow',sync);};
 },[analyticsId,path]);
 function choose(choice:'granted'|'denied'){
   meter.show(settings?'settings':'initial');if(readConsent()?.adUserData===choice)meter.hide();else meter.choose(choice);
   const record=saveConsent(choice,window,Date.now(),true);syncAnalytics(analyticsId,record?.adUserData==='granted');captureRequestAttribution();setVisible(false);
 }
 if(!visible)return null;
 return <section className="privacy-choice" aria-label="Privacy choices">
   <div><strong>Your privacy matters</strong><p>Accept also enables our own aggregate website analytics. Allow optional analytics and Google Ads measurement, including advertising click IDs, confirmed bookings and paid repair values. No names, phone numbers or addresses are sent for this purpose. You can book service either way. We count privacy-banner displays and button choices in aggregate without visitor IDs or tracking cookies. <a href="/privacy/#cookies-and-external-tools">Privacy policy</a>.</p></div>
   {gpc?<p>Your browser’s Global Privacy Control is enabled. Optional measurement is off.</p>:null}
   <div className="privacy-choice-actions"><button type="button" onClick={()=>choose('denied')}>Essential only</button><button type="button" disabled={gpc} onClick={()=>choose('granted')}>Accept</button></div>
 </section>;
}
