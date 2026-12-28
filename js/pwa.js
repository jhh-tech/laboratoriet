/* Installerbar app: service worker och installationsknapp. */
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
{let ask=null;const installed=matchMedia('(display-mode: fullscreen),(display-mode: standalone)').matches||navigator.standalone;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();ask=e;$('inst').hidden=false});
addEventListener('appinstalled',()=>$('inst').hidden=true);
$('inst').onclick=async()=>{if(!ask)return;ask.prompt();await ask.userChoice;ask=null;$('inst').hidden=true};
const ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);if(ios&&!installed)$('ios').hidden=false}
