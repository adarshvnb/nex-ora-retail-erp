/* NEX-ORA GRN list flow for main Purchase > Receipt > GRN. Generic sample data only. No sidebar additions. */
(function(){
'use strict';
if(window.__nexOraGrnList)return;window.__nexOraGrnList=1;
try{localStorage.removeItem('nexora-quick-access')}catch(e){}
var VENDORS=['Vendor A','Vendor B','Vendor C','Vendor D'];
var BUYERS=['Buyer A','Buyer B','Buyer C','Buyer D'];
var CATALOG={'1001':['Item A',10],'1002':['Item B',20],'1003':['Item C',30],'1004':['Item D',40]};
var grns=[
{no:'GRN-0001',date:'2026-12-28',vendor:'Vendor A',location:'Location A',type:'GRN',invoice:'INV-0001',status:'Open',items:2,total:30},
{no:'GRN-0002',date:'2026-12-27',vendor:'Vendor B',location:'Location B',type:'GRN',invoice:'INV-0002',status:'Approved',items:1,total:20},
{no:'GRN-0003',date:'2026-12-26',vendor:'Vendor C',location:'Location A',type:'Receipt',invoice:'INV-0003',status:'Pending',items:3,total:60}];
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function money(n){return Number(n||0).toFixed(2)}
var css=document.createElement('style');css.id='grn-style';css.textContent=[
'.vo-card{border:1px solid rgba(125,211,252,.25);border-radius:20px;padding:18px;margin-bottom:16px;background:linear-gradient(145deg,rgba(56,189,248,.13),rgba(255,255,255,.05));box-shadow:0 18px 45px rgba(2,6,23,.25),inset 0 1px 0 rgba(255,255,255,.14);backdrop-filter:blur(18px)}',
'.vo-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:12px}',
'.vo-field label{display:block;font-size:11px;letter-spacing:.08em;text-transform:uppercase;opacity:.7;margin-bottom:5px}',
'.vo-field input,.vo-field select{width:100%;box-sizing:border-box;padding:10px 12px;border-radius:12px;border:1px solid rgba(148,163,184,.35);background:rgba(127,160,200,.18);color:inherit;font:inherit}',
'.vo-btn{padding:10px 16px;border:0;border-radius:12px;background:linear-gradient(135deg,#0284c7,#14b8a6);color:#fff;font-weight:700;cursor:pointer;box-shadow:0 8px 22px rgba(14,165,233,.3)}',
'.vo-btn.ghost{background:rgba(148,163,184,.16);color:inherit;box-shadow:none}',
'.vo-table{width:100%;border-collapse:collapse;font-size:13px}.vo-table th,.vo-table td{padding:10px 8px;border-bottom:1px solid rgba(148,163,184,.18);text-align:left}',
'.vo-badge{padding:3px 9px;border-radius:999px;background:rgba(45,212,191,.18);font-size:11px;font-weight:700}',
'.vo-dd{position:relative}.vo-menu{position:absolute;z-index:30;left:0;right:0;top:calc(100% + 4px);border-radius:14px;overflow:hidden;border:1px solid rgba(125,211,252,.35);background:rgba(15,23,42,.94);backdrop-filter:blur(18px);box-shadow:0 18px 40px rgba(0,0,0,.35)}',
'.vo-menu button{display:block;width:100%;padding:10px 12px;border:0;background:transparent;color:#e2e8f0;text-align:left;cursor:pointer}.vo-menu button:hover{background:rgba(56,189,248,.2)}',
'.vo-row{display:flex;gap:10px;flex-wrap:wrap;align-items:end}.vo-grow{flex:1;min-width:200px}',
'@media(max-width:700px){.vo-table{display:block;overflow-x:auto;white-space:nowrap}.vo-card{padding:14px}}'
].join('\n');document.head.appendChild(css);
function field(label,id,inner){return '<div class="vo-field"><label for="'+id+'">'+label+'</label>'+inner+'</div>'}

function renderGrnList(content){content.innerHTML='<section class="vo-card"><div class="vo-row" style="justify-content:space-between"><div><h2 style="margin:0">GRN</h2><p style="opacity:.7;margin:6px 0 0">Purchase \u203A Receipt \u203A GRN \u00B7 generic sample records only</p></div><button type="button" class="vo-btn" id="vo-create-grn">+ Create GRN</button></div><div class="vo-grid" style="margin-top:16px">'
+field('From Date','vo-from','<input type="date" id="vo-from">')
+field('To Date','vo-to','<input type="date" id="vo-to">')
+field('Status','vo-g-status','<select id="vo-g-status"><option value="">All statuses</option><option>Open</option><option>Pending</option><option>Approved</option></select>')
+field('Location','vo-g-loc','<select id="vo-g-loc"><option value="">All locations</option><option>Location A</option><option>Location B</option></select>')
+field('GRN No','vo-g-no','<input id="vo-g-no" placeholder="GRN-0001">')
+field('Doc Type','vo-g-type','<select id="vo-g-type"><option value="">All doc types</option><option>GRN</option><option>Receipt</option></select>')
+field('Vendor','vo-g-vendor','<select id="vo-g-vendor"><option value="">All vendors</option>'+VENDORS.map(function(v){return '<option>'+v+'</option>'}).join('')+'</select>')
+field('Invoice','vo-g-invoice','<input id="vo-g-invoice" placeholder="INV-0001">')
+'</div><div class="vo-row" style="margin-top:14px"><button type="button" class="vo-btn" id="vo-apply">Apply filters</button><button type="button" class="vo-btn ghost" id="vo-clear">Clear</button><span id="vo-count" style="opacity:.75"></span></div></section><section class="vo-card"><table class="vo-table"><thead><tr><th>GRN No</th><th>Date</th><th>Vendor</th><th>Location</th><th>Doc Type</th><th>Invoice</th><th>Status</th><th>Items</th><th>Total</th></tr></thead><tbody id="vo-grn-rows"></tbody></table></section>';
function draw(){var from=document.getElementById('vo-from').value,to=document.getElementById('vo-to').value,st=document.getElementById('vo-g-status').value,loc=document.getElementById('vo-g-loc').value,no=document.getElementById('vo-g-no').value.toLowerCase(),type=document.getElementById('vo-g-type').value,vendor=document.getElementById('vo-g-vendor').value,inv=document.getElementById('vo-g-invoice').value.toLowerCase();
var list=grns.filter(function(g){return(!from||g.date>=from)&&(!to||g.date<=to)&&(!st||g.status===st)&&(!loc||g.location===loc)&&(!no||g.no.toLowerCase().indexOf(no)>-1)&&(!type||g.type===type)&&(!vendor||g.vendor===vendor)&&(!inv||g.invoice.toLowerCase().indexOf(inv)>-1)});
document.getElementById('vo-count').textContent=list.length+' GRN record(s)';
document.getElementById('vo-grn-rows').innerHTML=list.length?list.map(function(g){return '<tr><td>'+esc(g.no)+'</td><td>'+g.date+'</td><td>'+esc(g.vendor)+'</td><td>'+esc(g.location)+'</td><td>'+esc(g.type)+'</td><td>'+esc(g.invoice)+'</td><td><span class="vo-badge">'+esc(g.status)+'</span></td><td>'+g.items+'</td><td>'+money(g.total)+'</td></tr>'}).join(''):'<tr><td colspan="9">No GRN records match these filters.</td></tr>'}
['vo-from','vo-to','vo-g-status','vo-g-loc','vo-g-no','vo-g-type','vo-g-vendor','vo-g-invoice'].forEach(function(id){document.getElementById(id).addEventListener('input',draw)});
document.getElementById('vo-apply').onclick=draw;
document.getElementById('vo-clear').onclick=function(){['vo-from','vo-to','vo-g-status','vo-g-loc','vo-g-no','vo-g-type','vo-g-vendor','vo-g-invoice'].forEach(function(id){document.getElementById(id).value=''});draw()};
document.getElementById('vo-create-grn').onclick=function(){renderGrnEntry(content)};draw()}
function searchDropdown(id,label,placeholder){return '<div class="vo-field vo-dd"><label for="'+id+'">'+label+'</label><input id="'+id+'" autocomplete="off" placeholder="'+placeholder+'"><div class="vo-menu" id="'+id+'-menu" hidden></div></div>'}
function bindDropdown(id,options){var input=document.getElementById(id),menu=document.getElementById(id+'-menu');function show(){var q=input.value.toLowerCase();var list=options.filter(function(o){return o.toLowerCase().indexOf(q)>-1});menu.innerHTML=list.length?list.map(function(o){return '<button type="button">'+esc(o)+'</button>'}).join(''):'<button type="button" disabled>No matches</button>';menu.hidden=false;menu.querySelectorAll('button').forEach(function(b){b.onclick=function(){input.value=b.textContent;menu.hidden=true}})}input.addEventListener('focus',show);input.addEventListener('input',show);input.addEventListener('blur',function(){setTimeout(function(){menu.hidden=true},180)})}
function renderGrnEntry(content){var items=[];content.innerHTML='<section class="vo-card"><div class="vo-row" style="justify-content:space-between"><div><h2 style="margin:0">Create GRN</h2><p style="opacity:.7;margin:6px 0 0">GRN entry \u00B7 generic sample data only</p></div><button type="button" class="vo-btn ghost" id="vo-back-grn">\u2190 GRN list</button></div><div class="vo-grid" style="margin-top:16px">'
+searchDropdown('vo-vendor','Vendor','Search vendor')
+searchDropdown('vo-buyer','Buyer','Search buyer')
+field('Location','vo-e-loc','<select id="vo-e-loc"><option>Location A</option><option>Location B</option></select>')
+field('Invoice','vo-e-invoice','<input id="vo-e-invoice" placeholder="INV-0004">')
+field('Date','vo-e-date','<input type="date" id="vo-e-date" value="2026-12-28">')
+field('Doc Type','vo-e-type','<select id="vo-e-type"><option>GRN</option><option>Receipt</option></select>')
+'</div></section><section class="vo-card"><h3 style="margin-top:0">Add item by barcode</h3><p style="opacity:.7">Try generic barcodes 1001, 1002, 1003 or 1004, or scan / type any barcode.</p><div class="vo-row"><div class="vo-field vo-grow"><label for="vo-barcode">Barcode</label><input id="vo-barcode" placeholder="Scan or enter barcode" autocomplete="off"></div><button type="button" class="vo-btn" id="vo-add-item">Add item</button></div><table class="vo-table" style="margin-top:14px"><thead><tr><th>Barcode</th><th>Item</th><th>Qty</th><th>Cost</th><th>Line total</th><th></th></tr></thead><tbody id="vo-items"></tbody></table><div class="vo-row" style="justify-content:space-between;margin-top:14px"><strong>Total: <span id="vo-total">0.00</span></strong><span id="vo-entry-msg" style="opacity:.8"></span><button type="button" class="vo-btn" id="vo-save-grn">Save GRN</button></div></section>';
bindDropdown('vo-vendor',VENDORS);bindDropdown('vo-buyer',BUYERS);
function drawItems(){var total=0;document.getElementById('vo-items').innerHTML=items.length?items.map(function(it,i){total+=it.qty*it.cost;return '<tr><td>'+esc(it.barcode)+'</td><td>'+esc(it.name)+'</td><td>'+it.qty+'</td><td>'+money(it.cost)+'</td><td>'+money(it.qty*it.cost)+'</td><td><button type="button" class="vo-btn ghost" data-vo-remove="'+i+'">Remove</button></td></tr>'}).join(''):'<tr><td colspan="6">No items yet. Add one by barcode.</td></tr>';document.getElementById('vo-total').textContent=money(total);content.querySelectorAll('[data-vo-remove]').forEach(function(b){b.onclick=function(){items.splice(Number(b.getAttribute('data-vo-remove')),1);drawItems()}})}
function addItem(){var input=document.getElementById('vo-barcode'),code=input.value.trim();if(!code){document.getElementById('vo-entry-msg').textContent='Enter a barcode first.';return}var found=items.filter(function(it){return it.barcode===code})[0];if(found)found.qty++;else{var c=CATALOG[code];items.push({barcode:code,name:c?c[0]:'Item '+code,qty:1,cost:c?c[1]:0})}input.value='';input.focus();document.getElementById('vo-entry-msg').textContent='Item added.';drawItems()}
document.getElementById('vo-add-item').onclick=addItem;
document.getElementById('vo-barcode').addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();addItem()}});
document.getElementById('vo-back-grn').onclick=function(){renderGrnList(content)};
document.getElementById('vo-save-grn').onclick=function(){var vendor=document.getElementById('vo-vendor').value.trim(),buyer=document.getElementById('vo-buyer').value.trim();if(!vendor||!buyer||!items.length){document.getElementById('vo-entry-msg').textContent='Select a vendor and buyer, and add at least one item.';return}var total=items.reduce(function(s,it){return s+it.qty*it.cost},0);var no='GRN-'+String(grns.length+1).padStart(4,'0');grns.unshift({no:no,date:document.getElementById('vo-e-date').value||'2026-12-28',vendor:vendor,location:document.getElementById('vo-e-loc').value,type:document.getElementById('vo-e-type').value,invoice:document.getElementById('vo-e-invoice').value.trim()||'INV-'+String(grns.length+1).padStart(4,'0'),status:'Open',items:items.reduce(function(s,it){return s+it.qty},0),total:total});renderGrnList(content)};
drawItems()}
window.__nexOraOpenGrnList=function(){var title=document.getElementById('pageTitle');if(title)title.textContent='GRN';var crumb=document.getElementById('crumb');if(crumb)crumb.textContent='Purchase \u203A Receipt \u203A GRN';var content=document.getElementById('content');if(content)renderGrnList(content)};
})();
