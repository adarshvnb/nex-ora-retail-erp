/* NEX-ORA searchable Brand dropdown: brands-list.txt?v=20261228b merged with imported/existing brands, de-duplicated. Excel Import UI removed. */
(function(){'use strict';
var FILE=[],BRANDS=[],SEEN={},invBrand='',lastSig='',timer=null;
function norm(s){return String(s==null?'':s).trim().replace(/\s+/g,' ');}
function key(s){return norm(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');}
function isPh(s){var k=key(s);return !k||k==='all'||k==='all brands'||k==='brand'||k==='select brand';}
function imported(){
 var out=Object.keys(SEEN).map(function(k){return SEEN[k];});
 try{if(window.importedLists&&Array.isArray(window.importedLists.brands))out=out.concat(window.importedLists.brands); }catch(e){}
 [window.importedProducts,window.products].forEach(function(a){if(Array.isArray(a))a.forEach(function(p){if(p&&p.brand)out.push(p.brand);});});
 return out;
}
function compute(){
 var map={},order=[];
 FILE.forEach(function(b){var k=key(b);if(k&&!isPh(b)&&!map[k]){map[k]=norm(b);order.push(k);}});
 imported().forEach(function(b){var k=key(b);if(!k||isPh(b))return;if(!map[k])order.push(k);map[k]=norm(b);});
 BRANDS=order.map(function(k){return map[k];}).sort(function(a,b){return a.localeCompare(b);});
 window.NEX_ORA_BRANDS=BRANDS;
 var dl=document.getElementById('nex-brand-list-all');
 if(dl&&dl.dataset.n!=String(BRANDS.length)){dl.dataset.n=String(BRANDS.length);dl.innerHTML=BRANDS.map(function(b){return '<option value="'+b.replace(/&/g,'&amp;').replace(/"/g,'&quot;')+'"></option>';}).join('');}
}
function datalist(){
 var dl=document.getElementById('nex-brand-list-all');
 if(!dl){dl=document.createElement('datalist');dl.id='nex-brand-list-all';document.body.appendChild(dl);compute();}
 return dl;
}
function matchBrand(v){var k=key(v);for(var i=0;i<BRANDS.length;i++)if(key(BRANDS[i])===k)return BRANDS[i];return '';}
function enhanceSelect(sel){
 if(sel.options.length<200)Array.prototype.forEach.call(sel.options,function(o){var v=norm(o.value||o.textContent);if(v&&!isPh(v))SEEN[key(v)]=v;});
 if(sel.options.length!==BRANDS.length+1){
  var cur=sel.value,ph='All';
  if(sel.options.length&&isPh(sel.options[0].textContent))ph=norm(sel.options[0].textContent)||'All';
  sel.innerHTML='<option value="'+ph.replace(/"/g,'&quot;')+'">'+ph+'</option>'+BRANDS.map(function(b){return '<option value="'+b.replace(/&/g,'&amp;').replace(/"/g,'&quot;')+'">'+b.replace(/&/g,'&amp;').replace(/</g,'&lt;')+'</option>';}).join('');
  sel.value=matchBrand(cur)||ph;
 }
 sel.dataset.nexBrandCount=String(BRANDS.length);
 if(sel.dataset.nexEnhanced)return;sel.dataset.nexEnhanced='1';
 datalist();
 var input=document.createElement('input');
 input.type='search';input.className=sel.className;input.placeholder='Search brand\u2026';
 input.setAttribute('aria-label','Brand');input.setAttribute('list','nex-brand-list-all');
 input.autocomplete='off';input.dataset.nexBrandSearch='1';input.style.width='100%';
 sel.parentNode.insertBefore(input,sel);
 sel.style.display='none';sel.setAttribute('aria-hidden','true');sel.tabIndex=-1;
 function commit(){
  var v=norm(input.value),m=matchBrand(v);
  if(v&&!m)return;input.value=m;
  var target=m||'All';
  if(sel.value!==target){sel.value=target;sel.dispatchEvent(new Event('input',{bubbles:true}));sel.dispatchEvent(new Event('change',{bubbles:true}));}
 }
 input.addEventListener('change',commit);
 input.addEventListener('input',function(){var v=norm(input.value);if(!v||matchBrand(v))commit();});
}
function enhanceInput(inp){
 if(inp.dataset.nexBrandSearch)return;datalist();
 inp.setAttribute('list','nex-brand-list-all');inp.dataset.nexBrandCount=String(BRANDS.length);
 if(!inp.placeholder)inp.placeholder='Search brand\u2026';
}
function invPanel(){
 var hs=document.querySelectorAll('h3,h2');
 for(var i=0;i<hs.length;i++)if(norm(hs[i].textContent)==='Inventory list')return hs[i].closest('.panel')||hs[i].parentElement;
 return null;
}
function filterInv(panel){
 if(!panel)return;
 var bySku={};
 [window.products,window.importedProducts].forEach(function(a){if(Array.isArray(a))a.forEach(function(p){if(p)bySku[norm(p.sku||p.code||p.id)]=p.brand||'';});});
 panel.querySelectorAll('tbody tr').forEach(function(tr){
  if(!invBrand){tr.style.display='';return;}
  var sku=tr.cells.length?norm(tr.cells[0].textContent):'';
  var b=bySku[sku]||'';
  tr.style.display=(key(b)===key(invBrand)||key(tr.textContent).indexOf(key(invBrand))>-1)?'':'none';
 });
}
function enhanceInventory(){
 var panel=invPanel();if(!panel)return;
 if(!document.getElementById('nexInvBrand')){
  datalist();
  var wrap=document.createElement('label');wrap.textContent='Brand ';
  var input=document.createElement('input');
  input.id='nexInvBrand';input.type='search';input.placeholder='Search brand\u2026';
  input.setAttribute('aria-label','Brand');input.setAttribute('list','nex-brand-list-all');
  input.autocomplete='off';input.value=invBrand;input.dataset.nexBrandSearch='1';
  wrap.appendChild(input);
  var row=panel.querySelector('.row');
  if(row)row.appendChild(wrap);else panel.insertBefore(wrap,panel.children[1]||null);
  function commit(){var v=norm(input.value),m=matchBrand(v);if(v&&!m)return;input.value=m;invBrand=m;filterInv(panel);}
  input.addEventListener('change',commit);
  input.addEventListener('input',function(){var v=norm(input.value);if(!v||matchBrand(v))commit();});
 }
 filterInv(panel);
}
function removeExcel(){
 if(!document.getElementById('nex-no-excel-import')){
  var st=document.createElement('style');st.id='nex-no-excel-import';
  st.textContent='#nexImportBtn,#nexImportBtnInv,#nexImpOv{display:none!important}';
  (document.head||document.documentElement).appendChild(st);
 }
 document.querySelectorAll('#nexImportBtn,#nexImportBtnInv,#nexImpOv').forEach(function(n){n.remove();});
 document.querySelectorAll('a,button,li,[role="menuitem"]').forEach(function(n){
  if(/^[^a-z]*excel\s*import$/i.test(norm(n.textContent))){var li=n.closest('li');(li&&norm(li.textContent).length<60?li:n).remove();}
 });
}
function apply(){
 removeExcel();
 var sel=document.getElementById('iw_brand');if(sel)enhanceSelect(sel);
 document.querySelectorAll('select[id*="brand" i]').forEach(function(s){if(s!==sel)enhanceSelect(s);});
 document.querySelectorAll('input[placeholder*="brand" i]').forEach(enhanceInput);
 enhanceInventory();
}
function sig(){
 var s='';
 try{s=[window.importedLists&&window.importedLists.brands?window.importedLists.brands.length:0,window.importedProducts?window.importedProducts.length:0,window.products?window.products.length:0,FILE.length].join(':');}catch(e){}
 return s;
}
function tick(){
 var s=sig();
 if(s!==lastSig){lastSig=s;var sel=document.getElementById('iw_brand');if(sel&&sel.options.length<200)Array.prototype.forEach.call(sel.options,function(o){var v=norm(o.value);if(v&&!isPh(v))SEEN[key(v)]=v;});compute();}
 apply();
}
function schedule(){if(timer)return;timer=setTimeout(function(){timer=null;tick();},250);}
function start(){
 compute();tick();
 new MutationObserver(function(){
  if(document.getElementById('nexImportBtn')||document.getElementById('nexImportBtnInv')||document.getElementById('nexImpOv'))schedule();
  else if(invPanel()&&!document.getElementById('nexInvBrand'))schedule();
  else{var sel=document.getElementById('iw_brand');if(sel&&(!sel.dataset.nexEnhanced||sel.options.length!==BRANDS.length+1))schedule();}
 }).observe(document.documentElement,{childList:true,subtree:true});
 setInterval(tick,3000);
 fetch(new URL('brands-list.txt?v=20261228b',window.location.href),{cache:'no-cache'})
  .then(function(r){if(!r.ok)throw new Error(r.status);return r.text();})
  .then(function(t){FILE=t.split(/[,\n\r;]+/).map(function(s){return norm(s.replace(/^["']|["']$/g,''));}).filter(Boolean);window.NEX_ORA_FILE_BRAND_COUNT=FILE.length;lastSig='';tick();})
  .catch(function(){});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
