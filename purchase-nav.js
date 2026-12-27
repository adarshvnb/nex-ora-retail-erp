/* NEX-ORA Purchase menu: same pattern as Reporting. Purchase expands Quotation/Order/Receipt/Return/Expense; Receipt expands GRN (existing GRN receiving/list), Return expands GRV (sample grid). Order=LPO. */
(function(){
'use strict';var open=false,openSub='',current='',applying=false;
var ITEMS=[{id:'quotation',label:'Quotation',icon:'\uD83E\uDDFE',sub:'Supplier quotations & comparison'},{id:'order',label:'Order',icon:'\uD83D\uDCC4',sub:'Local Purchase Orders (LPO)'},{id:'receipt',label:'Receipt',icon:'\uD83D\uDCE5',sub:'Goods Receipt Notes (GRN)'},{id:'return',label:'Return',icon:'\u21A9\uFE0F',sub:'Purchase returns to suppliers'},{id:'expense',label:'Expense',icon:'\uD83D\uDCB8',sub:'Freight, customs & purchase expenses'}];
var CHILDREN={receipt:[{id:'grn',label:'GRN',icon:'\uD83D\uDCE5',sub:'Goods Receipt Note - existing receiving / list',parent:'Receipt'}],return:[{id:'grv',label:'GRV',icon:'\u21A9\uFE0F',sub:'Goods Return Voucher',parent:'Return'}]};
function findItem(id){var all=ITEMS.concat(CHILDREN.receipt,CHILDREN.return);return all.filter(function(x){return x.id===id;})[0];}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function aed(n){return 'AED '+Number(n||0).toLocaleString('en-AE',{minimumFractionDigits:2,maximumFractionDigits:2});}
function rowsFor(id){var p=[];try{p=Array.isArray(window.purchases)?window.purchases:[];}catch(e){}
if(id==='order'&&p.length)return p.map(function(x){return[x.id,x.supplier,x.date||'-',x.item||'-',aed(x.amount),x.status||'Open'];});
if(id==='receipt'&&p.length)return p.map(function(x,i){return['GRN-'+(2401+i),x.id,x.supplier,x.date||'-',aed(x.amount),x.status==='Received'?'Received':'Pending receipt'];});
return{quotation:[['PQ-1042','Al Noor Trading LLC','22 Dec 2026','05 Jan 2027',aed(18450),'Awaiting approval'],['PQ-1041','Gulf Fresh Supplies','21 Dec 2026','04 Jan 2027',aed(9320),'Compared'],['PQ-1040','Emirates Packaging Co.','20 Dec 2026','03 Jan 2027',aed(4715.5),'Draft'],['PQ-1039','Desert Rose Foods','19 Dec 2026','02 Jan 2027',aed(12780),'Approved'],['PQ-1038','City Mart Wholesale','18 Dec 2026','01 Jan 2027',aed(6640),'Expired']],order:[['LPO-501','Fresh Foods LLC','27 Dec 2026','Fresh produce assortment',aed(4820),'Approved'],['LPO-502','Daily Goods Trading','27 Dec 2026','Daily essentials',aed(2145.5),'GRN received'],['LPO-503','Care Supplies Co','27 Dec 2026','Care products',aed(980),'Draft']],receipt:[['GRN-2401','LPO-502','Daily Goods Trading','27 Dec 2026',aed(2145.5),'Received'],['GRN-2402','LPO-501','Fresh Foods LLC','27 Dec 2026',aed(4820),'Pending receipt'],['GRN-2403','LPO-503','Care Supplies Co','27 Dec 2026',aed(980),'Pending receipt']],return:[['PR-0312','Al Noor Trading LLC','LPO-0996','Damaged packaging',aed(1240),'Approved'],['PR-0311','Gulf Fresh Supplies','LPO-0994','Short expiry',aed(860.5),'Sent to supplier'],['PR-0310','Emirates Packaging Co.','LPO-0991','Wrong size supplied',aed(2150),'Credit note received'],['PR-0309','City Mart Wholesale','LPO-0988','Quality issue',aed(540),'Draft']],grv:[['GRV-0312','Al Noor Trading LLC','GRN-2388 / LPO-0996','Damaged packaging',aed(1240),'Approved'],['GRV-0311','Gulf Fresh Supplies','GRN-2385 / LPO-0994','Short expiry',aed(860.5),'Sent to supplier'],['GRV-0310','Emirates Packaging Co.','GRN-2381 / LPO-0991','Wrong size supplied',aed(2150),'Credit note received'],['GRV-0309','City Mart Wholesale','GRN-2379 / LPO-0988','Quality issue',aed(540),'Draft'],['GRV-0308','Daily Goods Trading','GRN-2401 / LPO-502','Damaged cartons',aed(315.25),'Pending approval']],expense:[['PE-2210','Freight','DHL Global Forwarding','23 Dec 2026',aed(1350),'Posted'],['PE-2209','Customs duty','Dubai Customs','23 Dec 2026',aed(2480.75),'Posted'],['PE-2208','Clearing','Al Futtaim Logistics','22 Dec 2026',aed(750),'Approved'],['PE-2207','Transport','Emirates Transport','21 Dec 2026',aed(420),'Pending'],['PE-2206','Insurance','Orient Insurance','20 Dec 2026',aed(610),'Posted']]}[id]||[];}
var COLS={quotation:['Reference','Supplier','Date','Valid until','Amount','Status'],order:['LPO No.','Supplier','Date','Item','Amount','Status'],receipt:['GRN No.','LPO No.','Supplier','Date','Amount','Status'],return:['Reference','Supplier','Original LPO','Reason','Amount','Status'],grv:['GRV No.','Supplier','Original GRN / LPO','Reason','Amount','Status'],expense:['Reference','Category','Payee','Date','Amount','Status']};
function css(){if(document.getElementById('purchaseNavCss'))return;var s=document.createElement('style');s.id='purchaseNavCss';s.textContent=[
'.purchaseSection{background:rgba(255,255,255,.42);border:1px solid rgba(255,255,255,.65);border-radius:18px;padding:6px;margin:2px 0;backdrop-filter:blur(18px) saturate(1.5);-webkit-backdrop-filter:blur(18px) saturate(1.5);box-shadow:0 8px 24px rgba(30,40,80,.10),inset 0 1px 0 rgba(255,255,255,.7)}',
'body.dark .purchaseSection{background:rgba(255,255,255,.07);border-color:rgba(255,255,255,.14);box-shadow:0 8px 24px rgba(0,0,0,.35)}',
'.purchaseSection .purchaseHead{width:100%;display:flex;align-items:center;gap:8px}',
'.purchaseChevron{margin-left:auto;transition:transform .45s cubic-bezier(.34,1.56,.64,1);opacity:.75}',
'.purchaseSection.open>.purchaseHead .purchaseChevron{transform:rotate(90deg)}',
'.purchaseSubWrap{max-height:0;opacity:0;overflow:hidden;transform:translateY(-4px);transition:max-height .5s cubic-bezier(.34,1.4,.64,1),opacity .3s,transform .45s cubic-bezier(.34,1.56,.64,1)}',
'.purchaseSection.open .purchaseSubWrap{max-height:460px;opacity:1;transform:none}',
'.purchaseSub{display:flex;align-items:center;gap:9px;width:calc(100% - 14px);margin:3px 0 3px 14px;padding:9px 11px;border:1px solid transparent;border-radius:12px;background:transparent;color:inherit;font:inherit;font-size:13.5px;font-weight:600;text-align:left;cursor:pointer;transition:background .2s,transform .25s cubic-bezier(.34,1.56,.64,1)}',
'.purchaseSub:hover{background:rgba(127,140,255,.16);transform:translateX(2px)}',
'.purchaseSub.active{background:linear-gradient(135deg,rgba(99,102,241,.92),rgba(168,85,247,.88));color:#fff;box-shadow:0 6px 16px rgba(99,102,241,.35)}',
'.purchaseNestHead .purchaseChevron{font-size:15px}',
'.purchaseNestHead.open{background:rgba(127,140,255,.16)}',
'.purchaseNestHead.open .purchaseChevron{transform:rotate(90deg)}',
'.purchaseNestWrap{max-height:0;opacity:0;overflow:hidden;transform:translateY(-3px);transition:max-height .45s cubic-bezier(.34,1.4,.64,1),opacity .28s,transform .4s cubic-bezier(.34,1.56,.64,1)}',
'.purchaseNestWrap.open{max-height:120px;opacity:1;transform:none}',
'.purchaseNestWrap .purchaseSub{margin-left:30px;width:calc(100% - 30px);background:rgba(127,140,255,.08);border-color:rgba(127,140,255,.18)}',
'.purchaseNestWrap .purchaseSub.active{background:linear-gradient(135deg,rgba(99,102,241,.92),rgba(168,85,247,.88));color:#fff}',
'@media(max-width:780px){.purchaseSub{justify-content:center;margin-left:0;width:100%;padding:9px 4px}.purchaseNestWrap .purchaseSub{margin-left:8px;width:calc(100% - 8px)}.purchaseSub span.lbl{display:none}.purchaseSub .purchaseChevron{display:none}}',
'.purPage{color:var(--text)}.purCrumb{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:14px;color:var(--muted);font-size:13.5px;font-weight:600}',
'.purCrumb button{font:inherit;color:inherit;background:var(--card);border:1px solid var(--line);border-radius:999px;padding:7px 13px;cursor:pointer;backdrop-filter:blur(14px)}',
'.purCrumb b{color:var(--text)}',
'.purCard{background:var(--card);border:1px solid var(--line);border-radius:22px;padding:20px;backdrop-filter:blur(20px) saturate(1.5);-webkit-backdrop-filter:blur(20px) saturate(1.5);box-shadow:0 12px 32px rgba(30,40,80,.10)}',
'body.dark .purCard{box-shadow:0 12px 32px rgba(0,0,0,.35)}',
'.purHead{display:flex;align-items:flex-start;gap:14px;flex-wrap:wrap}.purHead h2{margin:0;font-size:24px;color:var(--text)}.purHead p{margin:4px 0 0;color:var(--muted)}',
'.purActions{margin-left:auto;display:flex;gap:9px;flex-wrap:wrap}',
'.purBtn{font:inherit;font-weight:700;border-radius:13px;padding:10px 15px;cursor:pointer;border:1px solid var(--line);background:var(--card);color:var(--text)}',
'.purBtn.primary{border:0;color:#fff;background:linear-gradient(135deg,#6366f1,#a855f7);box-shadow:0 8px 20px rgba(99,102,241,.35)}',
'.purStats{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px;margin:18px 0}',
'.purStat{border:1px solid var(--line);border-radius:17px;padding:14px;background:rgba(127,140,255,.10)}',
'.purStat small{display:block;color:var(--muted);font-weight:700;margin-bottom:5px}.purStat strong{font-size:19px;color:var(--text)}',
'.purSearch{width:100%;box-sizing:border-box;font:inherit;color:var(--text);background:var(--card);border:1px solid var(--line);border-radius:13px;padding:11px 14px;margin-bottom:13px}',
'.purSearch::placeholder{color:var(--muted)}',
'.purTableWrap{overflow:auto;border:1px solid var(--line);border-radius:16px}',
'.purTable{width:100%;border-collapse:collapse;min-width:640px;color:var(--text);font-size:14px}',
'.purTable th{text-align:left;padding:12px 14px;color:var(--muted);background:rgba(127,140,255,.12);white-space:nowrap}',
'.purTable td{padding:12px 14px;border-top:1px solid var(--line);white-space:nowrap}',
'.purTable tbody tr:hover{background:rgba(127,140,255,.08)}',
'.purPill{display:inline-block;padding:4px 10px;border-radius:999px;font-size:12px;font-weight:800;background:rgba(99,102,241,.16);color:var(--text)}',
'.purNote{color:var(--muted);font-size:13px;margin-top:12px}'].join('');document.head.appendChild(s);}
function expandOnly(sub){open=true;if(sub)openSub=sub;apply();var h=document.querySelector('.purchaseHead');if(h)h.focus();}
function crumbHtml(item){var parent=item.parent||'';return '<nav class="purCrumb" aria-label="Breadcrumb"><button type="button" id="purBack">\u2039 Back</button><button type="button" id="purCrumbPurchase">Purchase</button>'+(parent?'<span>/</span><button type="button" id="purCrumbParent">'+esc(parent)+'</button>':'')+'<span>/</span><b>'+esc(item.label)+'</b></nav>';}
function bindCrumb(item){var back=document.getElementById('purBack');if(back)back.onclick=function(){current='';if(typeof window.openModule==='function')window.openModule('Dashboard');};var p=document.getElementById('purCrumbPurchase');if(p)p.onclick=function(){expandOnly(item.parent?item.parent.toLowerCase():'');};var par=document.getElementById('purCrumbParent');if(par)par.onclick=function(){expandOnly(item.parent.toLowerCase());};}
function openGrn(){current='grn';open=true;openSub='receipt';var item=findItem('grn');
if(typeof window.openModule==='function')window.openModule('Purchase');
var title=document.getElementById('pageTitle');if(title)title.textContent='Purchase \u00B7 Receipt \u00B7 GRN';
var content=document.getElementById('content');
if(typeof window.openGrnNew==='function')window.openGrnNew();return;if(content){var d=document.createElement('div');d.className='purPage';d.innerHTML=crumbHtml(item)+'<p class="purNote" style="margin:0 0 12px">GRN - existing goods receiving / list (Purchase module, LPOs and GRN status).</p>';content.insertBefore(d,content.firstChild);bindCrumb(item);}
apply();}
function openPage(id){if(id==='grn'){openGrn();return;}
current=id;open=true;if(id==='grv')openSub='return';
var item=findItem(id);if(!item)return;
var title=document.getElementById('pageTitle');if(title)title.textContent='Purchase \u00B7 '+(item.parent?item.parent+' \u00B7 ':'')+item.label;
var rows=rowsFor(id),cols=COLS[id];var total=rows.reduce(function(a,r){return a+(parseFloat(String(r[4]).replace(/[^0-9.]/g,''))||0);},0);
var openCount=rows.filter(function(r){return!/received|posted|credit|expired|approved/i.test(r[5]);}).length;
var existing=id==='order'?'Open existing LPO form':id==='receipt'?'Open existing GRN receiving':'';
var content=document.getElementById('content');if(!content)return;
content.innerHTML='<div class="purPage">'+crumbHtml(item)
+'<section class="purCard"><div class="purHead"><div><h2>'+item.icon+' '+esc(item.label)+'</h2><p>'+esc(item.sub)+'</p></div><div class="purActions">'
+(existing?'<button type="button" class="purBtn" id="purExisting">'+existing+'</button>':'')
+'<button type="button" class="purBtn primary" id="purNew">+ New '+esc(item.label)+'</button></div></div>'
+'<div class="purStats"><div class="purStat"><small>Records</small><strong>'+rows.length+'</strong></div><div class="purStat"><small>Total value</small><strong>'+aed(total)+'</strong></div><div class="purStat"><small>Open / pending</small><strong>'+openCount+'</strong></div></div>'
+'<input class="purSearch" id="purSearch" type="search" placeholder="Search '+esc(item.label.toLowerCase())+'..." aria-label="Search">'
+'<div class="purTableWrap"><table class="purTable"><thead><tr>'+cols.map(function(c){return'<th>'+esc(c)+'</th>';}).join('')+'</tr></thead><tbody id="purBody">'
+rows.map(function(r){return'<tr>'+r.map(function(c,i){return'<td>'+(i===r.length-1?'<span class="purPill">'+esc(c)+'</span>':esc(c))+'</td>';}).join('')+'</tr>';}).join('')
+'</tbody></table></div><p class="purNote">Sample data shown for the demo'+(id==='order'?' - mapped from existing LPO records where available.':id==='receipt'?' - mapped from existing LPO records as GRNs where available.':id==='grv'?' - Goods Return Vouchers against received GRNs.':'.')+'</p></section></div>';
bindCrumb(item);
var ex=document.getElementById('purExisting');if(ex)ex.onclick=function(){openPage('grn');};
document.getElementById('purNew').onclick=function(){if(id==='order'){if(typeof window.openModule==='function')window.openModule('Purchase');return;}if(id==='receipt'){openPage('grn');return;}
var ref={quotation:'PQ-',return:'PR-',grv:'GRV-',expense:'PE-'}[id]+Math.floor(1000+Math.random()*9000);var tr=document.createElement('tr');
tr.innerHTML='<td>'+ref+'</td><td>New supplier</td><td>'+(id==='grv'?'GRN-2401 / LPO-502':'27 Dec 2026')+'</td><td>'+(id==='grv'?'To be confirmed':'-')+'</td><td>'+aed(0)+'</td><td><span class="purPill">Draft</span></td>';
var body=document.getElementById('purBody');body.insertBefore(tr,body.firstChild);};
document.getElementById('purSearch').oninput=function(){var q=this.value.toLowerCase();Array.prototype.forEach.call(document.querySelectorAll('#purBody tr'),function(tr){tr.style.display=tr.textContent.toLowerCase().indexOf(q)>-1?'':'none';});};
apply();}
function subButton(item,child){var b=document.createElement('button');b.type='button';b.className='purchaseSub'+(child?' purchaseChild':'');b.dataset.purchasePage=item.id;
b.innerHTML='<span>'+item.icon+'</span><span class="lbl">'+esc(item.label)+'</span>';
b.setAttribute('aria-label',item.parent?item.parent+' '+item.label:item.label);b.title=item.parent?item.parent+' \u203A '+item.label:item.label;
b.addEventListener('click',function(){openPage(item.id);});return b;}
function apply(){if(applying)return;var nav=document.getElementById('nav');if(!nav)return;applying=true;
try{css();var section=nav.querySelector('.purchaseSection');
if(!section){var btn=null;Array.prototype.forEach.call(nav.querySelectorAll('button.navBtn'),function(b){if(!btn&&/Purchase/.test(b.textContent))btn=b;});
if(!btn)return;section=document.createElement('div');section.className='purchaseSection';btn.parentNode.insertBefore(section,btn);section.appendChild(btn);
btn.classList.add('purchaseHead');btn.removeAttribute('onclick');btn.onclick=null;btn.setAttribute('aria-haspopup','true');
if(!btn.querySelector('.purchaseChevron')){var ch=document.createElement('span');ch.className='purchaseChevron';ch.textContent='\u203A';btn.appendChild(ch);}
btn.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();open=!open;apply();});
var wrap=document.createElement('div');wrap.className='purchaseSubWrap';
ITEMS.forEach(function(item){var kids=CHILDREN[item.id];
if(kids){var head=document.createElement('button');head.type='button';head.className='purchaseSub purchaseNestHead';head.dataset.purchaseNest=item.id;
head.innerHTML='<span>'+item.icon+'</span><span class="lbl">'+esc(item.label)+'</span><span class="purchaseChevron">\u203A</span>';
head.setAttribute('aria-haspopup','true');head.setAttribute('aria-label',item.label);head.title=item.label;
head.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();open=true;openSub=openSub===item.id?'':item.id;apply();});
wrap.appendChild(head);
var nest=document.createElement('div');nest.className='purchaseNestWrap';nest.dataset.purchaseNestWrap=item.id;
kids.forEach(function(kid){nest.appendChild(subButton(kid,true));});
wrap.appendChild(nest);
}else{wrap.appendChild(subButton(item,false));}});
section.appendChild(wrap);}
section.classList.toggle('open',open);var head2=section.querySelector('.purchaseHead');
if(head2){head2.setAttribute('aria-expanded',open?'true':'false');head2.classList.toggle('active',!!current);}
Array.prototype.forEach.call(section.querySelectorAll('.purchaseNestHead'),function(b){var isOpen=open&&openSub===b.dataset.purchaseNest;b.classList.toggle('open',isOpen);b.setAttribute('aria-expanded',isOpen?'true':'false');});
Array.prototype.forEach.call(section.querySelectorAll('.purchaseNestWrap'),function(w){w.classList.toggle('open',open&&openSub===w.dataset.purchaseNestWrap);});
Array.prototype.forEach.call(section.querySelectorAll('.purchaseSub[data-purchase-page]'),function(b){b.classList.toggle('active',b.dataset.purchasePage===current);});
}finally{applying=false;}}
window.openPurchasePage=openPage;
if(typeof window.renderNav==='function'&&!window.renderNav.__purchaseWrapped){var orig=window.renderNav;var wrapped=function(){var r=orig.apply(this,arguments);apply();return r;};wrapped.__purchaseWrapped=true;window.renderNav=wrapped;}
function watch(){apply();var nav=document.getElementById('nav');if(nav&&window.MutationObserver)new MutationObserver(function(){if(!applying)apply();}).observe(nav,{childList:true});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',watch);else watch();
setTimeout(apply,300);setTimeout(apply,1200);})();

