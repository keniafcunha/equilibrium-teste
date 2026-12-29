(function(){
'use strict';
function G(){return window.EQ}
var modo='lista',verId=null;
function L(){var l=G().ler();if(!Array.isArray(l.livros))l.livros=[];if(!Array.isArray(l.registros))l.registros=[];if(!Array.isArray(l.fila))l.fila=[];if(!l.ano)l.ano=2027;if(!l.meta)l.meta=6;return l}
function esc(s){return G().esc(s==null?'':String(s))}
function cov(b,sz){var s='cover'+(sz?' '+sz:'')+(b&&b.capa?' img':'');var st=(b&&b.capa)?' style="background-image:url('+b.capa+')"':'';var t=(b&&b.capa)?'':esc((String((b&&b.titulo)||'?')).slice(0,1).toUpperCase());return '<span class="'+s+'"'+st+'>'+t+'</span>'}
function acha(id){var a=L().livros;for(var i=0;i<a.length;i++)if(a[i].id===id)return a[i];return null}
function nid(){return Math.random().toString(36).slice(2,7)+Date.now().toString(36).slice(-3)}
function ppd(b){var p=+b.paginas||0;return p>0?Math.ceil(p/60):0}
function done(b){return !!b.nr||((+b.paginas>0)&&((+b.lidas||0)>=(+b.paginas||0)))}
function prog(b){var p=+b.paginas||0;if(b.nr&&!p)return 100;return p?Math.min(100,Math.round((+b.lidas||0)*100/p)):0}
function flag(b){
if(b.nr)return {c:'ok',t:'Já li ✓',d:'Não me recordo dos detalhes'};
if(done(b))return {c:'ok',t:'Concluído ✓',d:'Leitura terminada'};
var pp=ppd(b);if(!pp)return {c:'none',t:'Sem páginas',d:'Informe o total de páginas'};
if(!b.inicio)return {c:'none',t:'Sem início',d:'Defina a data de início'};
var hj=G().parseIso(G().hoje()),ini=G().parseIso(b.inicio),dias=Math.floor((hj-ini)/86400000)+1;if(dias<1)dias=1;
var esp=Math.min(+b.paginas||0,dias*pp),falta=esp-(+b.lidas||0),sobra=60-dias;
if(falta>0)return {c:'late',t:'Atrasado',d:'Faltam '+falta+' pág. para ficar em dia'+(sobra<0?' (passou dos 60 dias)':'')};
return {c:'ok',t:'Em dia ✓',d:'Meta de '+pp+' pág./dia'+(sobra>=0?' · '+sobra+' dias até 60':'')};
}
function lidosAno(){var l=L(),a=String(l.ano);return l.livros.filter(function(b){return done(b)&&((b.fim&&String(b.fim).slice(0,4)===a)||(!b.fim&&b.inicio&&String(b.inicio).slice(0,4)===a))}).length}
function estrelas(n){var s='';for(var i=1;i<=5;i++)s+='<button class="stbtn'+(i<=n?' on':'')+'" data-eqn="'+i+'">★</button>';return s}
function projLinha(n,ano){var a=+ano,ag=new Date();if(ag.getFullYear()!==a)return '';var dias=Math.max(1,Math.floor((ag-new Date(a,0,1))/86400000)+1),restam=Math.max(0,Math.ceil((new Date(a+1,0,1)-ag)/86400000));if(!n)return '<p class="proj">Quando terminar o primeiro livro, mostro aqui a projeção até dezembro.</p>';return '<p class="proj">No ritmo atual: ~'+Math.round(n/dias*(dias+restam))+' livros até dezembro.</p>'}
function normT(s){return String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim()}
function cardAnos(){
var l=L(),a=String(+l.ano||2027),m=dias(),i,k,mm=[0,0,0,0,0,0,0,0,0,0,0,0],mx=0;
for(k in m){if(k.slice(0,4)===a){var mo=+k.slice(5,7)-1;if(mo>=0&&mo<12){mm[mo]+=m[k];if(mm[mo]>mx)mx=mm[mo]}}}
var bars='';for(i=0;i<12;i++){var h=mx?Math.round(mm[i]*100/mx):0;bars+='<div class="mcol"><i class="mbar" style="height:'+Math.max(h,mm[i]?6:2)+'%" title="'+mm[i]+' pág."></i><span class="mlb">'+MN[i].charAt(0).toUpperCase()+MN[i].slice(1,3)+'</span></div>'}
var s='<h2 class="sec">📊 Páginas mês a mês</h2><div class="card"><div class="mut small">'+a+'</div><div class="mch">'+bars+'</div>';
var lvY={},pgY={},ys={};
l.livros.forEach(function(b){if(!done(b))return;var y=String(b.fim||b.inicio||'').slice(0,4);if(!y)return;lvY[y]=(lvY[y]||0)+1;ys[y]=1});
for(k in m){var y2=k.slice(0,4);pgY[y2]=(pgY[y2]||0)+m[k];ys[y2]=1}
var list=ys[a]?[a]:[];
if(list.length){s+='<div class="mut small" style="margin:12px 0 6px">Livros e páginas em '+esc(a)+'</div>';for(i=0;i<list.length;i++){var y=list[i];s+='<div class="yrow"><b>'+esc(y)+'</b><span>'+(lvY[y]||0)+(lvY[y]===1?' livro':' livros')+' · '+(pgY[y]||0)+' pág.</span></div>'}}
return s+'</div>'}
function vResumoLeitura(){
var l=L(),n=lidosAno(),m=+l.meta||6,pc=Math.min(100,Math.round(n*100/m)),pips='',i;
var tp=Math.max(m,Math.min(n,24));for(i=0;i<tp;i++)pips+='<span class="pip'+(i<n?' on':'')+'"></span>';
var s='<div class="page"><div class="hero"><span class="eyebrow">Leitura · resumo</span><h1>Resumo da leitura</h1></div>';
s+=citaDestaque();
s+='<div class="card"><div class="row"><b>🎯 Meta de '+l.ano+'</b><span class="grow"></span><button class="lnk" data-eqmeta>Ajustar</button></div>';
s+='<div class="goalline"><b>'+n+'</b><span>de '+m+' livros</span></div><div class="pips">'+pips+'</div><div class="bar"><i style="width:'+pc+'%"></i></div>';
s+='<p class="mut small" style="margin:10px 0 0">'+(n>=m?('Meta batida! 🎉'+(n>m?' · '+(n-m)+' acima da meta':'')):'Faltam '+(m-n)+' '+(m-n===1?'livro':'livros')+' em '+l.ano)+'</p>'+projLinha(n,l.ano)+'</div>';
s+=cardStreak();
var rk=l.livros.filter(function(b){return (+b.nota||0)>0}).slice().sort(function(a,b){return ((b.nota||0)-(a.nota||0))||((+b.paginas||0)-(+a.paginas||0))}).slice(0,3);
if(rk.length){s+='<h2 class="sec">🏆 Top 3</h2>';for(i=0;i<rk.length;i++){var b=rk[i];s+='<div class="rk"><span class="medal">'+['🥇','🥈','🥉'][i]+'</span>'+cov(b,'sm')+'<div class="grow"><b>'+esc(b.titulo)+'</b><div class="mut small">'+esc(b.autor||'sem autor')+'</div></div><span class="mini-st">'+(b.nota||0)+' ★</span></div>';}}
s+=cardStats()+cardAnos()+bCitas();return s+'</div>';}
var CSSL='.chips{display:flex;flex-wrap:wrap;gap:8px;margin:0 2px 10px}'
+'.chip{font-size:12.5px;font-weight:700;color:#0f766e;background:#ece5dc;border:0;border-radius:99px;padding:6px 12px}'
+'.chip.on{background:#0f766e;color:#fff}'
+'.mch{display:flex;align-items:flex-end;gap:3px;height:110px;margin-top:12px}'
+'.mcol{flex:1;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;height:100%;gap:5px}'
+'.mbar{width:100%;background:linear-gradient(#14b8a6,#0f766e);border-radius:4px;min-height:3px}'
+'.mlb{font-size:9px;opacity:.65;font-weight:600}'
+'.yrow{display:flex;justify-content:space-between;font-size:13px;padding:6px 0;border-bottom:1px solid #efe9e1}'
+'.yrow:last-child{border-bottom:0}'
+'.proj{font-size:12.5px;opacity:.7;margin:8px 0 0}';
var FIL='todos',NFIL=0;
function chip(attr,val,lab,on){return '<button class="chip'+(on?' on':'')+'" data-'+attr+'="'+val+'">'+lab+'</button>'}
function vLista(){
var l=L(),i;
var s='<style>'+CSSL+'</style><div class="page"><div class="hero"><span class="eyebrow">Leitura · estante</span><h1>Minha estante</h1></div>';
var ativos=l.livros.filter(function(b){return !done(b)}),atras=0;
for(i=0;i<ativos.length;i++)if(flag(ativos[i]).c==='late')atras++;
s+='<div class="row" style="margin:22px 4px 10px"><b>Minha estante</b><span class="grow"></span>'+(l.livros.length?'<span class="flag '+(atras?'late':'ok')+'">'+(atras?'Leitura atrasada':'Leitura em dia ✓')+'</span>':'')+'</div>';
s+='<div class="chips">'+chip('eqlf','todos','Todos',FIL==='todos')+chip('eqlf','lendo','Lendo',FIL==='lendo')+chip('eqlf','lidos','Já li',FIL==='lidos')+'</div>';
s+='<div class="chips">'+chip('eqnf','0','Todas as notas',NFIL===0)+chip('eqnf','4','4★ ou mais',NFIL===4)+chip('eqnf','5','5★',NFIL===5)+'</div>';
var lista=l.livros.filter(function(b){if(FIL==='lendo'&&done(b))return false;if(FIL==='lidos'&&!done(b))return false;if(NFIL&&(+b.nota||0)<NFIL)return false;return true});
if(!l.livros.length)s+='<div class="card mut small">Sua estante está vazia. Adicione o primeiro livro com páginas e sua avaliação.</div>';
else if(!lista.length)s+='<div class="card mut small">Nenhum livro neste filtro.</div>';
for(i=0;i<lista.length;i++){var k=lista[i],f=flag(k),pp=ppd(k);
s+='<button class="bk" data-livro="'+k.id+'">'+cov(k,'')+'<span class="bki"><b>'+esc(k.titulo)+'</b><span class="mut small">'+esc(k.autor||'sem autor')+'</span><span class="bar"><i style="width:'+prog(k)+'%"></i></span><span class="mut small">'+(k.nr?'já li · sem detalhes':(+k.lidas||0)+' de '+(+k.paginas||'?')+' pág.'+(pp&&!done(k)?' · '+pp+' pág./dia':''))+'</span><span class="flag '+f.c+'">'+f.t+'</span></span></button>';}
s+=bFila();
s+='<button class="lnk wide" data-novolivro>＋ Adicionar livro</button></div>';return s;
}
function campos(b){
var s='';
s+='<label class="field"><span>Título</span><input class="inp" id="lvTitulo" value="'+esc(b.titulo)+'"></label>';
s+='<label class="field" style="display:flex;gap:10px;align-items:center;cursor:pointer"><input type="checkbox" id="lvNR" data-eqnr style="width:20px;height:20px"'+(b.nr?' checked':'')+'><span style="flex:1">🤔 Não me recordo<br><span class="mut small">Livro que já li antes: não precisa de páginas nem datas</span></span></label>';
s+='<label class="field"><span>Autor</span><input class="inp" id="lvAutor" value="'+esc(b.autor)+'"></label>';
s+='<div class="field"><span>Capa do livro</span><div class="row">'+cov(b,'')+'<div class="grow"><input class="inp" id="lvCapaFile" type="file" accept="image/*"><button type="button" class="lnk" data-eqcovrm style="margin-top:6px">Remover capa</button><button type="button" class="lnk" data-eqfcov style="margin-top:6px;margin-left:10px">🔎 Buscar capa pelo título</button><div class="mut small" style="margin-top:4px">A imagem é ajustada e guardada no próprio app.</div></div></div><input type="hidden" id="lvCapa" value="'+esc(b.capa||'')+'"></div>';
s+='<div class="two nrpart"'+(b.nr?' style="display:none"':'')+'><label class="field"><span>Total de páginas</span><input class="inp" id="lvPaginas" type="number" inputmode="numeric" value="'+esc(b.paginas)+'"></label><label class="field"><span>Páginas lidas</span><input class="inp" id="lvLidas" type="number" inputmode="numeric" value="'+esc(b.lidas)+'"></label></div>';
s+='<div class="two nrpart"'+(b.nr?' style="display:none"':'')+'><label class="field"><span>Início</span><input class="inp" id="lvInicio" type="date" value="'+esc(b.inicio)+'"></label><label class="field"><span>Fim</span><input class="inp" id="lvFim" type="date" value="'+esc(b.fim)+'"></label></div>';
s+='<div class="field"><span>Estrelas</span><div class="starrow"><input type="hidden" id="lvNota" value="'+(+b.nota||0)+'">'+estrelas(+b.nota||0)+'</div></div>';
s+='<label class="field"><span>O que você escreveu sobre o livro</span><textarea class="inp" id="lvNotas">'+esc(b.notas)+'</textarea></label>';
s+='<div class="btns"><button class="btn" data-eqsav>Salvar</button><button class="btn line" data-voltar>Voltar</button></div>';
return s;
}
function vLivro(id){
var b=acha(id);if(!b){modo='lista';return vLista();}
var f=flag(b),pp=ppd(b),tot=+b.paginas||0,li=+b.lidas||0;
var s='<div class="page"><button class="back" data-voltar>‹ Estante</button><div class="hero"><span class="eyebrow">Leitura · livro</span></div>';
s+='<div class="card"><div class="row">'+cov(b,'big')+'<div class="grow"><b style="font-size:17px">'+esc(b.titulo)+'</b><div class="mut small">'+esc(b.autor||'sem autor')+'</div>'+(b.nota?'<div class="starrow"><span class="mini-st">'+b.nota+' ★</span></div>':'')+'</div></div>';
s+='<div class="bar" style="margin-top:12px"><i style="width:'+prog(b)+'%"></i></div><div class="mut small" style="margin-top:6px">'+(b.nr?'Já li antes · não me recordo dos detalhes':li+' de '+(tot||'?')+' páginas · '+prog(b)+'%')+'</div>';
s+='<div class="row" style="margin-top:10px"><span class="flag '+f.c+'">'+f.t+'</span><span class="grow"></span><span class="mut small" style="text-align:right">'+f.d+'</span></div>';
if(pp&&!done(b))s+='<div class="kv"><div><b>'+pp+'</b><span>páginas/dia</span></div><div><b>'+Math.max(0,tot-li)+'</b><span>páginas restantes</span></div><div><b>60</b><span>dias de meta</span></div></div><p class="mut small" style="margin:10px 0 0">Meta diária calculada para terminar o livro em até 60 dias.</p>';
s+='</div><div class="card">'+campos(b)+'</div><div class="card">'+bTrechos(b)+'</div></div>';return s;
}
function vNovo(){return '<div class="page"><button class="back" data-voltar>‹ Estante</button><div class="hero"><span class="eyebrow">Leitura · estante</span><h1>Novo livro</h1></div><div class="card">'+campos({nota:0})+'</div></div>';}
function dstr(d){var m=('0'+(d.getMonth()+1)).slice(-2),dd=('0'+d.getDate()).slice(-2);return d.getFullYear()+'-'+m+'-'+dd}
function hj(){return dstr(new Date())}
function dias(){var m={},r=L().registros;for(var i=0;i<r.length;i++){var d=r[i].d;if(!d)continue;m[d]=(m[d]||0)+(+r[i].p||0)}return m}
function seq(){var m=dias(),x=new Date();if(!(m[dstr(x)]>0))x.setDate(x.getDate()-1);var c=0;while(m[dstr(x)]>0){c++;x.setDate(x.getDate()-1)}return c}
var MN=['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];
function cardStreak(){var q=seq(),h=dias()[hj()]||0,s='<div class="card"><div class="row"><b>🔥 Dias seguidos lendo</b><span class="grow"></span><button class="lnk" data-eqd>＋ Páginas de hoje</button></div>';s+='<div class="goalline"><b>'+q+'</b><span>'+(q===1?'dia':'dias')+'</span></div>';s+='<p class="mut small" style="margin:6px 0 0">'+(h?'Hoje: '+h+' pág.':'Ainda sem registro hoje.')+'</p></div>';return s}
function cardStats(){var l=L(),a=String(l.ano),m=dias(),tot=0,mm={},i,k,nt=0;for(k in m)if(k.slice(0,4)===a){tot+=m[k];var mo=+k.slice(5,7)-1;mm[mo]=(mm[mo]||0)+m[k]}
var jan=new Date(+l.ano,0,1),ag=new Date(),sem='—';if(ag>=jan){var dd=Math.floor((ag-jan)/86400000)+1;sem=Math.round(tot/Math.max(1,Math.ceil(dd/7)))}
var best=0,bm='—';for(i=0;i<12;i++)if((mm[i]||0)>best){best=mm[i];bm=MN[i]}
var ns=0,c=0;l.livros.forEach(function(b){if((+b.nota||0)>0){ns+=+b.nota;c++}if(Array.isArray(b.trechos))nt+=b.trechos.length});
var s='<h2 class="sec">📊 Estatísticas de '+l.ano+'</h2><div class="card"><div class="kv"><div><b>'+lidosAno()+'/'+(+l.meta||6)+'</b><span>livros concluídos</span></div><div><b>'+tot+'</b><span>páginas registradas</span></div><div><b>'+(c?(Math.round(ns/c*10)/10)+' ★':'—')+'</b><span>nota média</span></div></div>';
s+='<div class="kv"><div><b>'+sem+'</b><span>pág./semana</span></div><div><b>'+bm+'</b><span>melhor mês</span></div><div><b>'+nt+'</b><span>trechos salvos</span></div></div></div>';return s}
function bTrechos(b){var tr=Array.isArray(b.trechos)?b.trechos:[],s='<b>✍️ Trechos e citações</b>',i;if(!tr.length)s+='<p class="mut small">Toque abaixo para guardar uma frase do livro.</p>';for(i=0;i<tr.length;i++){s+='<div class="qt"><span>“'+esc(tr[i].t)+'”</span>'+'<span class="mut small">'+(tr[i].cap?'cap. '+esc(tr[i].cap)+' · ':'')+(tr[i].p?'pág. '+esc(tr[i].p):'')+' · <button class="lnk" data-eqtrm="'+i+'">remover</button></span></div>'}
s+='<label class="field"><span>Novo trecho</span><textarea class="inp" id="lvTrecho" placeholder="Escreva a frase ou citação..."></textarea></label>';
s+='<label class="field"><span>Capítulo</span><input class="inp" id="lvTrechoCap" placeholder="capítulo (opcional)"></label>';
s+='<div class="row"><input class="inp" id="lvTrechoP" inputmode="numeric" placeholder="pág." style="max-width:100px"><span class="grow"></span><button class="lnk" data-eqtrs>Salvar trecho</button></div>';return s}
function citaDestaque(){var l=L(),best=null,bk=null;l.livros.forEach(function(b){(b.trechos||[]).forEach(function(t){if(!best||(+t.d||0)>(+best.d||0)){best=t;bk=b}})});if(!best)return '';return '<div class="qcard"><span class="qmark">“</span><div class="qtext">'+esc(best.t)+'</div><span class="qby">— '+esc(bk.titulo)+(best.cap?' · cap. '+esc(best.cap):'')+(best.p?' · pág. '+esc(best.p):'')+'</span></div>'}
function bCitas(){var l=L(),o=[],i;l.livros.forEach(function(b){(b.trechos||[]).forEach(function(t,ix){o.push({t:t,b:b,ix:ix})})});
o.sort(function(a,b){return (+b.t.d||0)-(+a.t.d||0)});
var s='<h2 class="sec">✍️ Citações</h2><div class="card">';
if(!o.length)s+='<p class="mut small">Guarde aqui as frases que marcaram você.</p>';
for(i=0;i<o.length;i++){var q=o[i];s+='<div class="qt"><span>“'+esc(q.t.t)+'”</span>'+'<span class="mut small">'+esc(q.b.titulo)+(q.t.cap?' · cap. '+esc(q.t.cap):'')+(q.t.p?' · pág. '+esc(q.t.p):'')+' · <button class="lnk" data-eqced="'+q.b.id+':'+q.ix+'">editar</button> · <button class="lnk" data-eqcrm="'+q.b.id+':'+q.ix+'">remover</button></span></div>'}
s+='<label class="field"><span>Citação</span><textarea class="inp" id="eqCitT" placeholder="Escreva a frase ou citação..."></textarea></label>';
s+='<label class="field"><span>Livro</span><select class="inp" id="eqCitL">';
for(i=0;i<l.livros.length;i++)s+='<option value="'+l.livros[i].id+'">'+esc(l.livros[i].titulo)+'</option>';
s+='</select></label>';
s+='<label class="field"><span>Capítulo</span><input class="inp" id="eqCitCap" placeholder="capítulo (opcional)"></label>';
s+='<div class="row"><input class="inp" id="eqCitP" inputmode="numeric" placeholder="pág." style="max-width:100px"><span class="grow"></span><button class="lnk" id="eqCitBtn" data-eqcadd>Salvar citação</button></div><input type="hidden" id="eqCitEd" value="">';
return s+'</div>'}
function bFila(){var l=L(),s='<h2 class="sec">📋 Quero ler</h2>',i;for(i=0;i<l.fila.length;i++){var f=l.fila[i];s+='<div class="rk">'+cov(f,'sm')+'<div class="grow"><b>'+esc(f.titulo)+'</b><div class="mut small">'+esc(f.autor||'sem autor')+'</div></div><button class="lnk" data-eqfgo="'+f.id+'">Começar</button><button class="lnk" data-eqfrm="'+f.id+'">×</button></div>'}
s+='<div class="card"><div class="two"><label class="field"><span>Título</span><input class="inp" id="eqFilT"></label><label class="field"><span>Autor</span><input class="inp" id="eqFilA"></label></div><button class="lnk wide" data-eqfadd>＋ Adicionar à fila</button></div>';return s}
function view(){if(modo==='livro'&&verId)return vLivro(verId);if(modo==='novo')return vNovo();return vLista();}
function val(id){var e=document.getElementById(id);return e?e.value:''}
function aplicar(b){
b.titulo=val('lvTitulo').trim()||'Sem título';b.autor=val('lvAutor').trim();
b.paginas=+val('lvPaginas')||0;b.lidas=+val('lvLidas')||0;b.inicio=val('lvInicio');b.fim=val('lvFim');
b.nota=+val('lvNota')||0;b.notas=val('lvNotas');b.capa=val('lvCapa')||'';
if(b.paginas&&b.lidas>b.paginas)b.lidas=b.paginas;var nrEl=document.getElementById('lvNR');b.nr=nrEl?!!nrEl.checked:!!b.nr;return b}
function salvar(){
var b=modo==='livro'?acha(verId):null;
if(!b){b={id:nid()};L().livros.unshift(b);}
aplicar(b);
G().save();modo='lista';verId=null;G().render(true);G().toast('Livro salvo');
}
function click(e){
var t=e.target&&e.target.closest?e.target.closest('[data-livro],[data-novolivro],[data-voltar],[data-eqsav],[data-eqn],[data-eqmeta],[data-eqcovrm],[data-eqnr],[data-eqfcov],[data-eqlf],[data-eqnf],[data-eqd],[data-eqtrs],[data-eqtrm],[data-eqfadd],[data-eqfgo],[data-eqfrm],[data-eqcadd],[data-eqcrm],[data-eqced]'):null;
if(!t||!window.EQ)return;
if(t.hasAttribute('data-eqn')){var v=+t.getAttribute('data-eqn'),h=document.getElementById('lvNota');if(h)h.value=v;var bs=t.parentNode.querySelectorAll('.stbtn');for(var i=0;i<bs.length;i++)bs[i].className='stbtn'+(i<v?' on':'');return;}
if(t.hasAttribute('data-livro')){verId=t.getAttribute('data-livro');modo='livro';G().render(true);return;}
if(t.hasAttribute('data-novolivro')){modo='novo';verId=null;G().render(true);return;}
if(t.hasAttribute('data-voltar')){modo='lista';verId=null;G().render(true);return;}
if(t.hasAttribute('data-eqcovrm')){var hc=document.getElementById('lvCapa');if(hc)hc.value='';var pv=document.querySelector('.page .cover');if(pv){pv.style.backgroundImage='none';pv.className='cover';var tf=document.getElementById('lvTitulo');pv.textContent=(tf&&tf.value?tf.value:'?').slice(0,1).toUpperCase()}return;}
if(t.hasAttribute('data-eqfcov')){var ft0=val('lvTitulo').trim();if(!ft0){G().toast('Escreva o título primeiro');return}var au0=val('lvAutor').trim(),nq0=normT(ft0);G().toast('Buscando a capa...');var baseC='https://openlibrary.org/search.json?limit=10&fields=cover_i,title,author_name&title='+encodeURIComponent(ft0)+(au0?'&author='+encodeURIComponent(au0):'');var escC=function(docs){var pick=null,loose=null,i2,dc,nt;for(i2=0;i2<docs.length;i2++){dc=docs[i2];if(!dc||!dc.cover_i||!dc.title)continue;nt=normT(dc.title);if(!(nt===nq0||nt.indexOf(nq0)===0||nq0.indexOf(nt)===0))continue;if(!au0||(dc.author_name||[]).join(' ').toLowerCase().indexOf(normT(au0).split(' ')[0])>=0){pick=dc;break}if(!loose)loose=dc}return pick||loose};var usarC=function(dc){var url='https://covers.openlibrary.org/b/id/'+dc.cover_i+'-L.jpg';var hc=document.getElementById('lvCapa');if(hc)hc.value=url;var pv=document.querySelector('.page .cover');if(pv){pv.className='cover img';pv.style.backgroundImage='url("'+url+'")';pv.textContent=''}var ai=document.getElementById('lvAutor');if(ai&&!ai.value.trim()&&dc.author_name&&dc.author_name[0])ai.value=dc.author_name[0];G().toast('Capa encontrada')};fetch(baseC+'&language=por').then(function(r){return r.json()}).then(function(d){var dc=escC(d.docs||[]);if(dc){usarC(dc);return null}return fetch(baseC).then(function(r){return r.json()}).then(function(d2){var d3=escC(d2.docs||[]);if(!d3){G().toast('Não achei uma capa em português com esse título');return}usarC(d3)})}).catch(function(){G().toast('Não deu para buscar a capa agora')});return;}
if(t.hasAttribute('data-eqlf')){FIL=t.getAttribute('data-eqlf')||'todos';G().render(false);return;}
if(t.hasAttribute('data-eqnf')){NFIL=+t.getAttribute('data-eqnf')||0;G().render(false);return;}
if(t.hasAttribute('data-eqnr')){var onr=t.checked,nrs=document.querySelectorAll('.nrpart');for(var zn=0;zn<nrs.length;zn++)nrs[zn].style.display=onr?'none':'';return;}
if(t.hasAttribute('data-eqsav')){salvar();return;}
if(t.hasAttribute('data-eqd')){var p=prompt('Quantas páginas você leu hoje?','10');p=+p||0;if(p>0){L().registros.push({d:hj(),p:p});G().save();G().render(false);G().toast('Registrado: '+p+' pág. hoje')}return;}
if(t.hasAttribute('data-eqtrs')){var b2=acha(verId);if(!b2)return;aplicar(b2);var tx=val('lvTrecho').trim();if(!tx){G().toast('Escreva o trecho');return}if(!Array.isArray(b2.trechos))b2.trechos=[];b2.trechos.unshift({t:tx,cap:val('lvTrechoCap').trim(),p:val('lvTrechoP').trim(),d:Date.now()});G().save();G().render(false);G().toast('Trecho salvo');return;}
if(t.hasAttribute('data-eqtrm')){var b3=acha(verId);if(!b3)return;b3.trechos.splice(+t.getAttribute('data-eqtrm'),1);G().save();G().render(false);return;}
if(t.hasAttribute('data-eqced')){var ep=t.getAttribute('data-eqced').split(':'),eb=acha(ep[0]);if(!eb||!Array.isArray(eb.trechos)||!eb.trechos[+ep[1]])return;var et=eb.trechos[+ep[1]],e1=document.getElementById('eqCitT'),e3=document.getElementById('eqCitP'),e4=document.getElementById('eqCitL'),e5=document.getElementById('eqCitEd'),e6=document.getElementById('eqCitBtn');if(e1)e1.value=et.t||'';if(e3)e3.value=et.p||'';if(e4)e4.value=eb.id;if(e5)e5.value=ep[0]+':'+ep[1];if(e6)e6.textContent='Salvar alterações';try{e1.scrollIntoView({behavior:'smooth',block:'center'})}catch(x){}return;}
if(t.hasAttribute('data-eqcadd')){var ct=val('eqCitT').trim();if(!ct){G().toast('Escreva a citação');return}var cb=acha(val('eqCitL'));if(!cb){G().toast('Adicione um livro na Estante primeiro');return}var ed=val('eqCitEd'),old=null;if(ed){var ee=ed.split(':'),ob=acha(ee[0]),oi=+ee[1];if(ob&&Array.isArray(ob.trechos)&&ob.trechos[oi]){old=ob.trechos[oi];if(ob===cb){ob.trechos[oi]={t:ct,cap:val('eqCitCap').trim(),p:val('eqCitP').trim(),d:old.d||Date.now()};G().save();G().render(false);G().toast('Citação atualizada');return}ob.trechos.splice(oi,1)}}if(!Array.isArray(cb.trechos))cb.trechos=[];cb.trechos.unshift({t:ct,cap:val('eqCitCap').trim(),p:val('eqCitP').trim(),d:old&&old.d?old.d:Date.now()});G().save();G().render(false);G().toast(ed?'Citação atualizada':'Citação salva');return;}
if(t.hasAttribute('data-eqcrm')){var pr=t.getAttribute('data-eqcrm').split(':'),rb=acha(pr[0]);if(!rb||!Array.isArray(rb.trechos))return;rb.trechos.splice(+pr[1],1);G().save();G().render(false);return;}
if(t.hasAttribute('data-eqfadd')){var ft=val('eqFilT').trim();if(!ft){G().toast('Escreva o título');return}L().fila.push({id:nid(),titulo:ft,autor:val('eqFilA').trim()});G().save();G().render(false);G().toast('Livro na fila');return;}
if(t.hasAttribute('data-eqfgo')){var lid=t.getAttribute('data-eqfgo'),fl=L().fila,i2=0;for(i2=0;i2<fl.length;i2++)if(fl[i2].id===lid)break;if(i2>=fl.length)return;var f2=fl.splice(i2,1)[0],nb={id:nid(),titulo:f2.titulo,autor:f2.autor||'',nota:0,capa:f2.capa||''};L().livros.unshift(nb);modo='livro';verId=nb.id;G().save();G().render(true);return;}
if(t.hasAttribute('data-eqfrm')){var lid2=t.getAttribute('data-eqfrm'),lf=L().fila;for(var i3=0;i3<lf.length;i3++)if(lf[i3].id===lid2){lf.splice(i3,1);break}G().save();G().render(false);return;}
if(t.hasAttribute('data-eqmeta')){var l=L(),m=prompt('Quantos livros na meta de '+l.ano+'?',l.meta);if(m&&+m>0)l.meta=Math.min(50,Math.round(+m));var a=prompt('Ano da meta:',l.ano);if(a&&+a>2000)l.ano=Math.round(+a);G().save();G().render(false);return;}
}
document.addEventListener('click',click);
document.addEventListener('change',function(e){
if(!e.target||e.target.id!=='lvCapaFile')return;
var f=e.target.files&&e.target.files[0];if(!f)return;
var rd=new FileReader();
rd.onload=function(){var im=new Image();im.onload=function(){var w=im.width||1,h=im.height||1,mx=320,r=Math.min(1,mx/Math.max(w,h));var c=document.createElement('canvas');c.width=Math.max(1,Math.round(w*r));c.height=Math.max(1,Math.round(h*r));c.getContext('2d').drawImage(im,0,0,c.width,c.height);var d='';try{d=c.toDataURL('image/jpeg',0.72)}catch(x){}if(!d)return;var hc=document.getElementById('lvCapa');if(hc)hc.value=d;var pv=document.getElementById('lvCovPrev');if(pv){pv.style.backgroundImage='url('+d+')';pv.className='cover img';pv.textContent=''}};im.src=String(rd.result||'')};
rd.readAsDataURL(f);
});
function fromLegacy(d){
if(!d||!d.ler||!Array.isArray(d.ler.livros))return false;
var l=L(),n=0;
d.ler.livros.forEach(function(o){var t=String(o.titulo||'').trim();if(!t)return;
for(var i=0;i<l.livros.length;i++)if(String(l.livros[i].titulo||'').toLowerCase()===t.toLowerCase())return;
l.livros.push({id:nid(),titulo:t,autor:o.autor||'',paginas:+o.paginas||0,lidas:+o.lidas||0,inicio:o.inicio||'',fim:o.fim||'',nota:+o.nota||0,notas:o.notas||o.anotacoes||o.obs||''});n++;});
G().save();G().render(true);G().toast(n?n+' livro(s) importado(s) do app antigo':'Nenhum livro novo no backup');return true;
}
window.LIVROS={view:view,viewResumo:vResumoLeitura,click:click,fromLegacy:fromLegacy,reset:function(){modo='lista';verId=null}};
})();