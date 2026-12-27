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
if(content&&!document.getElementById('purBack')){var d=document.createElement('div');d.className='purPage';d.innerHTML=crumbHtml(item)+'<p class="purNote" style="margin:0 0 12px">GRN - existing goods receiving / list (Purchase module, LPOs and GRN status).</p>';content.insertBefore(d,content.firstChild);bindCrumb(item);}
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
