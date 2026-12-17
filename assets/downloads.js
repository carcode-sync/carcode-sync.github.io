/* Use the public release assets; a Windows update is not an installer. */
const repos={windows:'CarCode-Updates',scanner:'CarCode-Scanner-Updates',pack:'CarCode-Pack-Updates',attivatore:'CarCode-Attivatore-Nuovo'};
const formats={scanner:/\.apk$/i,pack:/\.(apk|exe|msi|zip)$/i,attivatore:/\.apk$/i};
const unavailable='Nessun pacchetto pubblicato verificato in questo momento.';
const networkError='Verifica automatica non riuscita. Consulta le release pubbliche oppure riprova.';
function assetFor(data, app, name){
 const prefix='https://github.com/carlorelli97/'+repos[app]+'/releases/download/'+encodeURIComponent(data.tag_name)+'/';
 return (Array.isArray(data.assets)?data.assets:[]).find(a=>a&&typeof a.name==='string'&&name(a.name)&&Number.isSafeInteger(a.size)&&a.size>0&&a.browser_download_url===prefix+encodeURIComponent(a.name));
}
async function releaseFor(app){
 if(!Object.prototype.hasOwnProperty.call(repos,app)||app==='attivatore')return null;
 const response=await fetch('https://api.github.com/repos/carlorelli97/'+repos[app]+'/releases/latest',{headers:{Accept:'application/vnd.github+json'}});
 if(response.status===404)return null;
 if(!response.ok)throw Error('Release non verificabile');
 const data=await response.json();
 if(typeof data.tag_name!=='string'||!data.tag_name||data.draft||data.prerelease)return null;
 if(app==='pack'&&!/^v?1\.(?:[5-9]|[1-9][0-9])(?:\.|$)|^v?[2-9][0-9]*(?:\.|$)/i.test(data.tag_name))return null;
 let asset;
 if(app==='windows'){
  if(!assetFor(data,app,n=>n==='version.json'))return null;
  asset=assetFor(data,app,n=>/^CarCode_8\.5\.\d+\.zip$/i.test(n))||assetFor(data,app,n=>n==='CarCode-update.zip');
 }else{
  asset=assetFor(data,app,n=>formats[app].test(n));
 }
 return asset?{tag:data.tag_name,asset}:null;
}
function para(text){const p=document.createElement('p');p.className='fine';p.textContent=text;return p;}
document.querySelectorAll('[data-carcode-download]').forEach(async el=>{
 const app=el.dataset.carcodeDownload;
 try{
  const result=await releaseFor(app);
  if(!result){el.replaceChildren(para(unavailable));return;}
  const a=document.createElement('a');a.className='btn';a.href=result.asset.browser_download_url;
  a.textContent=app==='windows'?'Scarica pacchetto Windows':'Scarica pacchetto pubblicato';
  a.rel='noopener noreferrer';a.setAttribute('download','');
  el.replaceChildren(a,para('Versione '+result.tag+' · '+result.asset.name+(app==='windows'?' · Controlla le istruzioni della release prima di installare o aggiornare.':'')));
 }catch(err){el.replaceChildren(para(networkError));if(app!=='attivatore'&&repos[app]){const a=document.createElement('a');a.className='more';a.href='https://github.com/carlorelli97/'+repos[app]+'/releases';a.textContent='Consulta le release pubbliche';el.append(a);}}
});
