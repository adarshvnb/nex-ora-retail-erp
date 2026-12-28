/* NEX-ORA workflow options: generic labels and sample data only. */
(function(){
'use strict';
if(window.__nexOraVideoOptions)return;window.__nexOraVideoOptions=1;
var GROUPS=[
{id:'inventory-control',label:'Inventory Control',icon:'\uD83D\uDCE6',children:['Stock Transfer','Stock Adjustment','Vendor Credit Note','Stock Transfer-Receipt','Stock Transfer-Request','Price Change','Vendor Cost Change Request','Items Transfer','Physical Stock','Utilities','Report']},
{id:'production',label:'Production',icon:'\uD83C\uDFED',children:[]},
{id:'mis-reports',label:'MIS Reports',icon:'\uD83D\uDCCA',children:['Stock Analysis']},
{id:'promotions',label:'Promotions',icon:'\uD83C\uDF81',children:[]},
{id:'purchase-workflow',label:'Purchase',icon:'\uD83D\uDED2',children:['Purchase Order','Receipt','GRN','Return','GRV','Purchase Return','Pending Orders','Service']},
{id:'sales-workflow',label:'Sales',icon:'\uD83E\uDDFE',children:['Sales Order','Invoice Sales','Service','Return','Invoice Generation']}
];
var VENDORS=['Vendor A','Vendor B','Vendor C','Vendor D'];
var BUYERS=['Buyer A','Buyer B','Buyer C','Buyer D'];
var CATALOG={'1001':['Item A',10],'1002':['Item B',20],'1003':['Item C',30],'1004':['Item D',40]};
var grns=[
{no:'GRN-0001',date:'2026-12-28',vendor:'Vendor A',location:'Location A',type:'GRN',invoice:'INV-0001',status:'Open',items:2,total:30},
{no:'GRN-0002',date:'2026-12-27',vendor:'Vendor B',location:'Location B',type:'GRN',invoice:'INV-0002',status:'Approved',items:1,total:20},
{no:'GRN-0003',date:'2026-12-26',vendor:'Vendor C',location:'Location A',type:'Receipt',invoice:'INV-0003',status:'Pending',items:3,total:60}];
var tabs=[],active=null,pins=[];
try{pins=JSON.parse(localStorage.getItem('nexora-quick-access')||'[]')}catch(e){pins=[]}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function slug(s){return s.toLowerCase().replace(/[^a-z0-9]+/g,'-')}
function money(n){return Number(n||0).toFixed(2)}
var css=document.createElement('style');css.id='vo-style';css.textContent=[
'.vo-divider{margin:16px 12px 6px;font-size:10px;letter-spacing:.18em;opacity:.55;font-weight:700}',
'.vo-group{margin:2px 8px;border-radius:14px}',
'.vo-head,.vo-item,.vo-pin-item{display:flex;align-items:center;gap:9px;width:100%;box-sizing:border-box;padding:9px 10px;border:0;border-radius:12px;background:transparent;color:inherit;font:inherit;font-size:13px;text-align:left;cursor:pointer}',
'.vo-head{font-weight:700}.vo-head:hover,.vo-item:hover,.vo-pin-item:hover{background:rgba(56,189,248,.14);backdrop-filter:blur(12px)}',
'.vo-children{display:none;margin:2px 0 6px 14px;padding-left:8px;border-left:1px solid rgba(148,163,184,.25)}',
'.vo-group.open .vo-children{display:block}.vo-chev{margin-left:auto;opacity:.6;transition:.2s}.vo-group.open .vo-chev{transform:rotate(90deg)}',
'.vo-item{padding:7px 8px;font-size:12.5px}.vo-item.active,.vo-pin-item.active{background:linear-gradient(135deg,rgba(14,165,233,.35),rgba(45,212,191,.18));box-shadow:inset 0 1px 0 rgba(255,255,255,.18)}',
'.vo-pin{margin-left:auto;border:0;background:transparent;color:inherit;cursor:pointer;opacity:.45;padding:2px 4px}.vo-pin.on{opacity:1}',
'.vo-quick{margin:8px;padding:10px;border:1px solid rgba(125,211,252,.25);border-radius:16px;background:linear-gradient(145deg,rgba(56,189,248,.16),rgba(255,255,255,.05));backdrop-filter:blur(16px)}',
'.vo-quick h4{margin:0 0 6px;font-size:11px;letter-spacing:.14em}.vo-empty{font-size:12px;opacity:.65;padding:4px}',
'.vo-tabs{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px}',
'.vo-tab{display:flex;align-items:center;gap:8px;padding:8px 12px;border-radius:999px;border:1px solid rgba(125,211,252,.3);background:rgba(127,160,200,.20);color:inherit;cursor:pointer;backdrop-filter:blur(14px)}',
'.vo-tab.active{background:linear-gradient(135deg,rgba(14,165,233,.55),rgba(45,212,191,.35))}.vo-tab .x{opacity:.7}',
'.vo-card{border:1px solid rgba(125,211,252,.25);border-radius:20px;padding:18px;margin-bottom:16px;background:linear-gradient(145deg,rgba(56,189,248,.13),rgba(255,255,255,.05));box-shadow:0 18px 45px rgba(2,6,23,.25),inset 0 1px 0 rgba(255,255,255,.14);backdrop-filter:blur(18px)}',
'.vo-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:12px}',
'.vo-field label{display:block;font-size:11px;letter-spacing:.08em;text-transform:uppercase;opacity:.7;margin-bottom:5px}',
'.vo-field input,.vo-field select{width:100%;box-sizing:border-box;padding:10px 12px;border-radius:12px;border:1px solid rgba(148,163,184,.35);background:rgba(127,160,200,.18);color:inherit;font:inherit}',
'.vo-btn{padding:10px 16px;border:0;border-radius:12px;background:linear-gradient(135deg,#0284c7,#14b8a6);color:#fff;font-weight:700;cursor:pointer;box-shadow:0 8px 22px rgba(14,165,233,.3)}',
'.vo-btn.ghost{background:rgba(148,163,184,.16);color:inherit;box-shadow:none}',
'.vo-table{width:100%;border-collapse:collapse;font-size:13px}.vo-table th,.vo-table td{padding:10px 8px;border-bottom:1px solid rgba(148,163,184,.18);text-align:left}',
'.vo-badge{padding:3px 9px;border-radius:999px;background:rgba(45,212,191,.18);font-size:11px;font-weight:700}',
'.vo-stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px;margin-bottom:16px}',
'.vo-stat{padding:16px;border-radius:18px;border:1px solid rgba(125,211,252,.25);background:linear-gradient(145deg,rgba(56,189,248,.18),rgba(255,255,255,.04));backdrop-filter:blur(16px)}',
'.vo-stat b{font-size:24px;display:block}.vo-stat span{font-size:12px;opacity:.7}',
'.vo-dd{position:relative}.vo-menu{position:absolute;z-index:30;left:0;right:0;top:calc(100% + 4px);border-radius:14px;overflow:hidden;border:1px solid rgba(125,211,252,.35);background:rgba(15,23,42,.94);backdrop-filter:blur(18px);box-shadow:0 18px 40px rgba(0,0,0,.35)}',
'.vo-menu button{display:block;width:100%;padding:10px 12px;border:0;background:transparent;color:#e2e8f0;text-align:left;cursor:pointer}.vo-menu button:hover{background:rgba(56,189,248,.2)}',
'.vo-row{display:flex;gap:10px;flex-wrap:wrap;align-items:end}.vo-grow{flex:1;min-width:200px}',
'@media(max-width:900px){.vo-quick{margin:4px;padding:6px}.vo-quick h4{font-size:9px;text-align:center}.vo-group{margin:2px}.vo-head,.vo-item,.vo-pin-item{flex-direction:column;gap:2px;font-size:9px;line-height:1.25;text-align:center;padding:7px 2px;word-break:break-word}.vo-children{margin-left:2px;padding-left:2px}.vo-chev,.vo-pin{margin:0}.vo-divider{text-align:center;margin:10px 2px 4px}.vo-empty{font-size:9px;text-align:center}}@media(max-width:700px){.vo-table{display:block;overflow-x:auto;white-space:nowrap}.vo-card{padding:14px}}'
].join('\n');document.head.appendChild(css);

function pageKey(group,label){return group+'|'+label}
function isPinned(key){return pins.indexOf(key)>-1}
function savePins(){try{localStorage.setItem('nexora-quick-access',JSON.stringify(pins))}catch(e){}}
function togglePin(key,label){var i=pins.indexOf(key);if(i>-1)pins.splice(i,1);else pins.push(key);savePins();renderQuick();syncPins();if(active)renderActive(false)}
function syncPins(){document.querySelectorAll('[data-vo-pin]').forEach(function(b){var on=isPinned(b.getAttribute('data-vo-pin'));b.classList.toggle('on',on);b.textContent=on?'\uD83D\uDCCC':'\u2606';b.title=on?'Unpin from Quick Access':'Pin to Quick Access'})}
function renderQuick(){var box=document.getElementById('vo-quick');if(!box)return;var h='<h4>\uD83D\uDCCC QUICK ACCESS</h4>';if(!pins.length)h+='<div class="vo-empty">Pin any option to keep it here.</div>';pins.forEach(function(key){var p=key.split('|');h+='<button type="button" class="vo-pin-item'+(active===key?' active':'')+'" data-vo-open="'+esc(key)+'">'+esc(p[1])+'<span class="vo-pin on" data-vo-unpin="'+esc(key)+'" title="Unpin">\u00D7</span></button>'});box.innerHTML=h;box.querySelectorAll('[data-vo-open]').forEach(function(b){b.onclick=function(e){if(e.target.hasAttribute('data-vo-unpin')){togglePin(e.target.getAttribute('data-vo-unpin'));return}var p=b.getAttribute('data-vo-open').split('|');openPage(p[0],p[1])}})}
function findNav(){var sels=['.sidebar nav','aside nav','#sidebar nav','.nav-menu','.sidebar-menu','.nav','.sidebar','aside'];for(var i=0;i<sels.length;i++){var el=document.querySelector(sels[i]);if(el&&el.querySelector('button,a'))return el}return null}
function buildSidebar(){if(document.getElementById('vo-nav'))return true;var nav=findNav();if(!nav)return false;var wrap=document.createElement('div');wrap.id='vo-nav';var h='<div class="vo-quick" id="vo-quick"></div><div class="vo-divider">WORKFLOW</div>';GROUPS.forEach(function(g){var has=g.children.length>0;h+='<div class="vo-group" data-vo-group="'+g.id+'"><button type="button" class="vo-head" data-vo-head="'+g.id+'"><span>'+g.icon+'</span><span>'+esc(g.label)+'</span>'+(has?'<span class="vo-chev">\u203A</span>':'<span class="vo-pin" data-vo-pin="'+esc(pageKey(g.label,g.label))+'">\u2606</span>')+'</button>';if(has){h+='<div class="vo-children">';g.children.forEach(function(c){var indent=(g.id==='purchase-workflow'&&(c==='GRN'||c==='GRV'))?' style="margin-left:14px"':'';var sub=(g.id==='purchase-workflow'&&c==='GRN')?'Receipt \u203A ':((g.id==='purchase-workflow'&&c==='GRV')?'Return \u203A ':'');h+='<button type="button" class="vo-item"'+indent+' data-vo-item="'+esc(pageKey(g.label,c))+'"><span>'+sub+esc(c)+'</span><span class="vo-pin" data-vo-pin="'+esc(pageKey(g.label,c))+'">\u2606</span></button>'});h+='</div>'}h+='</div>'});wrap.innerHTML=h;var foot=nav.querySelector('.sideFoot');if(foot)nav.insertBefore(wrap,foot);else nav.appendChild(wrap);
wrap.querySelectorAll('[data-vo-head]').forEach(function(b){b.onclick=function(e){var g=GROUPS.filter(function(x){return x.id===b.getAttribute('data-vo-head')})[0];if(e.target.hasAttribute('data-vo-pin')){togglePin(e.target.getAttribute('data-vo-pin'));return}if(g.children.length){b.parentElement.classList.toggle('open')}else openPage(g.label,g.label)}});
wrap.querySelectorAll('[data-vo-item]').forEach(function(b){b.onclick=function(e){if(e.target.hasAttribute('data-vo-pin')){togglePin(e.target.getAttribute('data-vo-pin'));return}var p=b.getAttribute('data-vo-item').split('|');openPage(p[0],p[1])}});
renderQuick();syncPins();return true}
function tabsHtml(){if(!tabs.length)return '';return '<div class="vo-tabs" role="tablist">'+tabs.map(function(key){var p=key.split('|');return '<button type="button" role="tab" class="vo-tab'+(key===active?' active':'')+'" data-vo-tab="'+esc(key)+'">'+esc(p[1])+'<span class="x" data-vo-close="'+esc(key)+'" title="Close tab">\u00D7</span></button>'}).join('')+'</div>'}
function bindTabs(root){root.querySelectorAll('[data-vo-tab]').forEach(function(b){b.onclick=function(e){if(e.target.hasAttribute('data-vo-close')){closeTab(e.target.getAttribute('data-vo-close'));return}var p=b.getAttribute('data-vo-tab').split('|');openPage(p[0],p[1])}})}
function closeTab(key){tabs=tabs.filter(function(t){return t!==key});if(active===key){active=tabs[tabs.length-1]||null;if(active){var p=active.split('|');openPage(p[0],p[1]);return}var c=document.getElementById('content');if(c)c.innerHTML='<div class="vo-card"><h2>Workspace</h2><p>Open an option from the sidebar.</p></div>'}else renderActive(false)}
function openPage(group,label){var key=pageKey(group,label);if(tabs.indexOf(key)<0)tabs.push(key);active=key;renderActive(true)}
function renderActive(scroll){var p=active.split('|'),group=p[0],label=p[1];var title=document.getElementById('pageTitle');if(title)title.textContent=label;var crumb=document.getElementById('crumb');if(crumb)crumb.textContent=(group==='Purchase'&&label==='GRN')?'Purchase \u203A Receipt \u203A GRN':group+' / '+label;var content=document.getElementById('content');if(!content)return;document.querySelectorAll('.vo-item').forEach(function(b){b.classList.toggle('active',b.getAttribute('data-vo-item')===active)});renderQuick();
if(group==='Purchase'&&label==='GRN'){renderGrnList(content);return}
var prefix=label.split(' ').map(function(w){return w[0]}).join('').toUpperCase().slice(0,4);
var rows=[1,2,3].map(function(n){return{ref:prefix+'-000'+n,date:'2026-12-'+(29-n),location:n%2?'Location A':'Location B',status:['Open','Pending','Approved'][n-1],amount:n*10}});
content.innerHTML=tabsHtml()+'<div class="vo-stats"><div class="vo-stat"><b>'+rows.length+'</b><span>Total records</span></div><div class="vo-stat"><b>1</b><span>Open</span></div><div class="vo-stat"><b>1</b><span>Pending</span></div><div class="vo-stat"><b>'+money(60)+'</b><span>Total value</span></div></div><section class="vo-card"><div class="vo-row" style="justify-content:space-between"><div><h2 style="margin:0">'+esc(label)+'</h2><p style="opacity:.7;margin:6px 0 0">'+esc(group)+' \u00B7 generic sample records only</p></div><div class="vo-row"><button type="button" class="vo-btn ghost" id="vo-pin-page">'+(isPinned(active)?'\uD83D\uDCCC Pinned':'\u2606 Pin to Quick Access')+'</button><button type="button" class="vo-btn" id="vo-new">+ New '+esc(label)+'</button></div></div><div class="vo-grid" style="margin-top:16px"><div class="vo-field"><label>Search</label><input id="vo-search" placeholder="Search reference or location"></div><div class="vo-field"><label>Status</label><select id="vo-status"><option value="">All statuses</option><option>Open</option><option>Pending</option><option>Approved</option></select></div><div class="vo-field"><label>Location</label><select id="vo-loc"><option value="">All locations</option><option>Location A</option><option>Location B</option></select></div></div></section><section class="vo-card"><table class="vo-table"><thead><tr><th>Reference</th><th>Date</th><th>Location</th><th>Status</th><th>Amount</th></tr></thead><tbody id="vo-rows"></tbody></table><p id="vo-msg" style="opacity:.75"></p></section>';
bindTabs(content);
function draw(){var q=document.getElementById('vo-search').value.toLowerCase(),st=document.getElementById('vo-status').value,loc=document.getElementById('vo-loc').value;var list=rows.filter(function(r){return(!q||(r.ref+' '+r.location).toLowerCase().indexOf(q)>-1)&&(!st||r.status===st)&&(!loc||r.location===loc)});document.getElementById('vo-rows').innerHTML=list.length?list.map(function(r){return '<tr><td>'+r.ref+'</td><td>'+r.date+'</td><td>'+r.location+'</td><td><span class="vo-badge">'+r.status+'</span></td><td>'+money(r.amount)+'</td></tr>'}).join(''):'<tr><td colspan="5">No records match.</td></tr>'} 
['vo-search','vo-status','vo-loc'].forEach(function(id){document.getElementById(id).addEventListener('input',draw)});draw();
document.getElementById('vo-pin-page').onclick=function(){togglePin(active)};
document.getElementById('vo-new').onclick=function(){rows.unshift({ref:prefix+'-'+String(rows.length+1).padStart(4,'0'),date:'2026-12-28',location:'Location A',status:'Open',amount:0});draw();document.getElementById('vo-msg').textContent='New generic '+label+' record added.'};
if(scroll)window.scrollTo(0,0)}

function field(label,id,inner){return '<div class="vo-field"><label for="'+id+'">'+label+'</label>'+inner+'</div>'}
function renderGrnList(content){content.innerHTML=tabsHtml()+'<section class="vo-card"><div class="vo-row" style="justify-content:space-between"><div><h2 style="margin:0">GRN</h2><p style="opacity:.7;margin:6px 0 0">Purchase \u203A Receipt \u203A GRN \u00B7 generic sample records only</p></div><div class="vo-row"><button type="button" class="vo-btn ghost" id="vo-pin-page">'+(isPinned(active)?'\uD83D\uDCCC Pinned':'\u2606 Pin to Quick Access')+'</button><button type="button" class="vo-btn" id="vo-create-grn">+ Create GRN</button></div></div><div class="vo-grid" style="margin-top:16px">'
+field('From Date','vo-from','<input type="date" id="vo-from">')
+field('To Date','vo-to','<input type="date" id="vo-to">')
+field('Status','vo-g-status','<select id="vo-g-status"><option value="">All statuses</option><option>Open</option><option>Pending</option><option>Approved</option></select>')
+field('Location','vo-g-loc','<select id="vo-g-loc"><option value="">All locations</option><option>Location A</option><option>Location B</option></select>')
+field('GRN No','vo-g-no','<input id="vo-g-no" placeholder="GRN-0001">')
+field('Doc Type','vo-g-type','<select id="vo-g-type"><option value="">All doc types</option><option>GRN</option><option>Receipt</option></select>')
+field('Vendor','vo-g-vendor','<select id="vo-g-vendor"><option value="">All vendors</option>'+VENDORS.map(function(v){return '<option>'+v+'</option>'}).join('')+'</select>')
+field('Invoice','vo-g-invoice','<input id="vo-g-invoice" placeholder="INV-0001">')
+'</div><div class="vo-row" style="margin-top:14px"><button type="button" class="vo-btn" id="vo-apply">Apply filters</button><button type="button" class="vo-btn ghost" id="vo-clear">Clear</button><span id="vo-count" style="opacity:.75"></span></div></section><section class="vo-card"><table class="vo-table"><thead><tr><th>GRN No</th><th>Date</th><th>Vendor</th><th>Location</th><th>Doc Type</th><th>Invoice</th><th>Status</th><th>Items</th><th>Total</th></tr></thead><tbody id="vo-grn-rows"></tbody></table></section>';
bindTabs(content);
function draw(){var from=document.getElementById('vo-from').value,to=document.getElementById('vo-to').value,st=document.getElementById('vo-g-status').value,loc=document.getElementById('vo-g-loc').value,no=document.getElementById('vo-g-no').value.toLowerCase(),type=document.getElementById('vo-g-type').value,vendor=document.getElementById('vo-g-vendor').value,inv=document.getElementById('vo-g-invoice').value.toLowerCase();
var list=grns.filter(function(g){return(!from||g.date>=from)&&(!to||g.date<=to)&&(!st||g.status===st)&&(!loc||g.location===loc)&&(!no||g.no.toLowerCase().indexOf(no)>-1)&&(!type||g.type===type)&&(!vendor||g.vendor===vendor)&&(!inv||g.invoice.toLowerCase().indexOf(inv)>-1)});
document.getElementById('vo-count').textContent=list.length+' GRN record(s)';
document.getElementById('vo-grn-rows').innerHTML=list.length?list.map(function(g){return '<tr><td>'+esc(g.no)+'</td><td>'+g.date+'</td><td>'+esc(g.vendor)+'</td><td>'+esc(g.location)+'</td><td>'+esc(g.type)+'</td><td>'+esc(g.invoice)+'</td><td><span class="vo-badge">'+esc(g.status)+'</span></td><td>'+g.items+'</td><td>'+money(g.total)+'</td></tr>'}).join(''):'<tr><td colspan="9">No GRN records match these filters.</td></tr>'}
['vo-from','vo-to','vo-g-status','vo-g-loc','vo-g-no','vo-g-type','vo-g-vendor','vo-g-invoice'].forEach(function(id){document.getElementById(id).addEventListener('input',draw)});
document.getElementById('vo-apply').onclick=draw;
document.getElementById('vo-clear').onclick=function(){['vo-from','vo-to','vo-g-status','vo-g-loc','vo-g-no','vo-g-type','vo-g-vendor','vo-g-invoice'].forEach(function(id){document.getElementById(id).value=''});draw()};
document.getElementById('vo-pin-page').onclick=function(){togglePin(active)};
document.getElementById('vo-create-grn').onclick=function(){renderGrnEntry(content)};draw()}
function searchDropdown(id,label,options,placeholder){return '<div class="vo-field vo-dd"><label for="'+id+'">'+label+'</label><input id="'+id+'" autocomplete="off" placeholder="'+placeholder+'"><div class="vo-menu" id="'+id+'-menu" hidden></div></div>'}
function bindDropdown(id,options){var input=document.getElementById(id),menu=document.getElementById(id+'-menu');function show(){var q=input.value.toLowerCase();var list=options.filter(function(o){return o.toLowerCase().indexOf(q)>-1});menu.innerHTML=list.length?list.map(function(o){return '<button type="button">'+esc(o)+'</button>'}).join(''):'<button type="button" disabled>No matches</button>';menu.hidden=false;menu.querySelectorAll('button').forEach(function(b){b.onclick=function(){input.value=b.textContent;menu.hidden=true}})}input.addEventListener('focus',show);input.addEventListener('input',show);input.addEventListener('blur',function(){setTimeout(function(){menu.hidden=true},180)})}
function renderGrnEntry(content){var items=[];content.innerHTML=tabsHtml()+'<section class="vo-card"><div class="vo-row" style="justify-content:space-between"><div><h2 style="margin:0">Create GRN</h2><p style="opacity:.7;margin:6px 0 0">GRN entry \u00B7 generic sample data only</p></div><button type="button" class="vo-btn ghost" id="vo-back-grn">\u2190 GRN list</button></div><div class="vo-grid" style="margin-top:16px">'
+searchDropdown('vo-vendor','Vendor',VENDORS,'Search vendor')
+searchDropdown('vo-buyer','Buyer',BUYERS,'Search buyer')
+field('Location','vo-e-loc','<select id="vo-e-loc"><option>Location A</option><option>Location B</option></select>')
+field('Invoice','vo-e-invoice','<input id="vo-e-invoice" placeholder="INV-0004">')
+field('Date','vo-e-date','<input type="date" id="vo-e-date" value="2026-12-28">')
+field('Doc Type','vo-e-type','<select id="vo-e-type"><option>GRN</option><option>Receipt</option></select>')
+'</div></section><section class="vo-card"><h3 style="margin-top:0">Add item by barcode</h3><p style="opacity:.7">Try generic barcodes 1001, 1002, 1003 or 1004, or scan / type any barcode.</p><div class="vo-row"><div class="vo-field vo-grow"><label for="vo-barcode">Barcode</label><input id="vo-barcode" placeholder="Scan or enter barcode" autocomplete="off"></div><button type="button" class="vo-btn" id="vo-add-item">Add item</button></div><table class="vo-table" style="margin-top:14px"><thead><tr><th>Barcode</th><th>Item</th><th>Qty</th><th>Cost</th><th>Line total</th><th></th></tr></thead><tbody id="vo-items"></tbody></table><div class="vo-row" style="justify-content:space-between;margin-top:14px"><strong>Total: <span id="vo-total">0.00</span></strong><span id="vo-entry-msg" style="opacity:.8"></span><button type="button" class="vo-btn" id="vo-save-grn">Save GRN</button></div></section>';
bindTabs(content);bindDropdown('vo-vendor',VENDORS);bindDropdown('vo-buyer',BUYERS);
function drawItems(){var total=0;document.getElementById('vo-items').innerHTML=items.length?items.map(function(it,i){total+=it.qty*it.cost;return '<tr><td>'+esc(it.barcode)+'</td><td>'+esc(it.name)+'</td><td>'+it.qty+'</td><td>'+money(it.cost)+'</td><td>'+money(it.qty*it.cost)+'</td><td><button type="button" class="vo-btn ghost" data-vo-remove="'+i+'">Remove</button></td></tr>'}).join(''):'<tr><td colspan="6">No items yet. Add one by barcode.</td></tr>';document.getElementById('vo-total').textContent=money(total);content.querySelectorAll('[data-vo-remove]').forEach(function(b){b.onclick=function(){items.splice(Number(b.getAttribute('data-vo-remove')),1);drawItems()}})}
function addItem(){var input=document.getElementById('vo-barcode'),code=input.value.trim();if(!code){document.getElementById('vo-entry-msg').textContent='Enter a barcode first.';return}var found=items.filter(function(it){return it.barcode===code})[0];if(found)found.qty++;else{var c=CATALOG[code];items.push({barcode:code,name:c?c[0]:'Item '+code,qty:1,cost:c?c[1]:0})}input.value='';input.focus();document.getElementById('vo-entry-msg').textContent='Item added.';drawItems()}
document.getElementById('vo-add-item').onclick=addItem;
document.getElementById('vo-barcode').addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();addItem()}});
document.getElementById('vo-back-grn').onclick=function(){renderGrnList(content)};
document.getElementById('vo-save-grn').onclick=function(){var vendor=document.getElementById('vo-vendor').value.trim(),buyer=document.getElementById('vo-buyer').value.trim();if(!vendor||!buyer||!items.length){document.getElementById('vo-entry-msg').textContent='Select a vendor and buyer, and add at least one item.';return}var total=items.reduce(function(s,it){return s+it.qty*it.cost},0);var no='GRN-'+String(grns.length+1).padStart(4,'0');grns.unshift({no:no,date:document.getElementById('vo-e-date').value||'2026-12-28',vendor:vendor,location:document.getElementById('vo-e-loc').value,type:document.getElementById('vo-e-type').value,invoice:document.getElementById('vo-e-invoice').value.trim()||'INV-'+String(grns.length+1).padStart(4,'0'),status:'Open',items:items.reduce(function(s,it){return s+it.qty},0),total:total});renderGrnList(content)};
drawItems()}
window.__nexOraOpenGrnList=function(){buildSidebar();openPage('Purchase','GRN')};function init(){if(buildSidebar())return;var tries=0;var timer=setInterval(function(){tries++;if(buildSidebar()||tries>80)clearInterval(timer)},500);new MutationObserver(function(){buildSidebar()}).observe(document.body,{childList:true,subtree:true})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
