/* RBR.LV lapu ielādētājs. Mozello lapā:
   <div id="rbr-app" data-lapa="sakums" lang="lv"></div>
   <script src="https://raivo8.github.io/rbr-dati/rbr.js"></script>
   data-lapa: sakums | rallija-kauss | statistika ;  lang: lv | en */
(function(){
var me=document.currentScript,BASE=(me&&me.src?me.src.replace(/[^\/]*(\?.*)?$/,''):'https://raivo8.github.io/rbr-dati/');
function run(box,html){box.innerHTML=html;var S=[].slice.call(box.querySelectorAll('script'));
 (function nx(){var o=S.shift();if(!o)return;var n=document.createElement('script');for(var i=0;i<o.attributes.length;i++)n.setAttribute(o.attributes[i].name,o.attributes[i].value);
  if(o.src){n.onload=n.onerror=nx;o.parentNode.replaceChild(n,o)}else{n.text=o.text;o.parentNode.replaceChild(n,o);nx()}})()}
[].slice.call(document.querySelectorAll('#rbr-app,.rbr-app')).forEach(function(box){
 if(box.getAttribute('data-ok'))return;box.setAttribute('data-ok','1');
 var lapa=box.getAttribute('data-lapa')||'sakums',lang=(box.getAttribute('lang')||'lv').toLowerCase()==='en'?'en':'lv';
 box.style.minHeight='60vh';box.innerHTML='<div style="padding:120px 20px;text-align:center;color:#8d96a5;font:15px Inter,system-ui,sans-serif">'+(lang==='en'?'Loading…':'Ielādē…')+'</div>';
 fetch(BASE+lapa+'-'+(lapa==='statistika'||lapa==='minirallijs'?'lv':lang)+'.html',{cache:'no-cache'}).then(function(r){if(!r.ok)throw r.status;return r.text()}).then(function(h){box.style.minHeight='';run(box,h)})
  .catch(function(){box.innerHTML='<div style="padding:120px 20px;text-align:center;color:#8d96a5;font:15px Inter,system-ui,sans-serif">'+(lang==='en'?'Could not load. Please refresh the page.':'Neizdevās ielādēt. Pārlādē lapu.')+'</div>'});
});
})();
