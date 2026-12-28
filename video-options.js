/* NEX-ORA GRN list flow, SAP Fiori style. Main Purchase > Receipt > GRN. Generic sample data only. */
(function(){
'use strict';
if(window.__nexOraGrnList)return;window.__nexOraGrnList=1;
try{localStorage.removeItem('nexora-quick-access')}catch(e){}
var VENDORS=['Vendor A','Vendor B','Vendor C','Vendor D'];
var BUYERS=['Buyer A','Buyer B','Buyer C','Buyer D'];
var CATALOG={'1001':['Item A',10,'PCS',12.5,12],'1002':['Item B',20,'PCS',25,24],'1003':['Item C',30,'BOX',37.5,36],'1004':['Item D',40,'PCS',50,48]};
var grns=[
{no:'GRN-0001',date:'2026-12-28',vendor:'Vendor A',location:'Location A',type:'GRN',invoice:'INV-0001',status:'Open',items:2,total:30},
{no:'GRN-0002',date:'2026-12-27',vendor:'Vendor B',location:'Location B',type:'GRN',invoice:'INV-0002',status:'Approved',items:1,total:20},
{no:'GRN-0003',date:'2026-12-26',vendor:'Vendor C',location:'Location A',type:'Receipt',invoice:'INV-0003',status:'Pending',items:3,total:60}];
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function money(n){return Number(n||0).toFixed(2)}
var css=document.createElement('style');css.id='grn-style';css.textContent=[
'.vo-card{color:#1d2d3e;background:#fff;border:1px solid #d9d9d9;border-radius:12px;padding:14px;margin-bottom:12px;box-shadow:0 2px 8px rgba(34,54,72,.12);font-family:Arial,Helvetica,sans-serif}',
'.vo-card h2,.vo-card h3{color:#1d2d3e;font-weight:600}',
'.vo-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:9px}',
'.vo-headgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(118px,1fr));gap:8px}',
'.vo-field label{display:block;font-size:11px;color:#6a6d70;margin-bottom:3px}',
'.vo-field input,.vo-field select{width:100%;box-sizing:border-box;padding:7px 9px;border-radius:6px;border:1px solid #89919a;background:#fff;color:#1d2d3e;font:inherit;font-size:12.5px}',
'.vo-field input:focus,.vo-field select:focus{outline:2px solid #0a6ed1;outline-offset:0}',
'.vo-btn{padding:8px 14px;border:0;border-radius:8px;background:#0a6ed1;color:#fff;font-weight:700;cursor:pointer}',
'.vo-btn.ghost{background:#fff;color:#0a6ed1;border:1px solid #0a6ed1}',
'.vo-toolbar{display:flex;gap:5px;flex-wrap:wrap;align-items:center;padding:9px 11px;margin-bottom:10px;color:#fff;background:#354a5f;border-radius:10px;box-shadow:0 2px 6px rgba(34,54,72,.25);font-family:Arial,Helvetica,sans-serif}',
'.vo-tool{padding:6px 9px;border:1px solid rgba(255,255,255,.45);border-radius:8px;background:transparent;color:#fff;font:inherit;font-size:11.5px;font-weight:700;cursor:pointer;white-space:nowrap}',
'.vo-tool:hover{background:rgba(255,255,255,.14)}.vo-tool.primary{background:#0a6ed1;border-color:#0a6ed1}.vo-tool.danger{color:#ffb3b3}',
'.vo-checks{display:grid;grid-template-columns:repeat(auto-fit,minmax(102px,1fr));gap:7px;font-size:12px}',
'.vo-checks label{display:flex;gap:6px;align-items:center;padding:7px 9px;border:1px solid #d9d9d9;border-radius:8px;background:#f7f7f7;color:#1d2d3e;cursor:pointer}',
'.vo-table{width:100%;border-collapse:collapse;font-size:12px}',
'.vo-table th,.vo-gridtable th{padding:6px 5px;background:#f2f2f2;color:#32363a;border-bottom:2px solid #0a6ed1;text-align:left;white-space:nowrap;font-weight:600}',
'.vo-table td,.vo-gridtable td{padding:5px;border-bottom:1px solid #e5e5e5;color:#1d2d3e;text-align:left;white-space:nowrap;vertical-align:middle}',
'.vo-gridwrap{overflow-x:auto;border:1px solid #d9d9d9;border-radius:8px;background:#fff}',
'.vo-gridtable{width:100%;min-width:1160px;border-collapse:collapse;font-size:10.5px}',
'.vo-gridtable tbody tr:nth-child(even){background:#fafafa}.vo-gridtable tbody tr:hover{background:#e5f0fa}',
'.vo-gridtable input{width:46px;box-sizing:border-box;padding:3px 4px;border-radius:5px;border:1px solid #89919a;background:#fff;color:#1d2d3e;font:inherit;font-size:10.5px}',
'.vo-footer{display:grid;grid-template-columns:2fr repeat(auto-fit,minmax(96px,1fr));gap:8px;align-items:end;margin-top:10px}',
'.vo-total{padding:8px 10px;border-radius:8px;border:1px solid #d9d9d9;border-top:3px solid #0a6ed1;background:#f7f7f7;color:#1d2d3e}',
'.vo-total span{display:block;font-size:9.5px;text-transform:uppercase;letter-spacing:.06em;color:#6a6d70}.vo-total b{font-size:15px}',
'.vo-badge{padding:3px 8px;border-radius:999px;background:#e5f0fa;color:#0a6ed1;font-size:11px;font-weight:700}',
'.vo-dd{position:relative}.vo-menu{position:absolute;z-index:30;left:0;right:0;top:calc(100% + 4px);border-radius:8px;overflow:hidden;border:1px solid #d9d9d9;background:#fff;box-shadow:0 10px 28px rgba(34,54,72,.22)}',
'.vo-menu button{display:block;width:100%;padding:8px 10px;border:0;background:transparent;color:#1d2d3e;text-align:left;cursor:pointer}.vo-menu button:hover{background:#e5f0fa}',
'.vo-row{display:flex;gap:8px;flex-wrap:wrap;align-items:end}.vo-grow{flex:1;min-width:170px}',
'@media(max-width:700px){.vo-table{display:block;overflow-x:auto}.vo-card{padding:10px}.vo-headgrid{grid-template-columns:repeat(auto-fit,minmax(104px,1fr))}.vo-footer{grid-template-columns:repeat(auto-fit,minmax(96px,1fr))}}'
].join('');document.head.appendChild(css);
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
var TOOLS=['Export','Columns','Freight','Audit','Attachments','Load From PO/Excel','A/c Posting','Update RSP/Stock','Export Sales','Invoice To Stock Transfer','Load Inter-Company','Manual Listing','Update Reference','DMS'];
var CHECKS=['Excise','AutoSave','TaxGross','RCM','NoVAT','Rebate','Weighing','Offer','FOC'];
content.innerHTML='<div class="vo-toolbar" role="toolbar" aria-label="GRN toolbar">'+TOOLS.map(function(t){return '<button type="button" class="vo-tool" data-tool="'+esc(t)+'">'+esc(t)+'</button>'}).join('')+'</div>'
+'<div class="vo-toolbar" role="toolbar" aria-label="GRN top buttons"><strong style="margin-right:4px">Create GRN</strong><span class="vo-badge" id="vo-doc-status">'+nextNo+' \u00B7 Draft</span><span style="flex:1"></span>'
+'<button type="button" class="vo-tool" id="vo-t-enter">Enter</button><button type="button" class="vo-tool primary" id="vo-t-save">Save Draft</button><button type="button" class="vo-tool danger" id="vo-t-delete">Delete</button><button type="button" class="vo-tool primary" id="vo-t-post">Post</button><button type="button" class="vo-tool" id="vo-t-reverse">Reverse</button><button type="button" class="vo-tool" id="vo-t-print">Print</button><button type="button" class="vo-tool" id="vo-back-grn">\u2190 GRN list</button></div>'
+'<section class="vo-card"><h3 style="margin:0 0 10px">Header</h3><div class="vo-headgrid">'
+field('Doc Type','vo-e-type','<select id="vo-e-type"><option>GRN</option><option>Receipt</option></select>')
+field('Post Date','vo-e-date','<input type="date" id="vo-e-date" value="2026-12-28">')
+field('Invoice No','vo-e-invoice','<input id="vo-e-invoice" placeholder="INV-0004">')
+field('Invoice Date','vo-e-invdate','<input type="date" id="vo-e-invdate" value="2026-12-28">')
+field('Inv Amount','vo-e-invamt','<input id="vo-e-invamt" type="number" step="0.01" value="0.00">')
+field('Location','vo-e-loc','<select id="vo-e-loc"><option>Location A</option><option>Location B</option></select>')
+searchDropdown('vo-vendor','Vendor','Search vendor')
+field('Currency','vo-e-cur','<select id="vo-e-cur"><option>Generic</option></select>')
+field('ExRate','vo-e-exrate','<input id="vo-e-exrate" type="number" step="0.0001" value="1.0000">')
+field('PayMode','vo-e-paymode','<select id="vo-e-paymode"><option>Credit</option><option>Cash</option><option>Bank</option></select>')
+field('Type','vo-e-kind','<select id="vo-e-kind"><option>Purchase</option><option>Consignment</option></select>')
+field('TaxType','vo-e-taxtype','<select id="vo-e-taxtype"><option>VAT 5%</option><option>Zero Rated</option><option>Exempt</option></select>')
+searchDropdown('vo-buyer','Buyer','Search buyer')
+field('PO','vo-e-po','<input id="vo-e-po" placeholder="PO-0001">')
+field('Scan/Voc','vo-e-scanvoc','<input id="vo-e-scanvoc" placeholder="Scan/Voc">')
+'</div><div class="vo-checks" style="margin-top:10px">'+CHECKS.map(function(c){return '<label><input type="checkbox" data-check="'+c+'"> '+c+'</label>'}).join('')+'</div></section>'
+'<section class="vo-card" id="vo-posting"><h3 style="margin:0 0 8px;font-size:14px">Posting</h3><div class="vo-gridwrap"><table class="vo-table"><thead><tr><th>Account</th><th>Debit</th><th>Credit</th></tr></thead><tbody><tr><td>Inventory Account</td><td id="vo-post-debit">0.00</td><td>0.00</td></tr><tr><td>Vendor Account</td><td>0.00</td><td id="vo-post-credit">0.00</td></tr></tbody></table></div></section>'
+'<section class="vo-card"><h3 style="margin:0 0 8px;font-size:14px">Items</h3><div class="vo-row"><div class="vo-field vo-grow"><label for="vo-barcode">PurUnitBarcode</label><input id="vo-barcode" placeholder="Scan or enter barcode (1001-1004)" autocomplete="off"></div><div class="vo-field"><label for="vo-bar-qty">Qty</label><input id="vo-bar-qty" type="number" min="1" value="1" style="width:74px"></div><button type="button" class="vo-btn" id="vo-add-item">Add item</button><span id="vo-entry-msg" style="opacity:.85;font-size:12px"></span></div>'
+'<div class="vo-gridwrap" style="margin-top:10px"><table class="vo-gridtable"><thead><tr><th>SrNo</th><th>ItemName</th><th>PurUnitBarcode</th><th>Qty</th><th>Unit</th><th>UnitRate</th><th>Gross</th><th>TDisc</th><th>Disc%</th><th>Disc</th><th>PODisc%</th><th>Net</th><th>NetVAT</th><th>TaxAmt</th><th>Cost</th><th>RSP</th><th>GP</th><th>Vari</th><th>PurRSP</th><th>PurGP</th><th>SplDisc</th><th>DiscAmt</th><th></th></tr></thead><tbody id="vo-items"></tbody></table></div>'
+'<div class="vo-footer">'+field('Narration','vo-f-narration','<input id="vo-f-narration" placeholder="Narration">')
+'<div class="vo-total"><span>Gross</span><b id="vo-f-gross">0.00</b></div>'
+field('Disc%','vo-f-discpct','<input id="vo-f-discpct" type="number" step="0.01" value="0">')
+'<button type="button" class="vo-btn ghost" id="vo-f-distribute">Distribute</button>'
+'<div class="vo-total"><span>DiscAmt</span><b id="vo-f-discamt">0.00</b></div>'
+'<div class="vo-total"><span>Taxable</span><b id="vo-f-taxable">0.00</b></div>'
+'<div class="vo-total"><span>Rounding</span><b id="vo-f-rounding">0.00</b></div>'
+'<div class="vo-total"><span>Net</span><b id="vo-total">0.00</b></div></div></section>';
bindDropdown('vo-vendor',VENDORS);bindDropdown('vo-buyer',BUYERS);
function taxRate(){if(content.querySelector('[data-check="NoVAT"]').checked)return 0;return document.getElementById('vo-e-taxtype').value==='VAT 5%'?5:0}
function calc(it){var gross=it.qty*it.rate;var disc=gross*it.discPct/100;var poDisc=(gross-disc)*it.poDiscPct/100;var discAmt=disc+poDisc+it.splDisc;var net=gross-discAmt;var taxAmt=net*taxRate()/100;var cost=it.qty?net/it.qty:0;return{gross:gross,disc:disc,discAmt:discAmt,net:net,taxAmt:taxAmt,netVat:net+taxAmt,cost:cost,gp:it.rsp-cost,vari:it.rsp-it.purRsp,purGp:it.purRsp-cost}}
function totals(){var t={gross:0,discAmt:0,taxable:0,tax:0,net:0,qty:0};items.forEach(function(it){var c=calc(it);t.gross+=c.gross;t.discAmt+=c.discAmt;t.taxable+=c.net;t.tax+=c.taxAmt;t.qty+=it.qty});var raw=t.taxable+t.tax;var rounded=Math.round(raw);t.rounding=rounded-raw;t.net=rounded;return t}
function drawFooter(){var t=totals();document.getElementById('vo-f-gross').textContent=money(t.gross);document.getElementById('vo-f-discamt').textContent=money(t.discAmt);document.getElementById('vo-f-taxable').textContent=money(t.taxable);document.getElementById('vo-f-rounding').textContent=money(t.rounding);document.getElementById('vo-total').textContent=money(t.net);document.getElementById('vo-post-debit').textContent=money(t.net);document.getElementById('vo-post-credit').textContent=money(t.net);document.getElementById('vo-e-invamt').value=money(t.net)}
function inp(i,f,v,step){return '<input type="number" step="'+(step||'1')+'" value="'+v+'" data-i="'+i+'" data-f="'+f+'">'}
function drawItems(){document.getElementById('vo-items').innerHTML=items.length?items.map(function(it,i){var c=calc(it);return '<tr><td>'+(i+1)+'</td><td>'+esc(it.name)+'</td><td>'+esc(it.barcode)+'</td><td>'+inp(i,'qty',it.qty)+'</td><td>'+esc(it.unit)+'</td><td>'+inp(i,'rate',money(it.rate),'0.01')+'</td><td>'+money(c.gross)+'</td><td>'+money(c.discAmt)+'</td><td>'+inp(i,'discPct',it.discPct,'0.01')+'</td><td>'+money(c.disc)+'</td><td>'+inp(i,'poDiscPct',it.poDiscPct,'0.01')+'</td><td>'+money(c.net)+'</td><td>'+money(c.netVat)+'</td><td>'+money(c.taxAmt)+'</td><td>'+money(c.cost)+'</td><td>'+inp(i,'rsp',money(it.rsp),'0.01')+'</td><td>'+money(c.gp)+'</td><td>'+money(c.vari)+'</td><td>'+inp(i,'purRsp',money(it.purRsp),'0.01')+'</td><td>'+money(c.purGp)+'</td><td>'+inp(i,'splDisc',money(it.splDisc),'0.01')+'</td><td>'+money(c.discAmt)+'</td><td><button type="button" class="vo-tool danger" data-vo-remove="'+i+'">\u00D7</button></td></tr>'}).join(''):'<tr><td colspan="23">No items yet. Add one by PurUnitBarcode.</td></tr>';
content.querySelectorAll('[data-vo-remove]').forEach(function(b){b.onclick=function(){items.splice(Number(b.getAttribute('data-vo-remove')),1);drawItems()}});
content.querySelectorAll('#vo-items input').forEach(function(el){el.addEventListener('change',function(){items[Number(el.getAttribute('data-i'))][el.getAttribute('data-f')]=Number(el.value)||0;drawItems()})});drawFooter()}
function msg(s){document.getElementById('vo-entry-msg').textContent=s}
function addBarcode(code,qty){var found=items.filter(function(it){return it.barcode===code})[0];if(found)found.qty+=qty;else{var c=CATALOG[code];items.push({barcode:code,name:c?c[0]:'Item '+code,unit:c?c[2]:'PCS',qty:qty,rate:c?c[1]:0,discPct:0,poDiscPct:0,splDisc:0,rsp:c?c[3]:0,purRsp:c?c[4]:0})}drawItems()}
function addItem(){var input=document.getElementById('vo-barcode'),code=input.value.trim();var qty=Math.max(1,Number(document.getElementById('vo-bar-qty').value)||1);if(!code){msg('Enter a PurUnitBarcode first.');return}addBarcode(code,qty);input.value='';input.focus();msg('Item added.')}
document.getElementById('vo-add-item').onclick=addItem;
document.getElementById('vo-barcode').addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();addItem()}});
document.getElementById('vo-e-taxtype').addEventListener('change',drawItems);
content.querySelectorAll('[data-check]').forEach(function(cb){cb.addEventListener('change',function(){msg(cb.getAttribute('data-check')+(cb.checked?' on.':' off.'));drawItems()})});
content.querySelectorAll('[data-tool]').forEach(function(b){b.onclick=function(){var t=b.getAttribute('data-tool');if(t==='Load From PO/Excel'){addBarcode('1001',1);msg('Loaded generic PO line.')}else if(t==='A/c Posting'){document.getElementById('vo-posting').scrollIntoView({behavior:'smooth',block:'center'});msg('Posting Debit/Credit shown.')}else if(t==='Update RSP/Stock'||t==='Update Reference'){drawItems();msg(t+' updated.')}else msg(t+': generic sample option.')}});
document.getElementById('vo-f-distribute').onclick=function(){var p=Number(document.getElementById('vo-f-discpct').value)||0;items.forEach(function(it){it.discPct=p});drawItems();msg('Disc% distributed to lines.')};
function save(status){var vendor=document.getElementById('vo-vendor').value.trim(),buyer=document.getElementById('vo-buyer').value.trim();if(!vendor||!buyer||!items.length){msg('Select Vendor and Buyer, and add at least one item.');return}var t=totals();grns.unshift({no:nextNo,date:document.getElementById('vo-e-date').value||'2026-12-28',vendor:vendor,location:document.getElementById('vo-e-loc').value,type:document.getElementById('vo-e-type').value,invoice:document.getElementById('vo-e-invoice').value.trim()||'INV-'+String(grns.length+1).padStart(4,'0'),status:status,items:t.qty,total:t.net});renderGrnList(content)}
document.getElementById('vo-t-enter').onclick=function(){document.getElementById('vo-barcode').focus();msg('Enter mode: scan PurUnitBarcode.')};
document.getElementById('vo-t-save').onclick=function(){save('Open')};
document.getElementById('vo-t-post').onclick=function(){save('Posted')};
document.getElementById('vo-t-delete').onclick=function(){items=[];drawItems();msg('Deleted entry lines.')};
document.getElementById('vo-t-reverse').onclick=function(){items=[];drawItems();document.getElementById('vo-doc-status').textContent=nextNo+' \u00B7 Reversed';msg('Reversed. Entry cleared.')};
document.getElementById('vo-t-print').onclick=function(){window.print()};
document.getElementById('vo-back-grn').onclick=function(){renderGrnList(content)};
drawItems();setTimeout(function(){var b=document.getElementById('vo-barcode');if(b)b.focus()},50)}
document.addEventListener('click',function(e){var b=e.target.closest?e.target.closest('button'):null;if(b&&b.closest('.sidebar')&&/GRN/.test(b.textContent)&&!/GRV/.test(b.textContent)){e.preventDefault();e.stopImmediatePropagation();window.__nexOraOpenGrnList()}},true);
window.__nexOraOpenGrnList=function(){var title=document.getElementById('pageTitle');if(title)title.textContent='GRN';var crumb=document.getElementById('crumb');if(crumb)crumb.textContent='Purchase \u203A Receipt \u203A GRN';var content=document.getElementById('content');if(content)renderGrnList(content)};
})();
