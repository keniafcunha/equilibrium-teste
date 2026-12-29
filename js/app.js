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
function skipsOf(day,aba){var l=S.log[day];return (l&&l.sk&&l.sk[aba])?l.sk[aba]:null}
function pulado(day,aba,id){var m=skipsOf(day,aba);return !!(m&&m[id])}
function nPulados(day,aba){var m=skipsOf(day,aba);if(!m)return 0;var c=0;for(var k in m)c++;return c}
function toggleSkip(day,aba,id){
var l=S.log[day];if(!l){l={};S.log[day]=l}
if(!l.sk)l.sk={};
if(!l.sk[aba])l.sk[aba]={};
if(l.sk[aba][id]){delete l.sk[aba][id]}
else{l.sk[aba][id]=1;if(l[aba]&&l[aba][id]){delete l[aba][id];var va=true;for(var q in l[aba]){va=false;break}if(va)delete l[aba]}}
var v1=true;for(var k1 in l.sk[aba]){v1=false;break}if(v1)delete l.sk[aba];
var v2=true;for(var k2 in l.sk){v2=false;break}if(v2)delete l.sk;
var v3=true;for(var k3 in l){v3=false;break}if(v3)delete S.log[day];
save();
}
function completo(day,aba){return nFeitos(day,aba)+nPulados(day,aba)>=ROTINA[aba].length}
var MOT=['Sem tempo','Cansaço','Esquecimento','Pele sensível'];
var ndOpen=false,hAno=0,hMes=0;
function nd(day,aba){var l=S.log[day];return (l&&l.nd&&l.nd[aba])?l.nd[aba]:''}
function setNd(day,aba,mot){
var l=S.log[day];if(!l){l={};S.log[day]=l}
if(!l.nd)l.nd={};
if(mot){l.nd[aba]=mot}else{delete l.nd[aba]}
var vn=true;for(var k in l.nd){vn=false;break}
if(vn)delete l.nd;
var vz=true;for(var k2 in l){vz=false;break}
if(vz)delete S.log[day];
save();
}
function diaOk(k){return completo(k,'manha')&&completo(k,'noite')}
function streak(){
var hj=hojeIso(),d=parseIso(hj),n=0,i,k;
if(!diaOk(hj))d=addDays(d,-1);
for(i=0;i<3650;i++){k=iso(d);if(diaOk(k)){n++;d=addDays(d,-1)}else break}
return n;
}
function melhorStreak(){
var ks=Object.keys(S.log).sort(),best=0,cur=0,prev=null,i,k;
for(i=0;i<ks.length;i++){k=ks[i];if(!diaOk(k))continue;if(prev&&iso(addDays(parseIso(prev),1))===k)cur++;else cur=1;if(cur>best)best=cur;prev=k}
return best;
}
function blocoNaoDeu(k,aba){
var m=nd(k,aba),s='';
if(m){s+='<div class="card"><div class="row"><b>Hoje não deu</b><span class="grow"></span><button class="lnk" data-ndrm>desmarcar</button></div><div class="mut small" style="margin-top:4px">Motivo: '+esc(m)+'</div></div>';return s}
s+='<button class="lnk wide" data-ndtog>'+(ndOpen?'Escolha o motivo:':'🙅 Hoje não deu')+'</button>';
if(ndOpen){s+='<div class="ndchips">';for(var i=0;i<MOT.length;i++){s+='<button data-ndm="'+esc(MOT[i])+'">'+esc(MOT[i])+'</button>'}s+='</div>'}
return s;
}
function toggle(day,aba,id){
var l=S.log[day];if(!l){l={};S.log[day]=l}
if(!l[aba])l[aba]={};
if(l[aba][id]){delete l[aba][id]}else{l[aba][id]=1;if(l.sk&&l.sk[aba]){delete l.sk[aba][id];var s1=true;for(var s1k in l.sk[aba]){s1=false;break}if(s1)delete l.sk[aba];var s2=true;for(var s2k in l.sk){s2=false;break}if(s2)delete l.sk}}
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
var cm=nFeitos(k,'manha')+nPulados(k,'manha'),cn=nFeitos(k,'noite')+nPulados(k,'noite');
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
var dm=nFeitos(k,'manha')+nPulados(k,'manha'),dn=nFeitos(k,'noite')+nPulados(k,'noite');
cells+='<button class="wcell'+(k===sel?' sel':'')+(k>hj?' fut':'')+'" data-godia="'+k+'"><span class="wdl">'+WD[dt.getDay()]+'</span><span class="wdd">'+dt.getDate()+'</span><span class="'+dotCls(dm,ROTINA.manha.length)+'"></span><span class="'+dotCls(dn,ROTINA.noite.length)+'"></span></button>';
}
return '<div class="card wkcard"><div class="row"><b>Semana</b><span class="grow"></span><span class="mut small">seg a dom</span></div><div class="wk">'+cells+'</div><div class="legend"><span><i class="dot full"></i>completo</span><span><i class="dot part"></i>parcial</span><span><i class="dot"></i>sem registro</span></div></div>';
}
function vRotina(){
var k=dia,d=parseIso(k),hora=new Date().getHours();
var hj=hojeIso(),ont=iso(addDays(parseIso(hj),-1));
var arr=ROTINA[aba],f=nFeitos(k,aba),tot=arr.length,skn=nPulados(k,aba),pr=f+skn,pct=Math.round(pr*100/tot);
var s='';
s+='<div class="page">';
s+='<div class="hero"><span class="eyebrow">Skin care · rotina</span><h1>Rotina da pele</h1></div>';
s+='<div class="card datenav"><button class="navb" data-dia="-1" aria-label="Dia anterior">‹</button><div class="di"><b>'+rotuloDia(k)+'</b><span class="mut">'+DIAS[d.getDay()]+', '+d.getDate()+' de '+MESES[d.getMonth()]+'</span></div><button class="navb" data-dia="1" aria-label="Próximo dia"'+(k>=hj?' disabled':'')+'>›</button></div>';
if(k===hj&&hora<5){s+='<button class="hint" data-godia="'+ont+'">🌙 É madrugada. Se você acabou de fazer a rotina de antes de dormir, registre em <b>ontem</b>.</button>'}
else if(k===ont&&hora<5){s+='<button class="hint" data-godia="'+hj+'">Você está registrando em <b>ontem</b> (madrugada). Toque para usar hoje.</button>'}
s+='<div class="seg"><button data-aba="manha" class="'+(aba==='manha'?'on':'')+'">☀️ Manhã</button><button data-aba="noite" class="'+(aba==='noite'?'on':'')+'">🌙 Noite</button></div>';
s+='<div class="card prog"><div class="row"><b>'+pr+' de '+tot+' passos</b>'+(skn?'<span class="mut small">('+skn+' não feito'+(skn===1?'':'s')+')</span>':'')+'<span class="grow"></span><span class="mut small">'+pct+'%</span></div><div class="bar"><i style="width:'+pct+'%"></i></div>'+(pr>=tot?'<div class="donenote">Rotina da '+(aba==='manha'?'manhã':'noite')+' completa ✓'+(skn?' ('+skn+(skn===1?' passo não feito':' passos não feitos')+')':'')+'</div>':'')+'</div>';
s+=blocoNaoDeu(k,aba);
s+='<div class="steps">';
for(var i=0;i<arr.length;i++){
var p=arr[i],on=marcado(k,aba,p.id),sk=pulado(k,aba,p.id);
s+='<div class="step'+(on?' done':'')+(sk?' skip':'')+'"><button class="stepmain" data-tog="'+p.id+'"><span class="chk">'+(on?'✓':(sk?'–':''))+'</span><span class="stx"><b>'+esc(p.n)+'</b><span class="sd">'+esc(p.d)+'</span></span></button><button class="stepskip" data-skip="'+p.id+'">'+(sk?'não feito ✓':'não feito')+'</button></div>';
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
var cm=nFeitos(k,'manha')+nPulados(k,'manha'),cn=nFeitos(k,'noite')+nPulados(k,'noite'),fut=k>hj;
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
var stk=streak(),bstk=melhorStreak();
s+='<div class="card"><div class="row"><b>🔥 Sequência</b><span class="grow"></span><span class="mut small">dia completo = manhã e noite</span></div><div class="goalline"><b>'+stk+'</b><span>'+(stk===1?'dia seguido':'dias seguidos')+'</span></div><div class="mut small" style="margin-top:6px">Melhor sequência: '+bstk+' '+(bstk===1?'dia':'dias')+'</div></div>';
s+='<div class="card"><div class="row"><b>'+mesTxt+' de '+hjD.getFullYear()+'</b><span class="grow"></span><span class="mut small">no mês</span></div>';
s+='<div class="mstats"><div class="mstat"><span class="mico">☀️</span><b>'+mc.man+'</b><span class="mlbl">manhãs completas</span></div><div class="mstat"><span class="mico">🌙</span><b>'+mc.noi+'</b><span class="mlbl">noites completas</span></div></div>';
s+='<p class="mut small" style="margin:12px 0 0">'+(mc.pman||mc.pnoi?'Parciais no mês: '+mc.pman+' manhã(s) e '+mc.pnoi+' noite(s).':'Só conta a rotina completa do período.')+'</p></div>';
s+='</div>';
return s;
}
function vHistorico(){
var hj=hojeIso(),now=new Date();
if(!hAno){hAno=+hj.slice(0,4);hMes=+hj.slice(5,7)}
var first=new Date(hAno,hMes-1,1),last=new Date(hAno,hMes,0),nD=last.getDate();
var lead=(first.getDay()+6)%7,tm=ROTINA.manha.length,tn=ROTINA.noite.length;
var cells='',i,full=0,mh=0,nh=0,nn=0,pt=0;
for(i=0;i<lead;i++)cells+='<span class="hcel hblank"></span>';
for(i=1;i<=nD;i++){
var k=iso(new Date(hAno,hMes-1,i)),fut=k>hj;
var cm=nFeitos(k,'manha'),cn=nFeitos(k,'noite'),dn=nd(k,'manha')||nd(k,'noite');
var cls='hcel';
if(fut)cls+=' fut';
else if(cm>=tm&&cn>=tn){cls+=' full';full++}
else if(cm>0||cn>0){cls+=' part';pt++}
else if(dn){cls+=' nd';nn++}
if(!fut){if(cm>=tm)mh++;if(cn>=tn)nh++}
cells+='<button class="'+cls+'" data-godia="'+k+'"'+(fut?' disabled':'')+'>'+i+'</button>';
}
var mNome=MESES[hMes-1];mNome=mNome.charAt(0).toUpperCase()+mNome.slice(1);
var canNext=(hAno<now.getFullYear()||(hAno===now.getFullYear()&&hMes<now.getMonth()+1));
var s='<div class="page"><div class="hero"><span class="eyebrow">Skin care · histórico</span><h1>Histórico do mês</h1></div>';
s+='<div class="card"><div class="datenav"><button class="navb" data-hnav="-1" aria-label="Mês anterior">‹</button><div class="di"><b>'+mNome+' de '+hAno+'</b><span class="mut small">'+full+(full===1?' dia completo':' dias completos')+'</span></div><button class="navb" data-hnav="1" aria-label="Próximo mês"'+(canNext?'':' disabled')+'>›</button></div>';
var wd=['seg','ter','qua','qui','sex','sáb','dom'];s+='<div class="hwd">';for(i=0;i<7;i++)s+='<span>'+wd[i]+'</span>';s+='</div>';
s+='<div class="hgrid">'+cells+'</div>';
s+='<div class="legend"><span><i class="dot full"></i>completo</span><span><i class="dot part"></i>parcial</span><span><i class="dot"></i>sem registro</span></div>';
s+='<div class="kv"><div><b>'+mh+'</b><span>manhãs completas</span></div><div><b>'+nh+'</b><span>noites completas</span></div></div>';
s+='<p class="mut small" style="margin:12px 0 0">'+pt+' dia(s) parcial(is) · '+nn+' dia(s) marcado(s) como “não deu”. Toque em um dia para abrir a rotina.</p></div>';
s+='</div>';return s;
}
function fotos(){if(!S.fotos||typeof S.fotos!=='object')S.fotos={};return S.fotos}
function comprimirFoto(file,cb){
var rd=new FileReader();
rd.onload=function(){
var img=new Image();
img.onload=function(){
var mx=420,w=img.width,h=img.height;
if(w>h&&w>mx){h=Math.round(h*mx/w);w=mx}else if(h>=w&&h>mx){w=Math.round(w*mx/h);h=mx}
var cv=document.createElement('canvas');cv.width=w;cv.height=h;
cv.getContext('2d').drawImage(img,0,0,w,h);
try{cb(cv.toDataURL('image/jpeg',0.72))}catch(e){cb(null)}
};
img.onerror=function(){cb(null)};
img.src=String(rd.result||'');
};
rd.onerror=function(){cb(null)};
rd.readAsDataURL(file);
}
function vEvolucao(){
var hj=hojeIso(),hjD=parseIso(hj),seg=segunda(hjD);
var rows='',i;
for(i=0;i<8;i++){
var s0=addDays(seg,-7*i),e0=addDays(s0,6);
var cs=contasSemana(s0);
var lbl=s0.getDate()+' '+MESES[s0.getMonth()].slice(0,3)+(s0.getMonth()!==e0.getMonth()?' – '+e0.getDate()+' '+MESES[e0.getMonth()].slice(0,3):' – '+e0.getDate());
rows+='<div class="evw"><div class="row"><b>'+(i===0?'Esta semana':lbl)+'</b><span class="grow"></span><span class="mut small">'+(cs.manha+cs.noite)+' de 14</span></div><div class="evbar"><i style="width:'+Math.round(cs.manha*100/7)+'%"></i></div><div class="evbar n"><i style="width:'+Math.round(cs.noite*100/7)+'%"></i></div></div>';
}
var stk=streak(),bstk=melhorStreak();
var s='<div class="page"><div class="hero"><span class="eyebrow">Skin care · evolução</span><h1>Evolução semanal</h1></div>';
s+='<div class="card"><div class="row"><b>🔥 Sequência atual</b><span class="grow"></span></div><div class="goalline"><b>'+stk+'</b><span>'+(stk===1?'dia seguido':'dias seguidos')+'</span></div><div class="mut small">Melhor sequência: '+bstk+' '+(bstk===1?'dia':'dias')+' · dia completo = manhã e noite</div></div>';
s+='<div class="card"><div class="row"><b>Últimas 8 semanas</b><span class="grow"></span><span class="mut small">☀️ manhã · 🌙 noite</span></div>'+rows+'</div>';
var sab=iso(addDays(seg,5)),fs=fotos(),cur=fs[sab]||'',ehSab=(hj===sab),sabD=parseIso(sab);
var dtxt=sabD.getDate()+' de '+MESES[sabD.getMonth()];
s+='<div class="card"><div class="row"><b>📷 Foto da semana</b><span class="grow"></span><span class="mut small">sábado, '+dtxt+'</span></div>';
s+='<div class="mut small" style="margin:4px 0 10px">'+(ehSab?'Hoje é sábado — registre a foto da pele.':'O registro é no sábado; a foto que você colocar agora vale para sábado, '+dtxt+'.')+'</div>';
if(cur){s+='<img class="fotoprev" src="'+cur+'" alt="Foto da pele"><div class="btns" style="margin-top:10px;justify-content:center"><label class="btn line" for="skFoto">Trocar foto</label><button class="btn line" data-fotorm="'+sab+'">Remover</button></div>'}
else{s+='<label class="btn" for="skFoto">Escolher foto</label>'}
s+='<input id="skFoto" type="file" accept="image/*" capture="user" style="display:none"></div>';
var ks=Object.keys(fs).sort().reverse(),grid='',gi,kk,dk;
if(!ks.length)grid='<div class="mut small" style="margin-top:8px">Nenhuma foto registrada ainda.</div>';
else{grid='<div class="fotogrid">';for(gi=0;gi<ks.length;gi++){kk=ks[gi];dk=parseIso(kk);grid+='<div class="fotocell"><img src="'+fs[kk]+'" alt="Foto de '+kk+'"><span>sáb, '+dk.getDate()+' '+MESES[dk.getMonth()].slice(0,3)+'</span><button class="lnk" data-fotorm="'+kk+'">remover</button></div>'}grid+='</div>'}
s+='<div class="card"><div class="row"><b>Fotos por sábado</b><span class="grow"></span><span class="mut small">'+ks.length+'</span></div>'+grid+'</div>';
s+='</div>';return s;
}
function fmtQuando(iso){
var d=new Date(iso);if(!d||isNaN(d.getTime()))return '';
function p(n){return n<10?'0'+n:''+n}
return p(d.getDate())+'/'+p(d.getMonth()+1)+'/'+d.getFullYear()+' às '+p(d.getHours())+':'+p(d.getMinutes());
}
function vAjustes(){
var s='';
s+='<div class="page">';
s+='<div class="hero"><span class="eyebrow">Equilibrium</span><h1>Ajustes</h1></div>';
s+='<div class="card"><b>Backup</b><p class="mut small" style="margin:6px 0 12px">Seus registros ficam salvos só neste celular. Baixe uma cópia para guardar ou restaurar em outro aparelho.</p><div class="btns"><button class="btn" data-bk>Baixar backup</button><button class="btn line" data-bkin>Restaurar</button></div><div class="btns" style="margin-top:8px"><button class="btn line" data-bkcopy>Copiar backup</button><button class="btn line" data-bkpaste>Colar backup</button></div><input id="bkFile" type="file" style="display:none"><details class="bkalt" style="margin-top:12px"><summary class="mut small">O arquivo não aparece para escolher? Cole o texto do backup</summary><textarea id="bkTxt" rows="3" placeholder="Abra o arquivo de backup, copie todo o texto e cole aqui"></textarea><button class="btn line" data-bkgo>Restaurar do texto</button></details><div class=\"mut small\" style=\"margin-top:10px\">'+(S.restaurado?'Última restauração: '+fmtQuando(S.restaurado):'Nenhuma restauração realizada ainda')+'</div></div>';
s+='<div class="card"><b>Sobre</b><p class="mut small" style="margin:6px 0 0">Equilibrium · skin care e leitura · versão '+VER+'</p></div>';
s+='</div>';
return s;
}
function tabsArea(){
if(area==='leitura')return [['lresumo','📊','Resumo'],['livros','📚','Estante'],['sugestoes','✨','Sugestões']];
return [['resumo','📊','Resumo'],['rotina','🧴','Rotina'],['historico','🗓','Histórico'],['evolucao','📈','Evolução']];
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
var hv='';if(tab==='resumo')hv=vResumo();else if(tab==='ajustes')hv=vAjustes();else if(tab==='historico')hv=vHistorico();else if(tab==='evolucao')hv=vEvolucao();else if(tab==='lresumo'&&window.LIVROS)hv=window.LIVROS.viewResumo();else if(tab==='livros'&&window.LIVROS)hv=window.LIVROS.view();else if(tab==='sugestoes'&&window.SUG)hv=window.SUG.view();else hv=vRotina();
v.innerHTML=hv;
if(reset){try{window.scrollTo(0,0)}catch(e){}}
}
function bkTxt(){return JSON.stringify({app:'Equilibrium',tipo:'skin',versao:VER,em:new Date().toISOString(),dados:S},null,1)}
function baixarBk(){
var txt=bkTxt();
var b=new Blob([txt],{type:'text/plain;charset=utf-8'});
var u=URL.createObjectURL(b);
var a=document.createElement('a');a.href=u;a.download='equilibrium-backup-'+hojeIso()+'.txt';
document.body.appendChild(a);a.click();
setTimeout(function(){try{URL.revokeObjectURL(u);a.parentNode.removeChild(a)}catch(e){}},1500);
toast('Backup baixado');
}
function restaurar(txt){
try{
txt=String(txt||'').replace(/^\uFEFF/,'').trim();
var o=null;
try{o=JSON.parse(txt)}catch(e0){var ia=txt.indexOf('{'),ib=txt.lastIndexOf('}');if(ia>=0&&ib>ia)o=JSON.parse(txt.slice(ia,ib+1));else throw e0}
var d=(o&&o.dados)?o.dados:o;if(window.LIVROS&&window.LIVROS.fromLegacy&&window.LIVROS.fromLegacy(d))return;
if(!d||!d.log||typeof d.log!=='object')throw new Error('invalido');
S=d;if(!S.log)S.log={};if(!S.leitura)S.leitura={ano:2027,meta:6,livros:[]};S.restaurado=new Date().toISOString();save();render(true);toast('Backup restaurado em '+fmtQuando(S.restaurado));
}catch(e){toast('Arquivo inválido')}
}
function onClick(e){
var el=(e.target&&e.target.closest)?e.target.closest('[data-tab],[data-area],[data-dia],[data-aba],[data-tog],[data-godia],[data-bk],[data-bkin],[data-ndtog],[data-ndm],[data-ndrm],[data-hnav],[data-skip],[data-fotorm],[data-bkgo],[data-bkcopy],[data-bkpaste]'):null;
if(!el)return;
if(el.hasAttribute('data-tab')){tab=el.getAttribute('data-tab');ndOpen=false;render(true);return}
if(el.hasAttribute('data-area')){var na=el.getAttribute('data-area');if(na!==area){area=na;try{localStorage.setItem('equilibrium_area',area)}catch(e){};if(window.LIVROS&&window.LIVROS.reset)window.LIVROS.reset();tab=(area==='leitura'?'lresumo':'resumo');render(true)}return}
if(el.hasAttribute('data-aba')){aba=el.getAttribute('data-aba');ndOpen=false;render(false);return}
if(el.hasAttribute('data-tog')){toggle(dia,aba,el.getAttribute('data-tog'));render(false);return}
if(el.hasAttribute('data-skip')){toggleSkip(dia,aba,el.getAttribute('data-skip'));render(false);return}
if(el.hasAttribute('data-fotorm')){var fk=el.getAttribute('data-fotorm'),fs2=fotos();if(fs2[fk]){delete fs2[fk];save();toast('Foto removida');render(false)}return}
if(el.hasAttribute('data-ndtog')){ndOpen=!ndOpen;render(false);return}
if(el.hasAttribute('data-ndm')){setNd(dia,aba,el.getAttribute('data-ndm'));ndOpen=false;toast('Registrado: hoje não deu');render(false);return}
if(el.hasAttribute('data-ndrm')){setNd(dia,aba,'');toast('Desmarcado');render(false);return}
if(el.hasAttribute('data-hnav')){var dm=+el.getAttribute('data-hnav');if(el.disabled)return;var nd2=new Date(hAno,hMes-1+dm,1);if(iso(nd2)>hojeIso())return;hAno=nd2.getFullYear();hMes=nd2.getMonth()+1;render(false);return}
if(el.hasAttribute('data-godia')){var g=el.getAttribute('data-godia');if(g>hojeIso())return;dia=g;ndOpen=false;tab='rotina';render(true);return}
if(el.hasAttribute('data-dia')){if(el.disabled)return;var nk=iso(addDays(parseIso(dia),+el.getAttribute('data-dia')));if(nk>hojeIso())return;dia=nk;render(true);return}
if(el.hasAttribute('data-bk')){baixarBk();return}
if(el.hasAttribute('data-bkin')){var f=document.getElementById('bkFile');if(f){f.value='';f.click()}return}
if(el.hasAttribute('data-bkcopy')){var tk=bkTxt();if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(tk).then(function(){toast('Backup copiado')},function(){toast('Não consegui copiar')})}else{toast('Não consegui copiar')}return}
if(el.hasAttribute('data-bkpaste')){if(navigator.clipboard&&navigator.clipboard.readText){navigator.clipboard.readText().then(function(t){if(!t||!t.trim()){toast('A área de transferência está vazia');return}var tx=document.getElementById('bkTxt');if(tx)tx.value=t;restaurar(t)},function(){toast('Não consegui ler a área de transferência — cole no campo abaixo')})}else{toast('Cole o texto no campo abaixo')}return}
if(el.hasAttribute('data-bkgo')){var ta=document.getElementById('bkTxt');var tv=ta?ta.value:'';if(!tv||!tv.trim()){toast('Cole o texto do backup primeiro');return}restaurar(tv);return}
}
function onChange(e){
if(e.target&&e.target.id==='skFoto'){
var ff=e.target.files&&e.target.files[0];if(!ff)return;
comprimirFoto(ff,function(u){
if(!u){toast('Não consegui usar essa foto');return}
var fsx=fotos(),sk=iso(addDays(segunda(parseIso(hojeIso())),5));
fsx[sk]=u;save();render(false);toast('Foto salva');
});
return;
}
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