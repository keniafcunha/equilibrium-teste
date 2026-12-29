(function(){
'use strict';
var OL='https://covers.openlibrary.org/b/id/';
var CAP1='https://loja.intrinseca.com.br/media/catalog/product/cache/9be4a18bab28be23ebd5cc5c1d1fd2f3/9/7/9788551016428_main.jpg';
var CAP2='https://loja.intrinseca.com.br/media/catalog/product/cache/8567ccf46cd018fb9c5ffa55e4290c37/9/7/9786555607284_20230214113212.jpg';
var D=[
{sec:'Adaptações com data — de fim de abril em diante',it:[
{t:'Leitura de Verão',a:'Emily Henry',k:'Filme · cinema',d:'7 de maio de 2027',di:'2027-05-07',n:'Romance de verão, da autora de De férias com você.',c:9426296},
{t:'Patinando no Amor',a:'Lynn Painter',k:'Filme · cinema',d:'16 de julho de 2027',di:'2027-07-16',n:'Comédia romântica de namoro de mentira, no gelo.',c:CAP1},
{t:'Amanhã, amanhã e ainda outro amanhã',a:'Gabrielle Zevin',k:'Filme · cinema',d:'12 de novembro de 2027',di:'2027-11-12',n:'Drama de dois amigos que criam videogames juntos.',c:15777258}
]},
{sec:'Sem data fechada',it:[
{t:'Melhor do que nos Filmes',a:'Lynn Painter',k:'Filme · Netflix',d:'',di:'',n:'Previsto para 2027.',c:CAP2}
]},
{sec:'Para ler por gênero (fora das adaptações)',it:[
{t:'De Sangue e Cinzas',a:'Jennifer L. Armentrout',k:'Romantasia',d:'',di:'',n:'4,2 no Goodreads, cerca de 900 mil avaliações.',c:14105538},
{t:'Os Sete Maridos de Evelyn Hugo',a:'Taylor Jenkins Reid',k:'Romance · drama',d:'',di:'',n:'4,39 no Goodreads.',c:8354226},
{t:'Nunca Minta',a:'Freida McFadden',k:'Suspense',d:'',di:'',n:'Suspense leve, sem terror. Ainda sem adaptação.',c:13198561}
]},
{sec:'Hot (+18) — bem picante, com história',it:[
{t:'Corte de Espinhos e Rosas',a:'Sarah J. Maas',k:'Romantasia · vol. 1',d:'',di:'',n:'Comece por este (o vol. 2 é Corte de Névoa e Fúria). Esquenta ao longo da série.',c:15254465},
{t:'Twisted Love',a:'Ana Huang',k:'Romance hot',d:'',di:'',n:'Química forte e cenas quentes, com trama de vingança e o irmão do melhor amigo.',c:12940491},
{t:'Ugly Love',a:'Colleen Hoover',k:'Romance hot',d:'',di:'',n:'Da autora que você gosta: cenas quentes e uma história de dor e recomeço.',c:12856728}
]}
];
var FLAT=[];
function hojeIso(){var d=new Date();function p(n){return (n<10?'0':'')+n}return d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate())}
function br(d){if(!d)return '';var p=String(d).split('-');return p.length===3?p[2]+'/'+p[1]+'/'+p[0]:String(d)}
function cov(x){return (typeof x.c==='string')?x.c:(OL+x.c+'-L.jpg')}
function fallback(x){return (typeof x.c==='string')?'':x.c}
function leitura(){try{return window.EQ.ler()}catch(e){return {fila:[]}}}
function sug(){var l=leitura();if(!l.sug||typeof l.sug!=='object')l.sug={};if(!Array.isArray(l.sug.gostei))l.sug.gostei=[];return l.sug}
function push(){try{window.EQ.save()}catch(e){}try{window.EQ.render(false)}catch(e){}}
function inFila(t){var f=leitura().fila||[];for(var i=0;i<f.length;i++)if(String(f[i].titulo||'').toLowerCase()===String(t).toLowerCase())return true;return false}
function gostei(t){var g=sug().gostei;for(var i=0;i<g.length;i++)if(String(g[i].t||'').toLowerCase()===String(t).toLowerCase())return true;return false}
var CSS='.sugh{font-size:12px;font-weight:800;letter-spacing:.07em;text-transform:uppercase;opacity:.6;margin:18px 4px 8px}'
+'.sugc{display:flex;gap:12px;align-items:flex-start;padding:12px 14px;margin-bottom:10px}'
+'.sugci{width:76px;height:112px;object-fit:cover;border-radius:8px;flex:0 0 auto;background:#efe9e1;display:block}'
+'.sugb{display:flex;flex-direction:column;min-width:0;flex:1}'
+'.sugt{font-size:15px;line-height:1.25;font-weight:700}'
+'.suga{font-size:12.5px;opacity:.65;margin-top:1px}'
+'.sugk{font-size:11px;font-weight:700;padding:2px 8px;border-radius:99px;background:#efe9e1;color:#0f766e;align-self:flex-start;margin-top:6px}'
+'.sugd{font-size:12.5px;font-weight:700;color:#0f766e;margin-top:6px}'
+'.sugn{font-size:12.5px;opacity:.75;margin:6px 0 0;line-height:1.35}'
+'.sugrow{margin-top:8px;display:flex;flex-wrap:wrap;gap:8px;align-items:center}'
+'.sugadd{font-size:12.5px;font-weight:700;color:#0f766e;background:#ece5dc;border:0;border-radius:99px;padding:6px 12px}'
+'.sugtop{display:flex;justify-content:space-between;align-items:center;gap:8px;margin:2px 2px 10px}'
+'.sugem{font-size:12px;opacity:.65}'
+'.suggi{padding:12px 14px;margin-bottom:10px}'
+'.suggT{font-size:13.5px;font-weight:700}'
+'.suggli{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:5px 0;border-bottom:1px solid #efe9e1;font-size:13px}'
+'.suggli:last-child{border-bottom:0}'
+'.suggx{background:0;border:0;color:#b4453a;font-size:14px;font-weight:700;padding:2px 4px}'
+'.suggin{width:100%;box-sizing:border-box;padding:8px 11px;border:1px solid #e3dcd2;border-radius:10px;font-size:13.5px;background:#fff;margin-top:6px;color:inherit}';
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
function card(x){
var on=inFila(x.t),i=FLAT.push(x)-1,fb=fallback(x);
return '<div class="card sugc"><img class="sugci" loading="lazy" src="'+cov(x)+'" alt="Capa de '+esc(x.t)+'"'+(fb?' onerror="this.onerror=null;this.src=this.src.replace(\'-L.jpg\',\'-M.jpg\')"':'')+'><div class="sugb"><b class="sugt">'+esc(x.t)+'</b><span class="suga">'+esc(x.a)+'</span><span class="sugk">'+esc(x.k)+'</span>'+(x.d?'<span class="sugd">'+esc(x.d)+'</span>':'')+'<p class="sugn">'+esc(x.n)+'</p><div class="sugrow">'+(on?'<span class="flag ok">Na fila ✓</span>':'<button class="sugadd" data-sug="'+i+'">＋ Adicionar à fila</button>')+'</div></div></div>';
}
function blocoGosto(){
var g=sug().gostei,em=sug().em||'';
var s='<div class="card suggi">';
s+='<div class="suggT">💚 Livros que você já leu e gostou</div>';
s+='<p class="sugn">Me conte os livros que você gostou e eu uso essa lista para deixar as próximas sugestões mais parecidas com o seu gosto.</p>';
if(g.length){
for(var i=0;i<g.length;i++){
s+='<div class="suggli"><span>'+esc(g[i].t)+(g[i].a?' <span style="opacity:.6">· '+esc(g[i].a)+'</span>':'')+'</span><button class="suggx" data-sugdel="'+i+'" aria-label="Remover">✕</button></div>';
}
}
s+='<input id="sugGt" class="suggin" placeholder="Título do livro" autocomplete="off">';
s+='<input id="sugGa" class="suggin" placeholder="Autor (opcional)" autocomplete="off">';
s+='<div class="sugrow"><button class="sugadd" data-suggadd>＋ Adicionar livro</button><button class="sugadd" data-suggfrom>📚 Puxar os 4★ ou mais da minha Estante</button></div>';
s+='</div>';
return s;
}
function estante(){try{return leitura().livros||[]}catch(e){return []}}
function naEstante(t){var l=estante(),m=String(t||'').toLowerCase();for(var i=0;i<l.length;i++)if(String(l[i].titulo||'').toLowerCase()===m)return true;return false}
function notaAutor(a){var l=estante(),m=String(a||'').toLowerCase(),best=null;if(!m)return null;for(var i=0;i<l.length;i++){var b=l[i];if(String(b.autor||'').toLowerCase()===m){var n=Number(b.nota)||0;if(n>0&&(best===null||n>best))best=n}}return best}
function peso(x){var n=notaAutor(x.a);if(n===null)return 1;return n>=4?2:(n<=2?0:1)}
function ordens(lista){var o=[],i;for(i=0;i<lista.length;i++)if(!naEstante(lista[i].t))o.push(lista[i]);var ix=o.map(function(x,i){return i});ix.sort(function(a,b){return (peso(o[b])-peso(o[a]))||(a-b)});return ix.map(function(i){return o[i]})}
function view(){
FLAT=[];
var hj=hojeIso();
var s='<style>'+CSS+'</style><div class="page">';
s+='<div class="hero"><span class="eyebrow">Leitura · sugestões</span><h1>Sugestões de leitura</h1></div>';
s+='<div class="sugtop"><button class="sugadd" data-sugren>🔄 Renovar sugestões</button><span class="sugem">'+(sug().em?'Atualizada em '+br(sug().em):'')+'</span></div>';
s+='<p class="sugem" style="margin:0 2px 8px">As sugestões já olham a sua Estante e as notas: livro que você já tem não aparece, e autor que você deu 4★ ou mais vem primeiro.</p>';
for(var g=0;g<D.length;g++){
var G=D[g];
if(G.sec.indexOf('Adaptações')===0){
var fut=[];
for(var j=0;j<G.it.length;j++){var it=G.it[j];if((!it.di||it.di>=hj)&&!naEstante(it.t))fut.push(it)}
fut.sort(function(a,b){return String(a.di).localeCompare(String(b.di))});
if(fut.length){s+='<div class="sugh">'+esc(G.sec)+'</div>';for(var k=0;k<fut.length;k++)s+=card(fut[k]);}
continue;
}
var lis=ordens(G.it);if(lis.length){s+='<div class="sugh">'+esc(G.sec)+'</div>';
for(var i=0;i<lis.length;i++)s+=card(lis[i]);}
}
s+='</div>';
return s;
}
function add(t){
if(!window.EQ)return;
var x=FLAT[+t.getAttribute('data-sug')];if(!x)return;
var l=leitura();if(!Array.isArray(l.fila))l.fila=[];
if(inFila(x.t)){window.EQ.toast('Já está na fila');return}
l.fila.push({id:Math.random().toString(36).slice(2,7)+Date.now().toString(36).slice(-3),titulo:x.t,autor:x.a,capa:cov(x)});
window.EQ.save();window.EQ.render(false);window.EQ.toast('Na fila: '+x.t);
}
function addGostei(titulo,autor,quiet){
var tit=String(titulo||'').trim(),aut=String(autor||'').trim();
if(!tit)return false;
if(gostei(tit))return false;
sug().gostei.push({t:tit,a:aut});
return true;
}
function addLike(){
var i1=document.getElementById('sugGt'),i2=document.getElementById('sugGa');
var tit=i1?String(i1.value||'').trim():'',aut=i2?String(i2.value||'').trim():'';
if(!tit){if(window.EQ)window.EQ.toast('Escreva o título do livro');return}
if(gostei(tit)){if(window.EQ)window.EQ.toast('Esse já está na lista');return}
addGostei(tit,aut);push();if(window.EQ)window.EQ.toast('Guardado: '+tit);
}
function delLike(i){
var g=sug().gostei;var idx=+i;
if(idx<0||idx>=g.length)return;
var nome=g[idx].t;g.splice(idx,1);push();if(window.EQ)window.EQ.toast('Removido: '+nome);
}
function fromShelf(){
var l=leitura(),liv=l.livros||[],n=0;
for(var i=0;i<liv.length;i++){var b=liv[i];if((Number(b.estrelas)||0)>=4){if(addGostei(b.titulo||'',b.autor||''))n++}}
if(n){push();if(window.EQ)window.EQ.toast(n+' livro(s) adicionado(s)')}else{if(window.EQ)window.EQ.toast('Nenhum livro novo com 4★ ou mais')}
}
function renovar(){
sug().em=hojeIso();push();
if(window.EQ)window.EQ.toast('Sugestões renovadas');
}
document.addEventListener('click',function(e){
if(!e.target||!e.target.closest)return;
if(e.target.closest('[data-sugren]')){renovar();return}
if(e.target.closest('[data-suggadd]')){addLike();return}
var d=e.target.closest('[data-sugdel]');if(d){delLike(d.getAttribute('data-sugdel'));return}
if(e.target.closest('[data-suggfrom]')){fromShelf();return}
var t=e.target.closest('[data-sug]');if(t)add(t);
});
window.SUG={view:view};
})();
