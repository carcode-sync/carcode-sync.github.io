'use strict';
(function(){
 const form=document.getElementById('license-form');
 if(!form)return;
 const get=id=>document.getElementById(id);
 const status=get('request-status');
 const phone=get('telefono');
 const required=['azienda','piva','telefono','email'];
 const clean=id=>get(id).value.trim();
 function check(){
   for(const id of required)get(id).setCustomValidity(clean(id)?'':'Compila questo campo.');
   const digits=clean('telefono').replace(/\D/g,'');
   if(clean('telefono')&&(digits.length<6||digits.length>15||!/^[+0-9 ()./-]+$/.test(clean('telefono'))))phone.setCustomValidity('Inserisci un numero di telefono valido.');
 }
 for(const id of required)get(id).addEventListener('input',()=>get(id).setCustomValidity(''));
 form.addEventListener('submit',event=>{
   event.preventDefault();
   check();
   if(!form.reportValidity())return;
   const body=['Richiesta licenza aziendale CarCode Sync','','Azienda: '+clean('azienda'),'Partita IVA: '+clean('piva').toUpperCase(),'Telefono: '+clean('telefono'),'Email: '+clean('email'),'ID PC (facoltativi): '+(clean('pc')||'Da comunicare successivamente'),'','Offerta: 3 anni gratuiti dall’attivazione, poi 150 € all’anno.'].join('\r\n');
   get('request-copy').value=body;
   get('request-preview').hidden=false;
   status.textContent='Richiesta preparata. Conferma l’invio nel tuo programma di posta. Non è ancora stata ricevuta.';
   window.location.href='mailto:carlo.relli.97@gmail.com?subject='+encodeURIComponent('CarCode - Richiesta attivazione aziendale')+'&body='+encodeURIComponent(body);
 });
 get('copy-request').addEventListener('click',async()=>{
   try{await navigator.clipboard.writeText(get('request-copy').value);status.textContent='Testo copiato. Incollalo nella tua email e invialo all’indirizzo indicato.';}
   catch(e){get('request-copy').focus();get('request-copy').select();status.textContent='Seleziona e copia il testo della richiesta, poi invialo per email.';}
 });
 get('prepare-request').disabled=false;
})();