/*GRN NEW*/(function(){var CAT=[['6291001000011','Almarai Fresh Milk 1L','PCS','CTN x 12',4.25,6.5,4.1],['6291001000028','Basmati Rice 5kg','BAG','BAG',28,39.95,27.4],['6291001000035','Sunflower Oil 1.5L','PCS','CTN x 6',11.75,16.95,11.9],['6291001000042','White Sugar 2kg','PCS','CTN x 10',5.6,8.25,5.45],['6291001000059','Chicken Breast 1kg Frozen','KG','CTN x 10kg',13.9,19.95,14.2]];var rows=[],status='New';function n(v){var x=parseFloat(v);return isNaN(x)?0:x}function m(v){return(Math.round(v*100)/100).toFixed(2)}function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;')}
function css(){if(document.getElementById('grnCss'))return;var s=document.createElement('style');s.id='grnCss';s.textContent='.grnWin{color:inherit;background-color:var(--card,#fff);background-image:linear-gradient(145deg,rgba(255,255,255,.35),rgba(255,255,255,.06));border:1px solid rgba(140,160,190,.45);border-radius:22px;padding:16px;box-shadow:0 18px 45px rgba(15,35,70,.18);backdrop-filter:blur(18px) saturate(1.4)}.grnWin *{box-sizing:border-box}.grnTop{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between}.grnTop h2{margin:0;font-size:22px}.grnCrumb{opacity:.8;font-size:13px;margin-bottom:10px}.grnBtns,.grnTools,.grnChecks{display:flex;flex-wrap:wrap;gap:6px}.grnBtn{border:1px solid rgba(130,150,180,.55);background:rgba(255,255,255,.28);color:inherit;border-radius:999px;padding:7px 12px;cursor:pointer;font:inherit;font-size:13px}.grnBtn.primary{background:linear-gradient(135deg,#0b76d1,#19b3a6);color:#fff;border-color:transparent;font-weight:700}.grnBtn.danger{background:rgba(220,60,60,.16)}.grnTools{margin:12px 0;padding:10px;border-radius:16px;background:rgba(127,150,180,.13)}';document.head.appendChild(s)}
function css2(){var s=document.createElement('style');s.textContent='.grnGrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:10px}.grnFld{display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:600}.grnFld input,.grnFld select,.grnWin td input,.grnWin textarea{width:100%;padding:8px;border-radius:10px;border:1px solid rgba(130,150,180,.55);background:rgba(255,255,255,.32);color:inherit;font:inherit;font-size:13px}body.dark .grnWin{background-color:rgba(24,30,44,.92);color:#f2f6ff}body.dark .grnFld input,body.dark .grnFld select,body.dark .grnWin td input,body.dark .grnWin textarea{background:rgba(10,14,24,.6);color:#f2f6ff}body.dark .grnBtn{background:rgba(255,255,255,.1)}.grnChecks{gap:8px 16px;margin:12px 0;font-size:13px}.grnChecks label{display:flex;gap:6px;align-items:center}.grnPanel{margin:10px 0;padding:11px;border-radius:16px;background:rgba(127,150,180,.13);display:flex;flex-wrap:wrap;gap:18px;font-size:13px}.grnSearch{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0}.grnSearch input{flex:1;min-width:220px;padding:10px;border-radius:12px;border:1px solid rgba(130,150,180,.55);background:rgba(255,255,255,.32);color:inherit;font:inherit}';document.head.appendChild(s)}
function css3(){var s=document.createElement('style');s.textContent='.grnWrap{overflow:auto;border:1px solid rgba(140,160,190,.35);border-radius:16px;max-height:55vh}.grnTbl{border-collapse:separate;border-spacing:0;min-width:1900px;width:100%;font-size:12px}.grnTbl th{position:sticky;top:0;background:rgba(70,105,155,.95);color:#fff;padding:8px 6px;text-align:left;white-space:nowrap;z-index:2}.grnTbl td{padding:5px 6px;border-top:1px solid rgba(140,160,190,.25);white-space:nowrap}.grnTbl td input{min-width:72px;padding:6px}.grnTbl td input.wide{min-width:190px}.grnNum{text-align:right;font-variant-numeric:tabular-nums}.grnFoot{display:grid;grid-template-columns:2fr 1fr;gap:14px;margin-top:14px}@media(max-width:800px){.grnFoot{grid-template-columns:1fr}}.grnTotals{display:grid;grid-template-columns:1fr auto;gap:7px 16px;font-size:14px}.grnTotals .grand{font-size:18px;font-weight:800;border-top:1px solid rgba(140,160,190,.5);padding-top:8px}.grnStatus{margin-top:10px;font-size:13px}.grnHideExtra .extra{display:none}';document.head.appendChild(s)}
function css4(){if(document.getElementById('grnCss4'))return;var s=document.createElement('style');s.id='grnCss4';s.textContent='#content{max-width:100%;overflow-x:hidden}.grnWin{box-sizing:border-box;width:100%;max-width:100%;max-height:calc(100dvh - 20px);overflow-y:auto;overflow-x:hidden;padding:clamp(8px,1.5vw,16px);font-size:clamp(12px,1vw,14px)}.grnWin *{box-sizing:border-box;min-width:0}.grnCrumb,.grnTop,.grnTools,.grnChecks,.grnSearch,.grnPanel{flex-wrap:wrap;max-width:100%}.grnTop{gap:8px}.grnTop h2{font-size:clamp(18px,2.4vw,24px);margin:0}.grnBtns{display:flex;flex-wrap:wrap;gap:6px}.grnBtn{padding:6px 10px;font-size:12px;line-height:1.2;white-space:normal}.grnTools{gap:6px;padding:8px}.grnGrid{grid-template-columns:repeat(auto-fit,minmax(min(170px,100%),1fr));gap:8px 10px}.grnFld{gap:3px;font-size:12px}.grnFld input,.grnFld select,.grnFld textarea{width:100%;max-width:100%;min-height:34px;padding:6px 8px;font-size:13px}.grnChecks{gap:8px 12px;font-size:12px}.grnSearch input{flex:1 1 220px;max-width:100%}.grnWrap{max-width:100%;max-height:44dvh;overflow:auto}.grnTbl{min-width:1400px}.grnTbl th,.grnTbl td{padding:4px 6px;font-size:12px}.grnTbl input{min-height:30px;padding:4px 6px;font-size:12px}.grnFoot{grid-template-columns:repeat(auto-fit,minmax(min(280px,100%),1fr));gap:10px}.grnTotals{grid-template-columns:minmax(0,1fr) auto;gap:5px 10px;font-size:13px}@media(max-width:700px){.grnWin{max-height:calc(100dvh - 12px);padding:8px}.grnGrid{grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}.grnBtn{padding:5px 8px;font-size:11px}.grnWrap{max-height:38dvh}.grnFoot{grid-template-columns:1fr}}@media(max-width:420px){.grnGrid{grid-template-columns:1fr}.grnTop h2{font-size:18px}.grnBtns .grnBtn{flex:1 1 auto}}';document.head.appendChild(s)}function fld(l,i){return '<label class="grnFld">'+l+i+'</label>'}function inp(id,v,t,x){return '<input id="'+id+'" type="'+(t||'text')+'" value="'+esc(v)+'" '+(x||'')+'>'}function sel(id,o,v,ph){return '<select id="'+id+'">'+(ph?'<option value="" selected>'+esc(ph)+'</option>':'')+o.map(function(x){return '<option'+(x===v?' selected':'')+'>'+esc(x)+'</option>'}).join('')+'</select>'}
var TOOLS=['Export','Columns','Freight','Audit','Attachments','Load From PO','Load From Excel','A/c Posting','Update Current RSP/Stock','Export for Sales','Invoice To Stock Transfer','Load Inter-Company','Manual Listing','Update Reference','DMS'];
var CHECKS=['Tax on Gross','RCM','No VAT','Rebate','Weighing','Offer','FOC','Excise','Auto Save'];
var COLS=['Sr.No','Item.Name','Pur.Unit','Barcode','Qty','Unit','Unit Rate','Gross.Amt','T.Disc','Disc%','PO Disc%','Disc','PO Disc Amt','Net.Amt','Net+VAT','Tax Amt','Cost','RSP','GP%','Vari%(Avg)','Pur.Unit RSP','Pur.Unit GP%','Spl.Disc','Disc%','Disc.Amt',''];
function today(){return new Date().toISOString().slice(0,10)}function blank(c){c=c||[];return{name:c[1]||'',purUnit:c[3]||'PCS',barcode:c[0]||'',qty:1,unit:c[2]||'PCS',rate:c[4]||0,tdisc:0,discPct:0,poDiscPct:0,rsp:c[5]||0,avg:c[6]||c[4]||0,splDiscPct:0}}
function calc(r,tr,og){var g=r.qty*r.rate,d=g*r.discPct/100,p=g*r.poDiscPct/100,s=g*r.splDiscPct/100;var net=Math.max(0,g-r.tdisc-d-p-s);var tax=(og?g:net)*tr;var cost=r.qty?net/r.qty:0;return{gross:g,disc:d,po:p,spl:s,net:net,tax:tax,netVat:net+tax,cost:cost,gp:r.rsp?(r.rsp-cost)/r.rsp*100:0,vari:r.avg?(cost-r.avg)/r.avg*100:0}}
function render(){var c=document.getElementById('content');if(!c)return;css();css2();css3();css4();status='New';if(!rows.length){rows=[blank(CAT[0]),blank(CAT[1])];rows[0].qty=24;rows[1].qty=10}
var h='<section class="grnWin" id="grnWin"><div class="grnCrumb"><button type="button" class="grnBtn" id="grnBack">\u2190 Back</button> Purchase / GRN / <strong>GRN NEW</strong></div>';
h+='<div class="grnTop"><h2>GRN NEW</h2><div class="grnBtns">'+['Enter','Save','Draft','Delete','Post','Print'].map(function(b){return '<button type="button" class="grnBtn'+(b==='Post'?' primary':b==='Delete'?' danger':'')+'" data-act="'+b+'">'+b+'</button>'}).join('')+'</div></div>';
h+='<div class="grnTools">'+TOOLS.map(function(t){return '<button type="button" class="grnBtn" data-tool="'+esc(t)+'">'+esc(t)+'</button>'}).join('')+'</div><div class="grnGrid">';
h+=fld('Doc Type',sel('gDocType',['GR'],'GR'));
h+=fld('Post Date',inp('gPostDate',today(),'date'))+fld('Invoice No',inp('gInvNo','','text','placeholder="Supplier invoice no"'))+fld('Invoice Date',inp('gInvDate',today(),'date'));
h+=fld('Inv Amount',inp('gInvAmt','0.00','number','readonly step="0.01"'))+fld('Location',sel('gLoc',['32-FAJER AL MADINA TRN','01-HEAD OFFICE','02-WAREHOUSE'],'32-FAJER AL MADINA TRN'));
h+=fld('Vendor','<span style="display:flex;gap:6px"><input id="gVendor" type="text" placeholder="Type vendor, then Enter" style="flex:1"><button type="button" class="grnBtn" id="gVendorEnter">Enter</button></span>');
h+=fld('Currency',sel('gCurr',['UAE DIRHAMS','US DOLLARS','EURO'],'UAE DIRHAMS'))+fld('Ex Rate',inp('gExRate','1.0000','number','step="0.0001" min="0"'));
h+=fld('Pay Mode',sel('gPay',['Credit','Cash','Bank Transfer','Cheque'],'Credit'))+fld('Type',sel('gType',['LOCAL','IMPORT','INTER-COMPANY'],'LOCAL'));
h+=fld('Tax Type',sel('gTaxType',['VAT PURCHASE','VAT ZERO RATED','VAT EXEMPT'],'VAT PURCHASE'))+fld('Buyer',inp('gBuyer','','text','placeholder="Buyer name"'));
h+=fld('PO No Scan',inp('gPoScan','','text','placeholder="Scan / type PO no"'))+fld('PO Voc Typ',inp('gPoVocTyp','LPO'))+fld('PO Voc No',inp('gPoVocNo','','text','placeholder="LPO-"'))+'</div>';
h+='<div class="grnChecks">'+CHECKS.map(function(x){return '<label><input type="checkbox" data-check="'+x+'"> '+x+'</label>'}).join('')+'</div>';
h+='<div class="grnPanel" id="gPosting"><strong>Posting A/c</strong><span>Debit: <b>Inventory</b></span><span>Credit: <b>Vendor</b></span><span id="gPostAmt"></span></div>';
h+='<div class="grnSearch"><input id="gBarcode" type="search" placeholder="Barcode search - scan or type barcode / item name, then Enter (try 6291001000035)" aria-label="Barcode search"><button type="button" class="grnBtn primary" id="gBarcodeAdd">Add Item</button><button type="button" class="grnBtn" id="gAddRow">+ Add Row</button></div>';
h+='<div class="grnWrap"><table class="grnTbl"><thead><tr>'+COLS.map(function(x,i){return '<th'+(i>16&&i<24?' class="extra"':'')+'>'+x+'</th>'}).join('')+'</tr></thead><tbody id="gBody"></tbody></table></div>';
h+='<div class="grnFoot"><div>'+fld('Narration','<textarea id="gNarration" rows="3" placeholder="Narration / remarks"></textarea>')+'<div class="grnStatus" id="gStatus" role="status">Status: New - AED (UAE DIRHAMS) - VAT 5%</div></div>';
h+='<div class="grnTotals"><span>Gross</span><b class="grnNum" id="tGross">0.00</b>';
h+='<span><label>Disc% <input id="tDiscPct" type="number" step="0.01" min="0" value="0" style="width:80px"></label> <button type="button" class="grnBtn" id="tDistribute">Distribute disc</button></span><b class="grnNum" id="tDiscAmt">0.00</b>';
h+='<span>Taxable</span><b class="grnNum" id="tTaxable">0.00</b><span>VAT (5%)</span><b class="grnNum" id="tVat">0.00</b>';
h+='<span><label>Rounding <input id="tRounding" type="number" step="0.01" value="0" style="width:80px"></label></span><b class="grnNum" id="tRoundShow">0.00</b>';
h+='<span class="grand">Net Amount</span><b class="grnNum grand" id="tNet">0.00</b></div></div></section>';c.innerHTML=h;bind();drawRows()}
function taxRate(){var t=document.getElementById('gTaxType');var x=document.querySelector('[data-check="No VAT"]');if(x&&x.checked)return 0;return t&&t.value==='VAT PURCHASE'?0.05:0}
function onGross(){var x=document.querySelector('[data-check="Tax on Gross"]');return!!(x&&x.checked)}
function drawRows(){var tb=document.getElementById('gBody');if(!tb)return;var tr=taxRate(),og=onGross();
tb.innerHTML=rows.map(function(r,i){var c=calc(r,tr,og);function cell(k,v,cls,t){return '<td><input data-row="'+i+'" data-k="'+k+'" class="'+(cls||'')+'" type="'+(t||'number')+'" step="any" value="'+esc(v)+'"></td>'}function out(v,x){return '<td class="grnNum'+(x?' extra':'')+'">'+m(v)+'</td>'}
return '<tr><td>'+(i+1)+'</td>'+cell('name',r.name,'wide','text')+cell('purUnit',r.purUnit,'','text')+cell('barcode',r.barcode,'','text')+cell('qty',r.qty)+cell('unit',r.unit,'','text')+cell('rate',r.rate)+out(c.gross)+cell('tdisc',r.tdisc)+cell('discPct',r.discPct)+cell('poDiscPct',r.poDiscPct)+out(c.disc)+out(c.po)+out(c.net)+out(c.netVat)+out(c.tax)+out(c.cost)+cell('rsp',r.rsp)+out(c.gp,1)+out(c.vari,1)+out(r.rsp,1)+out(c.gp,1)+cell('splDiscPct',r.splDiscPct)+cell('splDiscPct',r.splDiscPct)+out(c.spl)+'<td><button type="button" class="grnBtn danger" data-del="'+i+'">x</button></td></tr>'}).join('');
Array.prototype.forEach.call(tb.querySelectorAll('input[data-row]'),function(el){el.addEventListener('input',function(){var r=rows[+el.dataset.row];r[el.dataset.k]=el.type==='number'?n(el.value):el.value;totals()});el.addEventListener('change',drawRows)});
Array.prototype.forEach.call(tb.querySelectorAll('[data-del]'),function(b){b.onclick=function(){rows.splice(+b.dataset.del,1);if(!rows.length)rows=[blank()];drawRows()}});totals()}
function totals(){var tr=taxRate(),og=onGross(),gross=0,net=0,tax=0;rows.forEach(function(r){var c=calc(r,tr,og);gross+=c.gross;net+=c.net;tax+=c.tax});
var dp=n((document.getElementById('tDiscPct')||{}).value),discAmt=net*dp/100,taxable=Math.max(0,net-discAmt);if(!og)tax=taxable*tr;
var rounding=n((document.getElementById('tRounding')||{}).value),grand=taxable+tax+rounding;
function set(id,v){var e=document.getElementById(id);if(e)e.textContent=m(v)}set('tGross',gross);set('tDiscAmt',discAmt);set('tTaxable',taxable);set('tVat',tax);set('tRoundShow',rounding);set('tNet',grand);
var inv=document.getElementById('gInvAmt');if(inv)inv.value=m(grand);var pa=document.getElementById('gPostAmt');if(pa)pa.textContent='Amount: AED '+m(grand)+' - Dr Inventory / Cr Vendor';return{grand:grand}}
function say(msg){var e=document.getElementById('gStatus');if(e)e.textContent='Status: '+status+' - '+msg}
function addByBarcode(){var q=(document.getElementById('gBarcode').value||'').trim().toLowerCase();if(!q){say('Scan or type a barcode first.');return}
var hit=CAT.filter(function(x){return x[0]===q||x[1].toLowerCase().indexOf(q)>-1})[0];
if(!hit){say('No item found for '+q+' - added as a manual row.');rows.push(blank([q,q]))}else{var ex=rows.filter(function(r){return r.barcode===hit[0]})[0];if(ex)ex.qty+=1;else rows.push(blank(hit));say('Added '+hit[1]+' ('+hit[0]+').')}
document.getElementById('gBarcode').value='';drawRows()}
function validate(){if(!document.getElementById('gVendor').value.trim())return 'Enter the Vendor, then press Enter.';if(!document.getElementById('gInvNo').value.trim())return 'Enter the supplier Invoice No.';if(!rows.some(function(r){return r.name&&r.qty>0&&r.rate>0}))return 'Add at least one item with Qty and Unit Rate.';return ''}
function act(a){if(a==='Enter'){document.getElementById('gVendor').focus();say('Vendor field ready - type the vendor and press Enter.');return}if(a==='Print'){window.print();return}if(a==='Delete'){rows=[blank()];status='New';drawRows();say('Cleared. New blank GRN.');return}var err=validate();if(err){say(err);return}status=a==='Draft'?'Draft':a==='Post'?'Posted':'Saved';try{localStorage.setItem('nexora-grn-new',JSON.stringify({status:status,vendor:document.getElementById('gVendor').value,invoice:document.getElementById('gInvNo').value,rows:rows,total:totals().grand}))}catch(e){}say(a==='Post'?'GRN posted. Dr Inventory / Cr Vendor AED '+m(totals().grand)+'.':a==='Draft'?'Draft saved in this browser.':'GRN saved. Net Amount AED '+m(totals().grand)+'.')}
function tool(t){if(t==='Columns'){document.getElementById('grnWin').classList.toggle('grnHideExtra');say('Extra columns toggled.');return}if(t==='Manual Listing'||t==='Load Inter-Company'){rows.push(blank());drawRows();say(t+': blank row added.');return}if(t==='Load From PO'){rows=CAT.slice(2).map(function(x){var r=blank(x);r.qty=12;r.poDiscPct=2;return r});document.getElementById('gPoVocNo').value='LPO-502';drawRows();say('Loaded items from PO LPO-502.');return}if(t==='A/c Posting'){var p=document.getElementById('gPosting');p.style.display=p.style.display==='none'?'flex':'none';return}if(t==='Export'||t==='Export for Sales'){var csv='Barcode,Item,Qty,Unit,Rate,Net\n'+rows.map(function(r){return[r.barcode,r.name,r.qty,r.unit,r.rate,m(calc(r,taxRate(),onGross()).net)].join(',')}).join('\n');var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download='grn-new.csv';a.click();say('Exported GRN items as CSV.');return}say(t+': available in the full NEX-ORA workspace (demo).')}
function bind(){document.getElementById('grnBack').onclick=function(){if(typeof window.openModule==='function')window.openModule('purchase')};
Array.prototype.forEach.call(document.querySelectorAll('[data-act]'),function(b){b.onclick=function(){act(b.dataset.act)}});
Array.prototype.forEach.call(document.querySelectorAll('[data-tool]'),function(b){b.onclick=function(){tool(b.dataset.tool)}});
document.getElementById('gAddRow').onclick=function(){rows.push(blank());drawRows()};document.getElementById('gBarcodeAdd').onclick=addByBarcode;
document.getElementById('gBarcode').addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();addByBarcode()}});
function vendorEnter(){var v=document.getElementById('gVendor').value.trim();say(v?'Vendor accepted: '+v+'. Now add items by barcode.':'Type the Vendor first, then press Enter.');if(v)document.getElementById('gBarcode').focus()}
document.getElementById('gVendorEnter').onclick=vendorEnter;document.getElementById('gVendor').addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();vendorEnter()}});
['gTaxType','tDiscPct','tRounding'].forEach(function(id){var e=document.getElementById(id);e.addEventListener('input',totals);e.addEventListener('change',drawRows)});
Array.prototype.forEach.call(document.querySelectorAll('[data-check]'),function(x){x.addEventListener('change',drawRows)});
document.getElementById('tDistribute').onclick=function(){var dp=n(document.getElementById('tDiscPct').value);rows.forEach(function(r){r.discPct=dp});document.getElementById('tDiscPct').value=0;drawRows();say('Discount '+dp+'% distributed to all item rows.')}}
window.openGrnNew=render;if(location.hash==='#grn-new')setTimeout(render,400);window.addEventListener('hashchange',function(){if(location.hash==='#grn-new')render()});
document.addEventListener('click',function(e){var b=e.target.closest?e.target.closest('button'):null;if(!b)return;var label=(b.getAttribute('aria-label')||'')+' '+(b.textContent||'');if(b.id==='purExisting'||(b.classList.contains('purchaseSub')&&/\bGRN\b/.test(label))){e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();setTimeout(render,0)}},true);
var origOpen=window.openPurchasePage;if(typeof origOpen==='function'){window.openPurchasePage=function(id){if(id==='grn'){render();return}return origOpen(id)}}
})();
