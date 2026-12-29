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
function cov(x){return (typeof x.c==='string')?x.c:(OL+x.c+'-L.jpg')}
function fallback(x){return (typeof x.c==='string')?'':x.c}
function leitura(){try{return window.EQ.ler()}catch(e){return {fila:[]}}}
function inFila(t){var f=leitura().fila||[];for(var i=0;i<f.length;i++)if(String(f[i].titulo||'').toLowerCase()===String(t).toLowerCase())return true;return false}
var CSS='.sugh{font-size:12px;font-weight:800;letter-spacing:.07em;text-transform:uppercase;opacity:.6;margin:18px 4px 8px}'
+'.sugc{display:flex;gap:12px;align-items:flex-start;padding:12px 14px;margin-bottom:10px}'
+'.sugci{width:76px;height:112px;object-fit:cover;border-radius:8px;flex:0 0 auto;background:#efe9e1;display:block}'
+'.sugb{display:flex;flex-direction:column;min-width:0;flex:1}'
+'.sugt{font-size:15px;line-height:1.25;font-weight:700}'
+'.suga{font-size:12.5px;opacity:.65;margin-top:1px}'
+'.sugk{font-size:11px;font-weight:700;padding:2px 8px;border-radius:99px;background:#efe9e1;color:#0f766e;align-self:flex-start;margin-top:6px}'
+'.sugd{font-size:12.5px;font-weight:700;color:#0f766e;margin-top:6px}'
+'.sugn{font-size:12.5px;opacity:.75;margin:6px 0 0;line-height:1.35}'
+'.sugrow{margin-top:8px;display:flex}'
+'.sugadd{font-size:12.5px;font-weight:700;color:#0f766e;background:#ece5dc;border:0;border-radius:99px;padding:6px 12px}'
+'.sugtop{display:flex;justify-content:flex-end;margin:2px 2px 4px}';
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
function card(x){
var on=inFila(x.t),i=FLAT.push(x)-1,fb=fallback(x);
return '<div class="card sugc"><img class="sugci" loading="lazy" src="'+cov(x)+'" alt="Capa de '+esc(x.t)+'"'+(fb?' onerror="this.onerror=null;this.src=this.src.replace(\'-L.jpg\',\'-M.jpg\')"':'')+'><div class="sugb"><b class="sugt">'+esc(x.t)+'</b><span class="suga">'+esc(x.a)+'</span><span class="sugk">'+esc(x.k)+'</span>'+(x.d?'<span class="sugd">'+esc(x.d)+'</span>':'')+'<p class="sugn">'+esc(x.n)+'</p><div class="sugrow">'+(on?'<span class="flag ok">Na fila ✓</span>':'<button class="sugadd" data-sug="'+i+'">＋ Adicionar à fila</button>')+'</div></div></div>';
}
function view(){
FLAT=[];
var hj=hojeIso();
var s='<style>'+CSS+'</style><div class="page">';
s+='<div class="hero"><span class="eyebrow">Leitura · sugestões</span><h1>Sugestões de leitura</h1></div>';
s+='<div class="sugtop"><button class="sugadd" data-sugren>🔄 Renovar sugestões</button></div>';
for(var g=0;g<D.length;g++){
var G=D[g],fut=[],pas=[];
if(G.sec.indexOf('Adaptações')===0){
for(var j=0;j<G.it.length;j++){var it=G.it[j];if(it.di&&it.di<hj)pas.push(it);else fut.push(it)}
fut.sort(function(a,b){return String(a.di).localeCompare(String(b.di))});
if(fut.length){s+='<div class="sugh">'+esc(G.sec)+'</div>';for(var k=0;k<fut.length;k++)s+=card(fut[k]);}
for(var m=0;m<G.it.length;m++){var x2=G.it[m];if(!x2.di)s+=card(x2);}
continue;
}
s+='<div class="sugh">'+esc(G.sec)+'</div>';
for(var i=0;i<G.it.length;i++)s+=card(G.it[i]);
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
function renovar(){
try{localStorage.setItem('equilibrium_sug_renov',new Date().toISOString())}catch(e){}
if(window.EQ){window.EQ.render(false);window.EQ.toast('Sugestões renovadas')}
}
document.addEventListener('click',function(e){
if(!e.target||!e.target.closest)return;
var r=e.target.closest('[data-sugren]');if(r){renovar();return}
var t=e.target.closest('[data-sug]');if(t)add(t);
});
window.SUG={view:view};
})();
