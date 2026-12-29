(function(){
'use strict';
var OL='https://covers.openlibrary.org/b/id/';
var D=[
{sec:'Adaptações com data — de fim de abril em diante',it:[
{t:'Leitura de Verão',a:'Emily Henry',k:'Filme · cinema',d:'7 de maio de 2027',n:'Romance de verão, da autora de De férias com você.',c:9426296},
{t:'Patinando no Amor',a:'Lynn Painter',k:'Filme · cinema',d:'16 de julho de 2027',n:'Comédia romântica de namoro de mentira, no gelo.',c:15139935},
{t:'Amanhã, amanhã e ainda outro amanhã',a:'Gabrielle Zevin',k:'Filme · cinema',d:'12 de novembro de 2027',n:'Drama de dois amigos que criam videogames juntos.',c:15777258}
]},
{sec:'Sem data fechada',it:[
{t:'Melhor que os Filmes',a:'Lynn Painter',k:'Filme · Netflix',d:'',n:'Previsto para 2027.',c:11182600}
]},
{sec:'Para ler por gênero (fora das adaptações)',it:[
{t:'De Sangue e Cinzas',a:'Jennifer L. Armentrout',k:'Romantasia',d:'',n:'4,2 no Goodreads, cerca de 900 mil avaliações.',c:14105538},
{t:'Os Sete Maridos de Evelyn Hugo',a:'Taylor Jenkins Reid',k:'Romance · drama',d:'',n:'4,39 no Goodreads.',c:8354226},
{t:'Nunca Minta',a:'Freida McFadden',k:'Suspense',d:'',n:'Suspense leve, sem terror. Ainda sem adaptação.',c:13198561}
]},
{sec:'Hot (+18) — bem picante, com história',it:[
{t:'Corte de Espinhos e Rosas',a:'Sarah J. Maas',k:'Romantasia · vol. 1',d:'',n:'Comece por este (o vol. 2 é Corte de Névoa e Fúria). Esquenta ao longo da série.',c:15254465},
{t:'Twisted Love',a:'Ana Huang',k:'Romance hot',d:'',n:'Química forte e cenas quentes, com trama de vingança e o irmão do melhor amigo.',c:12940491},
{t:'Ugly Love',a:'Colleen Hoover',k:'Romance hot',d:'',n:'Da autora que você gosta: cenas quentes e uma história de dor e recomeço.',c:12856728}
]}
];
var FLAT=[];
function cov(x){return OL+x.c+'-L.jpg'}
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
+'.sugadd{font-size:12.5px;font-weight:700;color:#0f766e;background:#ece5dc;border:0;border-radius:99px;padding:6px 12px}';
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
function card(x){
var on=inFila(x.t),i=FLAT.push(x)-1;
return '<div class="card sugc"><img class="sugci" loading="lazy" src="'+cov(x)+'" alt="Capa de '+esc(x.t)+'" onerror="this.onerror=null;this.src=this.src.replace(\'-L.jpg\',\'-M.jpg\')"><div class="sugb"><b class="sugt">'+esc(x.t)+'</b><span class="suga">'+esc(x.a)+'</span><span class="sugk">'+esc(x.k)+'</span>'+(x.d?'<span class="sugd">'+esc(x.d)+'</span>':'')+'<p class="sugn">'+esc(x.n)+'</p><div class="sugrow">'+(on?'<span class="flag ok">Na fila ✓</span>':'<button class="sugadd" data-sug="'+i+'">＋ Adicionar à fila</button>')+'</div></div></div>';
}
function view(){
FLAT=[];
var s='<style>'+CSS+'</style><div class="page">';
s+='<div class="hero"><span class="eyebrow">Leitura · sugestões</span><h1>Sugestões de leitura</h1></div>';
s+='<p class="mut small" style="margin:0 4px 4px">Montadas em 29/12/2026 a partir do seu gosto: Colleen Hoover e Rebecca Yarros. Só estreias novas, depois de abril de 2027. Sem terror. Toque em “Adicionar à fila” para guardar em Estante › Quero ler.</p>';
for(var g=0;g<D.length;g++){
s+='<div class="sugh">'+esc(D[g].sec)+'</div>';
for(var i=0;i<D[g].it.length;i++)s+=card(D[g].it[i]);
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
document.addEventListener('click',function(e){
var t=e.target&&e.target.closest?e.target.closest('[data-sug]'):null;
if(t)add(t);
});
window.SUG={view:view};
})();
