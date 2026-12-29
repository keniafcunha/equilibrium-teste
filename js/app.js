(function(){
'use strict';
var VER='1.10';
var KEY='equilibrium_skin_v1';
var AUTOKEY='equilibrium_skin_auto';
var DIAS=['domingo','segunda-feira','terça-feira','quarta-feira','quinta-feira','sexta-feira','sábado'];
var WD=['dom','seg','ter','qua','qui','sex','sáb'];
var MESES=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
var ROTINA={
manha:[
{id:'m1',n:'Limpeza',d:'Lave o rosto com seu sabonete habitual.'},
{id:'m2',n:'MIX-02',d:'1 gotinha no ossinho abaixo dos olhos para desinchar.'},
{id:'m3',n:'MIX-03',d:'2 a 3 gotas no rosto todo.'},
{id:'m4',n:'CM-01',d:'Uma camada fina no rosto todo para acalmar a rosácea e hidratar.'},
{id:'m5',n:'Protetor solar',d:'Aplique normalmente após absorver.'}
],
noite:[
{id:'n1',n:'Limpeza',d:'Lave o rosto e seque bem.'},
{id:'n2',n:'MIX-02',d:'1 gotinha no ossinho abaixo dos olhos para drenar durante o sono.'},
{id:'n3',n:'PM-10',d:'3 a 4 gotas no rosto todo (capriche no bigode chinês, pés de galinha e canto interno dos olhos).'},
{id:'n4',n:'CM-01',d:'No rosto todo (e camada bem fininha nos olhos, se quiser) para selar e reparar a pele durante a noite.'}
]};
function pad(n){return (n<10?'0':'')+n}
function iso(d){return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())}
function parseIso(s){var p=String(s).split('-');return new Date(+p[0],(+p[1])-1,+p[2])}
function addDays(d,n){var x=new Date(d.getFullYear(),d.getMonth(),d.getDate());x.setDate(x.getDate()+n);return x}
function hojeIso(){return iso(new Date())}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
function segunda(d){var x=new Date(d.getFullYear(),d.getMonth(),d.getDate());var w=x.getDay();x.setDate(x.getDate()+(w===0?-6:1-w));return x}
var S=null;
function inicial(){return {v:1,criado:Date.now(),log:{}}}
function load(){
try{var raw=localStorage.getItem(KEY);if(raw){var o=JSON.parse(raw);if(o&&typeof o==='object'&&o.log&&typeof o.log==='object'){S=o}}}catch(e){}
if(!S)S=inicial();
if(!S.log)S.log={};
if(!S.leitura)S.leitura={ano:2027,meta:6,livros:[]};
}
function save(){
try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){toast('Não consegui salvar 😕')}
autoBk();
}
function autoBk(){
try{
var arr=null;
try{var r=localStorage.getItem(AUTOKEY);if(r)arr=JSON.parse(r)}catch(e){}
if(!Array.isArray(arr))arr=[];
var d=hojeIso();var snap={dia:d,em:Date.now(),dados:S};
if(arr.length&&arr[0]&&arr[0].dia===d){arr[0]=snap}else{arr.unshift(snap)}
if(arr.length>3)arr.length=3;
try{localStorage.setItem(AUTOKEY,JSON.stringify(arr))}catch(e){}
}catch(e){}
}
function toast(msg){
var t=document.getElementById('toast');if(!t)return;
t.textContent=msg;t.className='toast on';
clearTimeout(toast._t);toast._t=setTimeout(function(){t.className='toast'},2200);
}
function marcados(day,aba){var l=S.log[day];return (l&&l[aba])?l[aba]:null}
function marcado(day,aba,id){var m=marcados(day,aba);return !!(m&&m[id])}
function nFeitos(day,aba){var m=marcados(day,aba);if(!m)return 0;var a=ROTINA[aba],c=0;for(var i=0;i<a.length;i++){if(m[a[i].id])c++}return c}
function completo(day,aba){return nFeitos(day,aba)>=ROTINA[aba].length}
function toggle(day,aba,id){
var l=S.log[day];if(!l){l={};S.log[day]=l}
if(!l[aba])l[aba]={};
if(l[aba][id]){delete l[aba][id]}else{l[aba][id]=1}
var vazioAba=true;for(var k in l[aba]){vazioAba=false;break}
if(vazioAba)delete l[aba];
var vazio=true;for(var k2 in l){vazio=false;break}
if(vazio)delete S.log[day];
save();
}
function contasSemana(ref){
var seg=segunda(ref);var mh=0,nh=0;
for(var i=0;i<7;i++){var k=iso(addDays(seg,i));if(completo(k,'manha'))mh++;if(completo(k,'noite'))nh++}
return {seg:seg,manha:mh,noite:nh};
}
function contasMes(ref){
var y=ref.getFullYear(),m=ref.getMonth();
var ult=new Date(y,m+1,0).getDate();var hj=hojeIso();
var man=0,noi=0,pman=0,pnoi=0;
for(var i=1;i<=ult;i++){
var k=iso(new Date(y,m,i));if(k>hj)break;
var cm=nFeitos(k,'manha'),cn=nFeitos(k,'noite');
if(cm>=ROTINA.manha.length){man++}else if(cm>0){pman++}
if(cn>=ROTINA.noite.length){noi++}else if(cn>0){pnoi++}
}
return {man:man,noi:noi,pman:pman,pnoi:pnoi};
}
function rotuloDia(k){
var hj=hojeIso();
if(k===hj)return 'Hoje';
if(k===iso(addDays(parseIso(hj),-1)))return 'Ontem';
var d=parseIso(k);
return d.getDate()+' de '+MESES[d.getMonth()];
}
function dotCls(n,tot){if(!n)return 'dot';return n>=tot?'dot full':'dot part'}
function weekStrip(sel){
var hj=hojeIso();var seg=segunda(parseIso(sel));var cells='';
for(var i=0;i<7;i++){
var dt=addDays(seg,i),k=iso(dt);
var dm=nFeitos(k,'manha'),dn=nFeitos(k,'noite');
cells+='<button class="wcell'+(k===sel?' sel':'')+(k>hj?' fut':'')+'" data-godia="'+k+'"><span class="wdl">'+WD[dt.getDay()]+'</span><span class="wdd">'+dt.getDate()+'</span><span class="'+dotCls(dm,ROTINA.manha.length)+'"></span><span class="'+dotCls(dn,ROTINA.noite.length)+'"></span></button>';
}
return '<div class="card wkcard"><div class="row"><b>Semana</b><span class="grow"></span><span class="mut small">seg a dom</span></div><div class="wk">'+cells+'</div><div class="legend"><span><i class="dot full"></i>completo</span><span><i class="dot part"></i>parcial</span><span><i class="dot"></i>sem registro</span></div></div>';
}
function vRotina(){
var k=dia,d=parseIso(k),hora=new Date().getHours();
var hj=hojeIso(),ont=iso(addDays(parseIso(hj),-1));
var arr=ROTINA[aba],f=nFeitos(k,aba),tot=arr.length,pct=Math.round(f*100/tot);
var s='';
s+='<div class="page">';
s+='<div class="hero"><span class="eyebrow">Skin care · rotina</span><h1>Rotina da pele</h1></div>';
s+='<div class="card datenav"><button class="navb" data-dia="-1" aria-label="Dia anterior">‹</button><div class="di"><b>'+rotuloDia(k)+'</b><span class="mut">'+DIAS[d.getDay()]+', '+d.getDate()+' de '+MESES[d.getMonth()]+'</span></div><button class="navb" data-dia="1" aria-label="Próximo dia"'+(k>=hj?' disabled':'')+'>›</button></div>';
if(k===hj&&hora<5){s+='<button class="hint" data-godia="'+ont+'">🌙 É madrugada. Se você acabou de fazer a rotina de antes de dormir, registre em <b>ontem</b>.</button>'}
else if(k===ont&&hora<5){s+='<button class="hint" data-godia="'+hj+'">Você está registrando em <b>ontem</b> (madrugada). Toque para usar hoje.</button>'}
s+='<div class="seg"><button data-aba="manha" class="'+(aba==='manha'?'on':'')+'">☀️ Manhã</button><button data-aba="noite" class="'+(aba==='noite'?'on':'')+'">🌙 Noite</button></div>';
s+='<div class="card prog"><div class="row"><b>'+f+' de '+tot+' passos</b><span class="grow"></span><span class="mut small">'+pct+'%</span></div><div class="bar"><i style="width:'+pct+'%"></i></div>'+(f>=tot?'<div class="donenote">Rotina da '+(aba==='manha'?'manhã':'noite')+' completa ✓</div>':'')+'</div>';
s+='<div class="steps">';
for(var i=0;i<arr.length;i++){
var p=arr[i],on=marcado(k,aba,p.id);
s+='<button class="step'+(on?' done':'')+'" data-tog="'+p.id+'"><span class="chk">'+(on?'✓':'')+'</span><span class="stx"><b>'+esc(p.n)+'</b><span class="sd">'+esc(p.d)+'</span></span></button>';
}
s+='</div>';
s+=weekStrip(k);
s+='</div>';
return s;
}
function vResumo(){
var hj=hojeIso(),hjD=parseIso(hj);
var cs=contasSemana(hjD);
var seg=cs.seg,dom=addDays(seg,6);
var range=(seg.getMonth()===dom.getMonth())?seg.getDate()+' a '+dom.getDate()+' de '+MESES[dom.getMonth()]:(seg.getDate()+' de '+MESES[seg.getMonth()]+' a '+dom.getDate()+' de '+MESES[dom.getMonth()]);
var tm=ROTINA.manha.length,tn=ROTINA.noite.length;
var rows='';
for(var i=0;i<7;i++){
var dt=addDays(seg,i),k=iso(dt);
var cm=nFeitos(k,'manha'),cn=nFeitos(k,'noite'),fut=k>hj;
var lm=fut?'—':(cm>=tm?'completa':(cm>0?cm+'/'+tm:'—'));
var ln=fut?'—':(cn>=tn?'completa':(cn>0?cn+'/'+tn:'—'));
rows+='<button class="drow'+(k===hj?' hj':'')+(fut?' fut':'')+'" data-godia="'+k+'"><span class="dname">'+WD[dt.getDay()]+' <b>'+dt.getDate()+'</b></span><span class="dbadge'+(cm>=tm?' on':'')+'">☀️ '+lm+'</span><span class="dbadge n'+(cn>=tn?' on':'')+'">🌙 '+ln+'</span></button>';
}
var pm=Math.round(cs.manha*100/7),pn=Math.round(cs.noite*100/7);
var mc=contasMes(hjD);
var mesTxt=MESES[hjD.getMonth()].charAt(0).toUpperCase()+MESES[hjD.getMonth()].slice(1);
var s='';
s+='<div class="page">';
s+='<div class="hero"><span class="eyebrow">Skin care · resumo</span><h1>Resumo da pele</h1></div>';
s+='<div class="card"><div class="row"><b>Sua semana</b><span class="grow"></span><span class="mut small">'+range+'</span></div><div class="mut small" style="margin-top:2px">Semana de segunda a domingo</div>';
s+='<div class="wbar"><div class="row"><span>☀️ Manhãs completas</span><span class="grow"></span><b>'+cs.manha+' de 7</b></div><div class="bar"><i style="width:'+pm+'%"></i></div></div>';
s+='<div class="wbar"><div class="row"><span>🌙 Noites completas</span><span class="grow"></span><b>'+cs.noite+' de 7</b></div><div class="bar"><i style="width:'+pn+'%"></i></div></div>';
s+='<div class="drows">'+rows+'</div></div>';
s+='<div class="card"><div class="row"><b>'+mesTxt+' de '+hjD.getFullYear()+'</b><span class="grow"></span><span class="mut small">no mês</span></div>';
s+='<div class="mstats"><div class="mstat"><span class="mico">☀️</span><b>'+mc.man+'</b><span class="mlbl">manhãs completas</span></div><div class="mstat"><span class="mico">🌙</span><b>'+mc.noi+'</b><span class="mlbl">noites completas</span></div></div>';
s+='<p class="mut small" style="margin:12px 0 0">'+(mc.pman||mc.pnoi?'Parciais no mês: '+mc.pman+' manhã(s) e '+mc.pnoi+' noite(s).':'Só conta a rotina completa do período.')+'</p></div>';
s+='</div>';
return s;
}
function vAjustes(){
var s='';
s+='<div class="page">';
s+='<div class="hero"><span class="eyebrow">Equilibrium</span><h1>Ajustes</h1></div>';
s+='<div class="card"><b>Backup</b><p class="mut small" style="margin:6px 0 12px">Seus registros ficam salvos só neste celular. Baixe uma cópia para guardar ou restaurar em outro aparelho.</p><div class="btns"><button class="btn" data-bk>Baixar backup</button><button class="btn line" data-bkin>Restaurar</button></div><input id="bkFile" type="file" accept=".json,application/json,text/plain" style="display:none"></div>';
s+='<div class="card"><b>Sobre</b><p class="mut small" style="margin:6px 0 0">Equilibrium · skin care e leitura · versão '+VER+'</p></div>';
s+='</div>';
return s;
}
function tabsArea(){
if(area==='leitura')return [['lresumo','📊','Resumo'],['livros','📚','Estante'],['sugestoes','✨','Sugestões']];
return [['resumo','📊','Resumo'],['rotina','🧴','Rotina']];
}
function vTabs(){
var it=tabsArea(),s='';
for(var i=0;i<it.length;i++){s+='<button data-tab="'+it[i][0]+'" class="'+(tab===it[i][0]?'on':'')+'"><span>'+it[i][1]+'</span><b>'+it[i][2]+'</b></button>';}
return s;
}
function vTopo(){
return '<div class="topwrap"><span class="brand">Equilibrium</span><div class="seg area"><button data-area="skin" class="'+(area==='skin'?'on':'')+'">🧴 Skin care</button><button data-area="leitura" class="'+(area==='leitura'?'on':'')+'">📚 Leitura</button></div><button class="gear'+(tab==='ajustes'?' on':'')+'" data-tab="ajustes" aria-label="Ajustes" title="Ajustes">⚙️</button></div>';
}
var aba='manha',dia=hojeIso(),area='skin',tab='resumo';
try{var av=localStorage.getItem('equilibrium_area');if(av==='leitura'||av==='skin')area=av}catch(e){}
if(area==='leitura')tab='lresumo';
function render(reset){
var v=document.getElementById('view');var t=document.getElementById('tabs');var tp=document.getElementById('top');
if(!v||!t)return;
if(tp)tp.innerHTML=vTopo();
var it=tabsArea(),ok=false;
for(var i=0;i<it.length;i++)if(it[i][0]===tab)ok=true;if(tab==='ajustes')ok=true;
if(!ok)tab=it[0][0];
t.innerHTML=vTabs();
if(document.body)document.body.setAttribute('data-page',area==='leitura'?'leitura':'skin');
v.innerHTML=(tab==='resumo'?vResumo():(tab==='ajustes'?vAjustes():(tab==='lresumo'&&window.LIVROS?window.LIVROS.viewResumo():(tab==='livros'&&window.LIVROS?window.LIVROS.view():(tab==='sugestoes'&&window.SUG?window.SUG.view():vRotina())))));
if(reset){try{window.scrollTo(0,0)}catch(e){}}
}
function baixarBk(){
var txt=JSON.stringify({app:'Equilibrium',tipo:'skin',versao:VER,em:new Date().toISOString(),dados:S},null,1);
var b=new Blob([txt],{type:'application/json'});
var u=URL.createObjectURL(b);
var a=document.createElement('a');a.href=u;a.download='equilibrium-skin-'+hojeIso()+'.json';
document.body.appendChild(a);a.click();
setTimeout(function(){try{URL.revokeObjectURL(u);a.parentNode.removeChild(a)}catch(e){}},1500);
toast('Backup baixado');
}
function restaurar(txt){
try{
var o=JSON.parse(txt);var d=(o&&o.dados)?o.dados:o;if(window.LIVROS&&window.LIVROS.fromLegacy&&window.LIVROS.fromLegacy(d))return;
if(!d||!d.log||typeof d.log!=='object')throw new Error('invalido');
S=d;if(!S.log)S.log={};if(!S.leitura)S.leitura={ano:2027,meta:6,livros:[]};save();render(true);toast('Backup restaurado');
}catch(e){toast('Arquivo inválido')}
}
function onClick(e){
var el=(e.target&&e.target.closest)?e.target.closest('[data-tab],[data-area],[data-dia],[data-aba],[data-tog],[data-godia],[data-bk],[data-bkin]'):null;
if(!el)return;
if(el.hasAttribute('data-tab')){tab=el.getAttribute('data-tab');render(true);return}
if(el.hasAttribute('data-area')){var na=el.getAttribute('data-area');if(na!==area){area=na;try{localStorage.setItem('equilibrium_area',area)}catch(e){};if(window.LIVROS&&window.LIVROS.reset)window.LIVROS.reset();tab=(area==='leitura'?'lresumo':'resumo');render(true)}return}
if(el.hasAttribute('data-aba')){aba=el.getAttribute('data-aba');render(false);return}
if(el.hasAttribute('data-tog')){toggle(dia,aba,el.getAttribute('data-tog'));render(false);return}
if(el.hasAttribute('data-godia')){var g=el.getAttribute('data-godia');if(g>hojeIso())return;dia=g;tab='rotina';render(true);return}
if(el.hasAttribute('data-dia')){if(el.disabled)return;var nk=iso(addDays(parseIso(dia),+el.getAttribute('data-dia')));if(nk>hojeIso())return;dia=nk;render(true);return}
if(el.hasAttribute('data-bk')){baixarBk();return}
if(el.hasAttribute('data-bkin')){var f=document.getElementById('bkFile');if(f){f.value='';f.click()}return}
}
function onChange(e){
if(e.target&&e.target.id==='bkFile'){
var f=e.target.files&&e.target.files[0];if(!f)return;
var rd=new FileReader();
rd.onload=function(){restaurar(String(rd.result||''))};
rd.readAsText(f);
}
}
window.EQ={s:function(){return S},save:save,render:render,toast:toast,esc:esc,hoje:hojeIso,parseIso:parseIso,iso:iso,addDays:addDays,ler:function(){if(!S.leitura)S.leitura={ano:2027,meta:6,livros:[]};return S.leitura}};
function init(){
var h=new Date().getHours();
aba=(h>=5&&h<12)?'manha':'noite';
dia=(h<5)?iso(addDays(new Date(),-1)):hojeIso();
}
load();init();
document.addEventListener('click',onClick);
document.addEventListener('change',onChange);
render(true);
})();