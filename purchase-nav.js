/* NEX-ORA Purchase menu: same pattern as Reporting. Clicking Purchase only expands the submenu; Order=LPO, Receipt=GRN. */
(function(){
'use strict';var open=false,current='',applying=false;
var ITEMS=[{id:'quotation',label:'Quotation',icon:'\uD83E\uDDFE',sub:'Supplier quotations & comparison'},{id:'order',label:'Order',icon:'\uD83D\uDCC4',sub:'Local Purchase Orders (LPO)'},{id:'receipt',label:'Receipt',icon:'\uD83D\uDCE5',sub:'Goods Receipt Notes (GRN)'},{id:'return',label:'Return',icon:'\u21A9\uFE0F',sub:'Purchase returns to suppliers'},{id:'expense',label:'Expense',icon:'\uD83D\uDCB8',sub:'Freight, customs & purchase expenses'}];
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function aed(n){return 'AED '+Number(n||0).toLocaleString('en-AE',{minimumFractionDigits:2,maximumFractionDigits:2});}
function rowsFor(id){var p=[];try{p=Array.isArray(window.purchases)?window.purchases:[];}catch(e){}
if(id==='order'&&p.length)return p.map(function(x){return[x.id,x.supplier,x.date||'-',x.item||'-',aed(x.amount),x.status||'Open'];});
if(id==='receipt'&&p.length)return p.map(function(x,i){return['GRN-'+(2401+i),x.id,x.supplier,x.date||'-',aed(x.amount),x.status==='Received'?'Received':'Pending receipt'];});
return{quotation:[['PQ-1042','Al Noor Trading LLC','22 Dec 2026','05 Jan 2027',aed(18450),'Awaiting approval'],['PQ-1041','Gulf Fresh Supplies','21 Dec 2026','04 Jan 2027',aed(9320),'Compared'],['PQ-1040','Emirates Packaging Co.','20 Dec 2026','03 Jan 2027',aed(4715.5),'Draft'],['PQ-1039','Desert Rose Foods','19 Dec 2026','02 Jan 2027',aed(12780),'Approved'],['PQ-1038','City Mart Wholesale','18 Dec 2026','01 Jan 2027',aed(6640),'Expired']],order:[['LPO-1001','Al Noor Trading LLC','20 Dec 2026','Basmati rice 5kg x 200',aed(18450),'Received'],['LPO-1002','Gulf Fresh Supplies','21 Dec 2026','Fresh produce assortment',aed(9320),'Approved'],['LPO-1003','Emirates Packaging Co.','22 Dec 2026','Paper bags & cartons',aed(4715.5),'Pending']],receipt:[['GRN-2401','LPO-1001','Al Noor Trading LLC','23 Dec 2026',aed(18450),'Received'],['GRN-2402','LPO-1002','Gulf Fresh Supplies','24 Dec 2026',aed(9320),'Pending receipt'],['GRN-2403','LPO-0998','Desert Rose Foods','22 Dec 2026',aed(12780),'Received']],return:[['PR-0312','Al Noor Trading LLC','LPO-0996','Damaged packaging',aed(1240),'Approved'],['PR-0311','Gulf Fresh Supplies','LPO-0994','Short expiry',aed(860.5),'Sent to supplier'],['PR-0310','Emirates Packaging Co.','LPO-0991','Wrong size supplied',aed(2150),'Credit note received'],['PR-0309','City Mart Wholesale','LPO-0988','Quality issue',aed(540),'Draft']],expense:[['PE-2210','Freight','DHL Global Forwarding','23 Dec 2026',aed(1350),'Posted'],['PE-2209','Customs duty','Dubai Customs','23 Dec 2026',aed(2480.75),'Posted'],['PE-2208','Clearing','Al Futtaim Logistics','22 Dec 2026',aed(750),'Approved'],['PE-2207','Transport','Emirates Transport','21 Dec 2026',aed(420),'Pending'],['PE-2206','Insurance','Orient Insurance','20 Dec 2026',aed(610),'Posted']]}[id]||[];}
var COLS={quotation:['Reference','Supplier','Date','Valid until','Amount','Status'],order:['LPO No.','Supplier','Date','Item','Amount','Status'],receipt:['GRN No.','LPO No.','Supplier','Date','Amount','Status'],return:['Reference','Supplier','Original LPO','Reason','Amount','Status'],expense:['Reference','Category','Payee','Date','Amount','Status']};
function css(){if(document.getElementById('purchaseNavCss'))return;var s=document.createElement('style');s.id='purchaseNavCss';s.textContent=[
'.purchaseSection{background:rgba(255,255,255,.42);border:1px solid rgba(255,255,255,.65);border-radius:18px;padding:6px;margin:2px 0;backdrop-filter:blur(18px) saturate(1.5);-webkit-backdrop-filter:blur(18px) saturate(1.5);box-shadow:0 8px 24px rgba(30,40,80,.10),inset 0 1px 0 rgba(255,255,255,.7)}',
'body.dark .purchaseSection{background:rgba(255,255,255,.07);border-color:rgba(255,255,255,.14);box-shadow:0 8px 24px rgba(0,0,0,.35)}',
'.purchaseSection .purchaseHead{width:100%;display:flex;align-items:center;gap:8px}',
'.purchaseChevron{margin-left:auto;transition:transform .45s cubic-bezier(.34,1.56,.64,1);opacity:.75}',
'.purchaseSection.open .purchaseChevron{transform:rotate(90deg)}',
'.purchaseSubWrap{max-height:0;opacity:0;overflow:hidden;transform:translateY(-4px);transition:max-height .5s cubic-bezier(.34,1.4,.64,1),opacity .3s,transform .45s cubic-bezier(.34,1.56,.64,1)}',
'.purchaseSection.open .purchaseSubWrap{max-height:300px;opacity:1;transform:none}',
'.purchaseSub{display:flex;align-items:center;gap:9px;width:calc(100% - 14px);margin:3px 0 3px 14px;padding:9px 11px;border:1px solid transparent;border-radius:12px;background:transparent;color:inherit;font:inherit;font-size:13.5px;font-weight:600;text-align:left;cursor:pointer;transition:background .2s,transform .25s cubic-bezier(.34,1.56,.64,1)}',
'.purchaseSub:hover{background:rgba(127,140,255,.16);transform:translateX(2px)}',
'.purchaseSub.active{background:linear-gradient(135deg,rgba(99,102,241,.92),rgba(168,85,247,.88));color:#fff;box-shadow:0 6px 16px rgba(99,102,241,.35)}',
'@media(max-width:780px){.purchaseSub{justify-content:center;margin-left:0;width:100%;padding:9px 4px}.purchaseSub span:last-child{display:none}}',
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
function expandOnly(){open=true;apply();var h=document.querySelector('.purchaseHead');if(h)h.focus();}
function openPage(id){current=id;open=true;var item=ITEMS.filter(function(x){return x.id===id;})[0];if(!item)return;
var title=document.getElementById('pageTitle');if(title)title.textContent='Purchase \u00B7 '+item.label;
var rows=rowsFor(id),cols=COLS[id];var total=rows.reduce(function(a,r){return a+(parseFloat(String(r[4]).replace(/[^0-9.]/g,''))||0);},0);
var openCount=rows.filter(function(r){return!/received|posted|credit|expired|approved/i.test(r[5]);}).length;
var existing=id==='order'?'Open existing LPO form':id==='receipt'?'Open existing GRN receiving':'';
var content=document.getElementById('content');if(!content)return;
content.innerHTML='<div class="purPage"><nav class="purCrumb"><button type="button" id="purBack">\u2039 Back</button><button type="button" id="purCrumbPurchase">Purchase</button><span>/</span><b>'+esc(item.label)+'</b></nav>'
+'<section class="purCard"><div class="purHead"><div><h2>'+item.icon+' '+esc(item.label)+'</h2><p>'+esc(item.sub)+'</p></div><div class="purActions">'
+(existing?'<button type="button" class="purBtn" id="purExisting">'+existing+'</button>':'')
+'<button type="button" class="purBtn primary" id="purNew">+ New '+esc(item.label)+'</button></div></div>'
+'<div class="purStats"><div class="purStat"><small>Records</small><strong>'+rows.length+'</strong></div><div class="purStat"><small>Total value</small><strong>'+aed(total)+'</strong></div><div class="purStat"><small>Open / pending</small><strong>'+openCount+'</strong></div></div>'
+'<input class="purSearch" id="purSearch" type="search" placeholder="Search '+esc(item.label.toLowerCase())+'..." aria-label="Search">'
+'<div class="purTableWrap"><table class="purTable"><thead><tr>'+cols.map(function(c){return'<th>'+esc(c)+'</th>';}).join('')+'</tr></thead><tbody id="purBody">'
+rows.map(function(r){return'<tr>'+r.map(function(c,i){return'<td>'+(i===r.length-1?'<span class="purPill">'+esc(c)+'</span>':esc(c))+'</td>';}).join('')+'</tr>';}).join('')
+'</tbody></table></div><p class="purNote">Sample data shown for the demo'+(id==='order'?' - mapped from existing LPO records where available.':id==='receipt'?' - mapped from existing LPO records as GRNs where available.':'.')+'</p></section></div>';
document.getElementById('purBack').onclick=function(){current='';if(typeof window.openModule==='function')window.openModule('dashboard');};
document.getElementById('purCrumbPurchase').onclick=expandOnly;
var ex=document.getElementById('purExisting');if(ex)ex.onclick=function(){if(typeof window.openModule==='function')window.openModule('purchase');};
document.getElementById('purNew').onclick=function(){if(id==='order'||id==='receipt'){if(typeof window.openModule==='function')window.openModule('purchase');return;}
var ref={quotation:'PQ-',return:'PR-',expense:'PE-'}[id]+Math.floor(1000+Math.random()*9000);var tr=document.createElement('tr');
tr.innerHTML='<td>'+ref+'</td><td>New supplier</td><td>27 Dec 2026</td><td>-</td><td>'+aed(0)+'</td><td><span class="purPill">Draft</span></td>';
var body=document.getElementById('purBody');body.insertBefore(tr,body.firstChild);};
document.getElementById('purSearch').oninput=function(){var q=this.value.toLowerCase();Array.prototype.forEach.call(document.querySelectorAll('#purBody tr'),function(tr){tr.style.display=tr.textContent.toLowerCase().indexOf(q)>-1?'':'none';});};
apply();}
function apply(){if(applying)return;var nav=document.getElementById('nav');if(!nav)return;applying=true;
try{css();var section=nav.querySelector('.purchaseSection');
if(!section){var btn=null;Array.prototype.forEach.call(nav.querySelectorAll('button.navBtn'),function(b){if(!btn&&/Purchase/.test(b.textContent))btn=b;});
if(!btn)return;section=document.createElement('div');section.className='purchaseSection';btn.parentNode.insertBefore(section,btn);section.appendChild(btn);
btn.classList.add('purchaseHead');btn.removeAttribute('onclick');btn.onclick=null;btn.setAttribute('aria-haspopup','true');
if(!btn.querySelector('.purchaseChevron')){var ch=document.createElement('span');ch.className='purchaseChevron';ch.textContent='\u203A';btn.appendChild(ch);}
btn.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();open=!open;apply();});
var wrap=document.createElement('div');wrap.className='purchaseSubWrap';
ITEMS.forEach(function(item){var b=document.createElement('button');b.type='button';b.className='purchaseSub';b.dataset.purchasePage=item.id;b.innerHTML='<span>'+item.icon+'</span><span>'+esc(item.label)+'</span>';b.addEventListener('click',function(){openPage(item.id);});wrap.appendChild(b);});
section.appendChild(wrap);}
section.classList.toggle('open',open);var head=section.querySelector('.purchaseHead');
if(head){head.setAttribute('aria-expanded',open?'true':'false');head.classList.toggle('active',!!current);}
Array.prototype.forEach.call(section.querySelectorAll('.purchaseSub'),function(b){b.classList.toggle('active',b.dataset.purchasePage===current);});
}finally{applying=false;}}
window.openPurchasePage=openPage;
if(typeof window.renderNav==='function'&&!window.renderNav.__purchaseWrapped){var orig=window.renderNav;var wrapped=function(){var r=orig.apply(this,arguments);apply();return r;};wrapped.__purchaseWrapped=true;window.renderNav=wrapped;}
function watch(){apply();var nav=document.getElementById('nav');if(nav&&window.MutationObserver)new MutationObserver(function(){if(!applying)apply();}).observe(nav,{childList:true});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',watch);else watch();
setTimeout(apply,300);setTimeout(apply,1200);})();
