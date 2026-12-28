(function(){
'use strict';
function G(){return window.EQ}
var modo='lista',verId=null;
function L(){var l=G().ler();if(!Array.isArray(l.livros))l.livros=[];if(!l.ano)l.ano=2027;if(!l.meta)l.meta=6;return l}
function esc(s){return G().esc(s==null?'':String(s))}
function cov(b,sz){var s='cover'+(sz?' '+sz:'')+(b&&b.capa?' img':'');var st=(b&&b.capa)?' style="background-image:url('+b.capa+')"':'';var t=(b&&b.capa)?'':esc((String((b&&b.titulo)||'?')).slice(0,1).toUpperCase());return '<span class="'+s+'"'+st+'>'+t+'</span>'}
function acha(id){var a=L().livros;for(var i=0;i<a.length;i++)if(a[i].id===id)return a[i];return null}
function nid(){return Math.random().toString(36).slice(2,7)+Date.now().toString(36).slice(-3)}
function ppd(b){var p=+b.paginas||0;return p>0?Math.ceil(p/60):0}
function done(b){return (+b.paginas>0)&&((+b.lidas||0)>=(+b.paginas||0))}
function prog(b){var p=+b.paginas||0;return p?Math.min(100,Math.round((+b.lidas||0)*100/p)):0}
function flag(b){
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
function vLista(){
var l=L(),n=lidosAno(),m=+l.meta||6,pc=Math.min(100,Math.round(n*100/m)),pips='',i;
for(i=0;i<m&&i<24;i++)pips+='<span class="pip'+(i<n?' on':'')+'"></span>';
var s='<div class="page"><div class="hero"><span class="eyebrow">Leitura · estante</span><h1>Minha estante</h1></div>';
s+='<div class="card"><div class="row"><b>🎯 Meta de '+l.ano+'</b><span class="grow"></span><button class="lnk" data-eqmeta>Ajustar</button></div>';
s+='<div class="goalline"><b>'+n+'</b><span>de '+m+' livros</span></div><div class="pips">'+pips+'</div><div class="bar"><i style="width:'+pc+'%"></i></div>';
s+='<p class="mut small" style="margin:10px 0 0">'+(n>=m?'Meta batida! 🎉':'Faltam '+(m-n)+' '+(m-n===1?'livro':'livros')+' em '+l.ano)+'</p></div>';
var rk=l.livros.filter(function(b){return (+b.nota||0)>0}).slice().sort(function(a,b){return ((b.nota||0)-(a.nota||0))||((+b.paginas||0)-(+a.paginas||0))}).slice(0,3);
if(rk.length){s+='<h2 class="sec">🏆 Top 3</h2>';for(i=0;i<rk.length;i++){var b=rk[i];s+='<div class="rk"><span class="medal">'+['🥇','🥈','🥉'][i]+'</span>'+cov(b,'sm')+'<div class="grow"><b>'+esc(b.titulo)+'</b><div class="mut small">'+esc(b.autor||'sem autor')+'</div></div><span class="mini-st">'+(b.nota||0)+' ★</span></div>';}}
var ativos=l.livros.filter(function(b){return !done(b)}),atras=0;
for(i=0;i<ativos.length;i++)if(flag(ativos[i]).c==='late')atras++;
s+='<div class="row" style="margin:22px 4px 10px"><b>Minha estante</b><span class="grow"></span>'+(l.livros.length?'<span class="flag '+(atras?'late':'ok')+'">'+(atras?'Leitura atrasada':'Leitura em dia ✓')+'</span>':'')+'</div>';
if(!l.livros.length)s+='<div class="card mut small">Sua estante está vazia. Adicione o primeiro livro com páginas e sua avaliação.</div>';
for(i=0;i<l.livros.length;i++){var k=l.livros[i],f=flag(k),pp=ppd(k);
s+='<button class="bk" data-livro="'+k.id+'">'+cov(k,'')+'<span class="bki"><b>'+esc(k.titulo)+'</b><span class="mut small">'+esc(k.autor||'sem autor')+'</span><span class="bar"><i style="width:'+prog(k)+'%"></i></span><span class="mut small">'+(+k.lidas||0)+' de '+(+k.paginas||'?')+' pág.'+(pp&&!done(k)?' · '+pp+' pág./dia':'')+'</span><span class="flag '+f.c+'">'+f.t+'</span></span></button>';}
s+='<button class="lnk wide" data-novolivro>＋ Adicionar livro</button></div>';return s;
}
function campos(b){
var s='';
s+='<label class="field"><span>Título</span><input class="inp" id="lvTitulo" value="'+esc(b.titulo)+'"></label>';
s+='<label class="field"><span>Autor</span><input class="inp" id="lvAutor" value="'+esc(b.autor)+'"></label>';
s+='<div class="field"><span>Capa do livro</span><div class="row">'+cov(b,'')+'<div class="grow"><input class="inp" id="lvCapaFile" type="file" accept="image/*"><button type="button" class="lnk" data-eqcovrm style="margin-top:6px">Remover capa</button><div class="mut small" style="margin-top:4px">A imagem é ajustada e guardada no próprio app.</div></div></div><input type="hidden" id="lvCapa" value="'+esc(b.capa||'')+'"></div>';
s+='<div class="two"><label class="field"><span>Total de páginas</span><input class="inp" id="lvPaginas" type="number" inputmode="numeric" value="'+esc(b.paginas)+'"></label><label class="field"><span>Páginas lidas</span><input class="inp" id="lvLidas" type="number" inputmode="numeric" value="'+esc(b.lidas)+'"></label></div>';
s+='<div class="two"><label class="field"><span>Início</span><input class="inp" id="lvInicio" type="date" value="'+esc(b.inicio)+'"></label><label class="field"><span>Fim</span><input class="inp" id="lvFim" type="date" value="'+esc(b.fim)+'"></label></div>';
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
s+='<div class="bar" style="margin-top:12px"><i style="width:'+prog(b)+'%"></i></div><div class="mut small" style="margin-top:6px">'+li+' de '+(tot||'?')+' páginas · '+prog(b)+'%</div>';
s+='<div class="row" style="margin-top:10px"><span class="flag '+f.c+'">'+f.t+'</span><span class="grow"></span><span class="mut small" style="text-align:right">'+f.d+'</span></div>';
if(pp&&!done(b))s+='<div class="kv"><div><b>'+pp+'</b><span>páginas/dia</span></div><div><b>'+Math.max(0,tot-li)+'</b><span>páginas restantes</span></div><div><b>60</b><span>dias de meta</span></div></div><p class="mut small" style="margin:10px 0 0">Meta diária calculada para terminar o livro em até 60 dias.</p>';
s+='</div><div class="card">'+campos(b)+'</div></div>';return s;
}
function vNovo(){return '<div class="page"><button class="back" data-voltar>‹ Estante</button><div class="hero"><span class="eyebrow">Leitura · estante</span><h1>Novo livro</h1></div><div class="card">'+campos({nota:0})+'</div></div>';}
function view(){if(modo==='livro'&&verId)return vLivro(verId);if(modo==='novo')return vNovo();return vLista();}
function val(id){var e=document.getElementById(id);return e?e.value:''}
function salvar(){
var b=modo==='livro'?acha(verId):null;
if(!b){b={id:nid()};L().livros.unshift(b);}
b.titulo=val('lvTitulo').trim()||'Sem título';b.autor=val('lvAutor').trim();
b.paginas=+val('lvPaginas')||0;b.lidas=+val('lvLidas')||0;b.inicio=val('lvInicio');b.fim=val('lvFim');
b.nota=+val('lvNota')||0;b.notas=val('lvNotas');b.capa=val('lvCapa')||'';
if(b.paginas&&b.lidas>b.paginas)b.lidas=b.paginas;
G().save();modo='lista';verId=null;G().render(true);G().toast('Livro salvo');
}
function click(e){
var t=e.target&&e.target.closest?e.target.closest('[data-livro],[data-novolivro],[data-voltar],[data-eqsav],[data-eqn],[data-eqmeta],[data-eqcovrm]'):null;
if(!t||!window.EQ)return;
if(t.hasAttribute('data-eqn')){var v=+t.getAttribute('data-eqn'),h=document.getElementById('lvNota');if(h)h.value=v;var bs=t.parentNode.querySelectorAll('.stbtn');for(var i=0;i<bs.length;i++)bs[i].className='stbtn'+(i<v?' on':'');return;}
if(t.hasAttribute('data-livro')){verId=t.getAttribute('data-livro');modo='livro';G().render(true);return;}
if(t.hasAttribute('data-novolivro')){modo='novo';verId=null;G().render(true);return;}
if(t.hasAttribute('data-voltar')){modo='lista';verId=null;G().render(true);return;}
if(t.hasAttribute('data-eqcovrm')){var hc=document.getElementById('lvCapa');if(hc)hc.value='';var pv=document.getElementById('lvCovPrev');if(pv){pv.style.backgroundImage='';pv.className='cover';var tf=document.getElementById('lvTitulo');pv.textContent=(tf&&tf.value?tf.value:'?').slice(0,1).toUpperCase()}return;}
if(t.hasAttribute('data-eqsav')){salvar();return;}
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
window.LIVROS={view:view,click:click,fromLegacy:fromLegacy,reset:function(){modo='lista';verId=null}};
})();