/* NEX-ORA GRN list flow for main Purchase > Receipt > GRN. Generic sample data only. No sidebar additions. */
(function(){
'use strict';
if(window.__nexOraGrnList)return;window.__nexOraGrnList=1;
try{localStorage.removeItem('nexora-quick-access')}catch(e){}
var VENDORS=['Vendor A','Vendor B','Vendor C','Vendor D'];
var BUYERS=['Buyer A','Buyer B','Buyer C','Buyer D'];
var CATALOG={'1001':['Item A',10,'ITM-001','PCS'],'1002':['Item B',20,'ITM-002','PCS'],'1003':['Item C',30,'ITM-003','BOX'],'1004':['Item D',40,'ITM-004','PCS']};
var grns=[
{no:'GRN-0001',date:'2026-12-28',vendor:'Vendor A',location:'Location A',type:'GRN',invoice:'INV-0001',status:'Open',items:2,total:30},
{no:'GRN-0002',date:'2026-12-27',vendor:'Vendor B',location:'Location B',type:'GRN',invoice:'INV-0002',status:'Approved',items:1,total:20},
{no:'GRN-0003',date:'2026-12-26',vendor:'Vendor C',location:'Location A',type:'Receipt',invoice:'INV-0003',status:'Pending',items:3,total:60}];
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function money(n){return Number(n||0).toFixed(2)}
var css=document.createElement('style');css.id='grn-style';css.textContent=[
'.vo-card{border:1px solid rgba(125,211,252,.25);border-radius:18px;padding:14px;margin-bottom:12px;background:linear-gradient(145deg,rgba(56,189,248,.13),rgba(255,255,255,.05));box-shadow:0 14px 36px rgba(2,6,23,.22),inset 0 1px 0 rgba(255,255,255,.14);backdrop-filter:blur(18px)}',
'.vo-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px}',
'.vo-headgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(128px,1fr));gap:9px}',
'.vo-field label{display:block;font-size:10px;letter-spacing:.07em;text-transform:uppercase;opacity:.7;margin-bottom:4px}',
'.vo-field input,.vo-field select{width:100%;box-sizing:border-box;padding:8px 10px;border-radius:10px;border:1px solid rgba(148,163,184,.35);background:rgba(127,160,200,.18);color:inherit;font:inherit;font-size:13px}',
'.vo-btn{padding:9px 14px;border:0;border-radius:11px;background:linear-gradient(135deg,#0284c7,#14b8a6);color:#fff;font-weight:700;cursor:pointer;box-shadow:0 8px 20px rgba(14,165,233,.28)}',
'.vo-btn.ghost{background:rgba(148,163,184,.16);color:inherit;box-shadow:none}',
'.vo-toolbar{display:flex;gap:6px;flex-wrap:wrap;align-items:center;padding:10px 12px;margin-bottom:12px;border:1px solid rgba(125,211,252,.3);border-radius:16px;background:linear-gradient(145deg,rgba(56,189,248,.18),rgba(255,255,255,.05));backdrop-filter:blur(16px)}',
'.vo-tool{padding:7px 11px;border:1px solid rgba(125,211,252,.35);border-radius:999px;background:rgba(127,160,200,.16);color:inherit;font:inherit;font-size:12px;font-weight:700;cursor:pointer}.vo-tool.primary{background:linear-gradient(135deg,#0284c7,#14b8a6);color:#fff;border:0}.vo-tool.danger{color:#f87171}',
'.vo-checks{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;font-size:12.5px}.vo-checks label{display:flex;gap:7px;align-items:center;padding:8px 10px;border:1px solid rgba(148,163,184,.25);border-radius:11px;background:rgba(127,160,200,.12);cursor:pointer}',
'.vo-table{width:100%;border-collapse:collapse;font-size:12.5px}.vo-table th,.vo-table td{padding:8px 7px;border-bottom:1px solid rgba(148,163,184,.18);text-align:left;white-space:nowrap}',
'.vo-gridwrap{overflow-x:auto;border:1px solid rgba(148,163,184,.2);border-radius:14px}',
'.vo-gridtable{width:100%;min-width:920px;border-collapse:collapse;font-size:11px}.vo-gridtable th{padding:6px;background:rgba(14,165,233,.16);text-align:left;white-space:nowrap}.vo-gridtable td{padding:4px 5px;border-bottom:1px solid rgba(148,163,184,.16);white-space:nowrap;vertical-align:middle}',
'.vo-gridtable input{width:52px;box-sizing:border-box;padding:4px 5px;border-radius:7px;border:1px solid rgba(148,163,184,.35);background:rgba(127,160,200,.16);color:inherit;font:inherit;font-size:11px}.vo-gridtable input.wide{width:76px}',
'.vo-footer{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:9px;margin-top:12px}.vo-total{padding:10px 12px;border-radius:13px;border:1px solid rgba(125,211,252,.28);background:linear-gradient(145deg,rgba(56,189,248,.16),rgba(255,255,255,.04))}.vo-total span{display:block;font-size:10px;text-transform:uppercase;letter-spacing:.07em;opacity:.7}.vo-total b{font-size:17px}',
'.vo-badge{padding:3px 9px;border-radius:999px;background:rgba(45,212,191,.18);font-size:11px;font-weight:700}',
'.vo-dd{position:relative}.vo-menu{position:absolute;z-index:30;left:0;right:0;top:calc(100% + 4px);border-radius:14px;overflow:hidden;border:1px solid rgba(125,211,252,.35);background:rgba(15,23,42,.94);backdrop-filter:blur(18px);box-shadow:0 18px 40px rgba(0,0,0,.35)}',
'.vo-menu button{display:block;width:100%;padding:9px 11px;border:0;background:transparent;color:#e2e8f0;text-align:left;cursor:pointer}.vo-menu button:hover{background:rgba(56,189,248,.2)}',
'.vo-row{display:flex;gap:9px;flex-wrap:wrap;align-items:end}.vo-grow{flex:1;min-width:180px}',
'@media(max-width:700px){.vo-table{display:block;overflow-x:auto}.vo-card{padding:11px}.vo-headgrid{grid-template-columns:repeat(auto-fit,minmax(112px,1fr))}}'
].join('\n');document.head.appendChild(css);
function field(label,id,inner){return '<div class="vo-field"><label for="'+id+'">'+label+'</label>'+inner+'</div>'}

function renderGrnList(content){content.innerHTML='<section class="vo-card"><div class="vo-row" style="justify-content:space-between"><div><h2 style="margin:0">GRN</h2><p style="opacity:.7;margin:5px 0 0">Purchase \u203A Receipt \u203A GRN \u00B7 generic sample records only</p></div><button type="button" class="vo-btn" id="vo-create-grn">+ Create GRN</button></div><div class="vo-grid" style="margin-top:14px">'
+field('From Date','vo-from','<input type="date" id="vo-from">')
+field('To Date','vo-to','<input type="date" id="vo-to">')
+field('Status','vo-g-status','<select id="vo-g-status"><option value="">All statuses</option><option>Open</option><option>Pending</option><option>Approved</option><option>Posted</option></select>')
+field('Location','vo-g-loc','<select id="vo-g-loc"><option value="">All locations</option><option>Location A</option><option>Location B</option></select>')
+field('GRN No','vo-g-no','<input id="vo-g-no" placeholder="GRN-0001">')
+field('Doc Type','vo-g-type','<select id="vo-g-type"><option value="">All doc types</option><option>GRN</option><option>Receipt</option></select>')
+field('Vendor','vo-g-vendor','<select id="vo-g-vendor"><option value="">All vendors</option>'+VENDORS.map(function(v){return '<option>'+v+'</option>'}).join('')+'</select>')
+field('Invoice','vo-g-invoice','<input id="vo-g-invoice" placeholder="INV-0001">')
+'</div><div class="vo-row" style="margin-top:12px"><button type="button" class="vo-btn" id="vo-apply">Apply filters</button><button type="button" class="vo-btn ghost" id="vo-clear">Clear</button><span id="vo-count" style="opacity:.75"></span></div></section><section class="vo-card"><div class="vo-gridwrap"><table class="vo-table"><thead><tr><th>GRN No</th><th>Date</th><th>Vendor</th><th>Location</th><th>Doc Type</th><th>Invoice</th><th>Status</th><th>Items</th><th>Total</th></tr></thead><tbody id="vo-grn-rows"></tbody></table></div></section>';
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

function renderGrnEntry(content){var items=[];var nextNo='GRN-'+String(grns.length+1).padStart(4,'0');
content.innerHTML='<div class="vo-toolbar" role="toolbar" aria-label="GRN entry toolbar"><strong style="margin-right:4px">Create GRN</strong>'
+'<button type="button" class="vo-tool" id="vo-t-new">\u2795 New</button><button type="button" class="vo-tool primary" id="vo-t-save">\uD83D\uDCBE Save</button><button type="button" class="vo-tool primary" id="vo-t-post">\u2714 Post</button><button type="button" class="vo-tool" id="vo-t-print">\uD83D\uDDA8 Print</button><button type="button" class="vo-tool" id="vo-t-search">\uD83D\uDD0D Barcode</button><button type="button" class="vo-tool danger" id="vo-t-delete">\uD83D\uDDD1 Delete</button><span style="flex:1"></span><span class="vo-badge" id="vo-doc-status">Draft</span><button type="button" class="vo-tool" id="vo-back-grn">\u2190 GRN list</button></div>'
+'<section class="vo-card"><h3 style="margin:0 0 10px">Header</h3><div class="vo-headgrid">'
+field('GRN No','vo-e-no','<input id="vo-e-no" value="'+nextNo+'" readonly>')
+field('Date','vo-e-date','<input type="date" id="vo-e-date" value="2026-12-28">')
+searchDropdown('vo-vendor','Vendor','Search vendor')
+searchDropdown('vo-buyer','Buyer','Search buyer')
+field('Location','vo-e-loc','<select id="vo-e-loc"><option>Location A</option><option>Location B</option></select>')
+field('Doc Type','vo-e-type','<select id="vo-e-type"><option>GRN</option><option>Receipt</option></select>')
+field('Invoice','vo-e-invoice','<input id="vo-e-invoice" placeholder="INV-0004">')
+field('Invoice Date','vo-e-invdate','<input type="date" id="vo-e-invdate" value="2026-12-28">')
+field('Reference','vo-e-ref','<input id="vo-e-ref" placeholder="REF-0001">')
+field('Currency','vo-e-cur','<select id="vo-e-cur"><option>Generic</option></select>')
+field('Remarks','vo-e-remarks','<input id="vo-e-remarks" placeholder="Remarks">')
+'</div></section>'
+'<section class="vo-card"><h3 style="margin:0 0 10px">Posting options</h3><div class="vo-checks">'
+'<label><input type="checkbox" id="vo-ck-inventory" checked> Post to Inventory</label>'
+'<label><input type="checkbox" id="vo-ck-cost" checked> Update Item Cost</label>'
+'<label><input type="checkbox" id="vo-ck-tax"> Tax Included</label>'
+'<label><input type="checkbox" id="vo-ck-free" checked> Allow Free Qty</label>'
+'<label><input type="checkbox" id="vo-ck-print"> Print After Posting</label>'
+'<label><input type="checkbox" id="vo-ck-hold"> Hold Posting</label>'
+'</div></section>'
+'<section class="vo-card"><div class="vo-row" style="justify-content:space-between"><h3 style="margin:0">Items</h3><span style="opacity:.7;font-size:12px">Generic barcodes 1001\u20131004, or scan / type any barcode</span></div>'
+'<div class="vo-row" style="margin:10px 0"><div class="vo-field vo-grow"><label for="vo-barcode">Barcode</label><input id="vo-barcode" placeholder="Scan or enter barcode" autocomplete="off"></div><div class="vo-field"><label for="vo-bar-qty">Qty</label><input id="vo-bar-qty" type="number" min="1" value="1" style="width:80px"></div><button type="button" class="vo-btn" id="vo-add-item">Add item</button></div>'
+'<div class="vo-gridwrap"><table class="vo-gridtable"><thead><tr><th>#</th><th>Barcode</th><th>Item Code</th><th>Item</th><th>UOM</th><th>Qty</th><th>Free</th><th>Cost</th><th>Disc %</th><th>Tax %</th><th>Batch</th><th>Expiry</th><th>Line Total</th><th></th></tr></thead><tbody id="vo-items"></tbody></table></div>'
+'<div class="vo-footer"><div class="vo-total"><span>Items</span><b id="vo-f-items">0</b></div><div class="vo-total"><span>Total Qty</span><b id="vo-f-qty">0</b></div><div class="vo-total"><span>Subtotal</span><b id="vo-f-sub">0.00</b></div><div class="vo-total"><span>Discount</span><b id="vo-f-disc">0.00</b></div><div class="vo-total"><span>Tax</span><b id="vo-f-tax">0.00</b></div><div class="vo-total"><span>Net Total</span><b id="vo-total">0.00</b></div></div>'
+'<div class="vo-row" style="justify-content:space-between;margin-top:12px"><span id="vo-entry-msg" style="opacity:.85"></span><span class="vo-row"><button type="button" class="vo-btn ghost" id="vo-cancel-grn">Cancel</button><button type="button" class="vo-btn" id="vo-save-grn">Save GRN</button><button type="button" class="vo-btn" id="vo-post-grn">Post GRN</button></span></div></section>';
bindDropdown('vo-vendor',VENDORS);bindDropdown('vo-buyer',BUYERS);
function lineCalc(it){var gross=it.qty*it.cost;var disc=gross*it.disc/100;var tax=(gross-disc)*it.tax/100;return{gross:gross,disc:disc,tax:tax,net:gross-disc+tax}}
function totals(){var t={items:items.length,qty:0,sub:0,disc:0,tax:0,net:0};items.forEach(function(it){var c=lineCalc(it);t.qty+=it.qty+it.free;t.sub+=c.gross;t.disc+=c.disc;t.tax+=c.tax;t.net+=c.net});return t}
function drawFooter(){var t=totals();document.getElementById('vo-f-items').textContent=t.items;document.getElementById('vo-f-qty').textContent=t.qty;document.getElementById('vo-f-sub').textContent=money(t.sub);document.getElementById('vo-f-disc').textContent=money(t.disc);document.getElementById('vo-f-tax').textContent=money(t.tax);document.getElementById('vo-total').textContent=money(t.net)}
function drawItems(){document.getElementById('vo-items').innerHTML=items.length?items.map(function(it,i){return '<tr><td>'+(i+1)+'</td><td>'+esc(it.barcode)+'</td><td>'+esc(it.code)+'</td><td>'+esc(it.name)+'</td><td>'+esc(it.uom)+'</td>'
+'<td><input type="number" min="0" step="1" value="'+it.qty+'" data-i="'+i+'" data-f="qty"></td>'
+'<td><input type="number" min="0" step="1" value="'+it.free+'" data-i="'+i+'" data-f="free"></td>'
+'<td><input type="number" min="0" step="0.01" value="'+money(it.cost)+'" data-i="'+i+'" data-f="cost"></td>'
+'<td><input type="number" min="0" step="0.01" value="'+it.disc+'" data-i="'+i+'" data-f="disc"></td>'
+'<td><input type="number" min="0" step="0.01" value="'+it.tax+'" data-i="'+i+'" data-f="tax"></td>'
+'<td><input class="wide" value="'+esc(it.batch)+'" data-i="'+i+'" data-f="batch"></td>'
+'<td><input class="wide" type="date" value="'+esc(it.expiry)+'" data-i="'+i+'" data-f="expiry"></td>'
+'<td><b>'+money(lineCalc(it).net)+'</b></td><td><button type="button" class="vo-tool danger" data-vo-remove="'+i+'">\u00D7</button></td></tr>'}).join(''):'<tr><td colspan="14">No items yet. Add one by barcode.</td></tr>';
content.querySelectorAll('[data-vo-remove]').forEach(function(b){b.onclick=function(){items.splice(Number(b.getAttribute('data-vo-remove')),1);drawItems()}});
content.querySelectorAll('#vo-items input').forEach(function(inp){inp.addEventListener('input',function(){var it=items[Number(inp.getAttribute('data-i'))],f=inp.getAttribute('data-f');it[f]=(f==='batch'||f==='expiry')?inp.value:(Number(inp.value)||0);drawFooter();var row=inp.closest('tr');if(row)row.cells[12].innerHTML='<b>'+money(lineCalc(it).net)+'</b>'})});drawFooter()}
function addItem(){var input=document.getElementById('vo-barcode'),code=input.value.trim();var qty=Math.max(1,Number(document.getElementById('vo-bar-qty').value)||1);if(!code){document.getElementById('vo-entry-msg').textContent='Enter a barcode first.';return}var found=items.filter(function(it){return it.barcode===code})[0];if(found)found.qty+=qty;else{var c=CATALOG[code];items.push({barcode:code,code:c?c[2]:'ITM-'+code,name:c?c[0]:'Item '+code,uom:c?c[3]:'PCS',qty:qty,free:0,cost:c?c[1]:0,disc:0,tax:0,batch:'',expiry:''})}input.value='';input.focus();document.getElementById('vo-entry-msg').textContent='Item added.';drawItems()}
document.getElementById('vo-add-item').onclick=addItem;
document.getElementById('vo-barcode').addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();addItem()}});
function save(status){var vendor=document.getElementById('vo-vendor').value.trim(),buyer=document.getElementById('vo-buyer').value.trim();if(!vendor||!buyer||!items.length){document.getElementById('vo-entry-msg').textContent='Select a vendor and buyer, and add at least one item.';return}if(status==='Posted'&&document.getElementById('vo-ck-hold').checked)status='Pending';var t=totals();grns.unshift({no:nextNo,date:document.getElementById('vo-e-date').value||'2026-12-28',vendor:vendor,location:document.getElementById('vo-e-loc').value,type:document.getElementById('vo-e-type').value,invoice:document.getElementById('vo-e-invoice').value.trim()||'INV-'+String(grns.length+1).padStart(4,'0'),status:status,items:t.qty,total:t.net});renderGrnList(content)}
document.getElementById('vo-save-grn').onclick=function(){save('Open')};
document.getElementById('vo-post-grn').onclick=function(){save('Posted')};
document.getElementById('vo-t-save').onclick=function(){save('Open')};
document.getElementById('vo-t-post').onclick=function(){save('Posted')};
document.getElementById('vo-t-new').onclick=function(){renderGrnEntry(content)};
document.getElementById('vo-t-delete').onclick=function(){items=[];drawItems();document.getElementById('vo-entry-msg').textContent='Items cleared.'};
document.getElementById('vo-t-print').onclick=function(){window.print()};
document.getElementById('vo-t-search').onclick=function(){document.getElementById('vo-barcode').focus()};
document.getElementById('vo-back-grn').onclick=function(){renderGrnList(content)};
document.getElementById('vo-cancel-grn').onclick=function(){renderGrnList(content)};
drawItems();setTimeout(function(){var b=document.getElementById('vo-barcode');if(b)b.focus()},50)}
window.__nexOraOpenGrnList=function(){var title=document.getElementById('pageTitle');if(title)title.textContent='GRN';var crumb=document.getElementById('crumb');if(crumb)crumb.textContent='Purchase \u203A Receipt \u203A GRN';var content=document.getElementById('content');if(content)renderGrnList(content)};
})();
