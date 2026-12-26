(function(){
  var KEY='equilibrium_v1';
  var MONTHS=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
  var WDL=['domingo','segunda-feira','terça-feira','quarta-feira','quinta-feira','sexta-feira','sábado'];
  var WDS=['dom','seg','ter','qua','qui','sex','sáb'];
  var TIPOS={
    hidratacao:{n:'Hidratação',e:'💧',bg:'#e0f2fe',b:'#bae6fd',d:'Repõe água e devolve maciez e movimento.'},
    nutricao:{n:'Nutrição',e:'🥑',bg:'#fef3c7',b:'#fde68a',d:'Óleos e máscaras nutritivas: brilho e maleabilidade.'},
    umectacao:{n:'Umectação',e:'🫒',bg:'#ecfccb',b:'#d9f99d',d:'Óleo puro no fio seco, antes do banho.'},
    restauracao:{n:'Restauração',e:'🛠️',bg:'#ede9fe',b:'#ddd6fe',d:'Queratina e máscara reconstrutora para fios fracos.'}
  };
  function pad(n){return (n<10?'0':'')+n}
  function iso(d){return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())}
  function parseIso(s){var p=String(s).split('-');return new Date(+p[0],(+p[1])-1,+p[2])}
  function hoje(){return iso(new Date())}
  function addDays(d,n){var x=new Date(d.getFullYear(),d.getMonth(),d.getDate());x.setDate(x.getDate()+n);return x}
  function novoId(){return Math.random().toString(36).slice(2,7)+Date.now().toString(36).slice(-3)}
  function inicial(){
    return {v:1,criado:Date.now(),
      skin:{
        manha:[{id:'m1',n:'Sabonete facial'},{id:'m2',n:'Tônico'},{id:'m3',n:'Sérum de vitamina C'},{id:'m4',n:'Hidratante'},{id:'m5',n:'Protetor solar'}],
        noite:[{id:'n1',n:'Limpeza / demaquilante'},{id:'n2',n:'Sabonete facial'},{id:'n3',n:'Sérum ou ativo noturno'},{id:'n4',n:'Hidratante noturno'}],
        log:{}
      },
      cap:{d1:2,d2:5,over:{},feito:{}},
      ler:{livros:[]}
    };
  }
  var state=null;
  try{var raw=localStorage.getItem(KEY);if(raw)state=JSON.parse(raw)}catch(e){state=null}
  if(!state||!state.skin||!state.cap||!state.ler){state=inicial()}
  if(!state.skin.log)state.skin.log={};
  if(!state.cap.over)state.cap.over={};
  if(!state.cap.feito)state.cap.feito={};
  if(!state.ler.livros)state.ler.livros=[];
  if(state.cap.d1==null)state.cap.d1=2;
  if(state.cap.d2==null)state.cap.d2=5;
  var BKA='equilibrium_bk_auto';
  function save(){
    var s=JSON.stringify(state);
    try{localStorage.setItem(KEY,s)}
    catch(e){
      try{localStorage.removeItem(BKA);localStorage.setItem(KEY,s)}
      catch(e2){if(window.UI)UI.toast('Sem espaço para salvar 😕 faça backup e apague capas grandes.');return false}
    }
    autoBk();
    return true;
  }
  function autoBk(){
    try{
      var arr=[];try{var r=localStorage.getItem(BKA);if(r)arr=JSON.parse(r)}catch(e){}
      if(!Array.isArray(arr))arr=[];
      var d=iso(new Date());
      var snap={dia:d,em:Date.now(),dados:state};
      if(arr.length&&arr[0]&&arr[0].dia===d){arr[0]=snap}else{arr.unshift(snap)}
      if(arr.length>3)arr.length=3;
      try{localStorage.setItem(BKA,JSON.stringify(arr))}catch(e){arr.length=1;try{localStorage.setItem(BKA,JSON.stringify(arr))}catch(e2){}}
    }catch(e){}
  }
  function autosList(){try{var a=JSON.parse(localStorage.getItem(BKA)||'[]');return a.map(function(x){return {em:x.em,dia:x.dia}})}catch(e){return []}}
  function restoreAuto(i){
    try{
      var a=JSON.parse(localStorage.getItem(BKA)||'[]');
      var s=a[i||0];if(!s||!s.dados)throw new Error('x');
      var d=s.dados;if(!d.skin||!d.ler)throw new Error('x');
      state=d;if(!state.cap)state.cap={d1:2,d2:5,over:{},feito:{}};
      if(!state.skin.log)state.skin.log={};if(!state.ler.livros)state.ler.livros=[];
      setTimeout(function(){try{save()}catch(e){}},0);return true;
    }catch(e){return false}
  }
  function seg(d){var x=new Date(d.getFullYear(),d.getMonth(),d.getDate());var w=x.getDay();x.setDate(x.getDate()+(w===0?-6:1-w));return x}
  function ancora(){return seg(new Date(state.criado||Date.now()))}
  var CICLO=['nutricao','restauracao','nutricao','umectacao'];
  function ciclo(d){var diff=Math.round((seg(d)-ancora())/604800000);return ((diff%4)+4)%4}
  function tipoDoDia(d){
    var s=iso(d);var ov=state.cap.over[s];
    if(ov){return ov==='off'?null:ov}
    var wd=d.getDay();
    if(wd===(+state.cap.d1))return 'hidratacao';
    if(wd===(+state.cap.d2))return CICLO[ciclo(d)];
    return null;
  }
  function exportTxt(){return JSON.stringify({app:'Equilibrium',versao:1,em:new Date().toISOString(),dados:state},null,1)}
  function importTxt(txt){
    var o=JSON.parse(txt);
    var d=(o&&o.dados)?o.dados:o;
    if(!d||!d.skin||!d.ler)throw new Error('arquivo inválido');
    state=d;
    if(!state.cap)state.cap={d1:2,d2:5,over:{},feito:{}};
    if(!state.skin.log)state.skin.log={};
    if(!state.ler.livros)state.ler.livros=[];
    save();return true;
  }
  autoBk();
  window.EQ={pages:{},KEY:KEY,MONTHS:MONTHS,WDL:WDL,WDS:WDS,TIPOS:TIPOS,CICLO:CICLO,
    state:state,save:save,iso:iso,parseIso:parseIso,hoje:hoje,addDays:addDays,novoId:novoId,
    seg:seg,tipoDoDia:tipoDoDia,ciclo:ciclo,inicial:inicial,exportTxt:exportTxt,importTxt:importTxt,
    setState:function(x){state=x},autos:autosList,restoreAuto:restoreAuto};
})();