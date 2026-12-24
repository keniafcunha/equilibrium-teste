(function(){
  var EQ=window.EQ,UI=window.UI;
  var modo='lista',f=null,filtro='',ordem='rank',verId=null,dtNota=0;
  var ART='<svg class="art" viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"><path d="M16 36c16-7 30-6 44 5 14-11 28-12 44-5v54c-16-7-30-6-44 5-14-11-28-12-44-5z"/><path d="M60 41v54"/><path d="M28 52c6-2 12-2 20 2"/><path d="M72 54c8-4 14-4 20-2"/></svg>';
  function livros(){return EQ.state.ler.livros}
  function acha(id){var a=livros();for(var i=0;i<a.length;i++)if(a[i].id===id)return a[i];return null}
  function prog(b){var p=+b.paginas||0;var l=+b.lidas||0;if(!p)return 0;return Math.min(100,Math.round(l*100/p))}
  function fmt(d){if(!d)return '';var p=String(d).split('-');return p.length===3?(p[2]+'/'+p[1]+'/'+p[0].slice(2)):d}
  function anoAtual(){var d=new Date();return String(d.getMonth()===11?d.getFullYear()+1:d.getFullYear())}
  function meta(){var m=+EQ.state.ler.meta;return m>0?m:12}
  function lidosEm(a){return livros().filter(function(b){return b.fim&&String(b.fim).slice(0,4)===a}).length}
  function lidosNoAno(){return lidosEm(anoAtual())}
  function goalHtml(){
    var m=meta(),n=lidosNoAno(),a=anoAtual();
    var pc=Math.min(100,Math.round(n*100/m));
    var pips='';
    if(m<=24){for(var i=0;i<m;i++)pips+='<div class="gpip'+(i<n?' on':'')+'"></div>'}
    var h='<h2 class="sec" style="margin-top:4px">🎯 Meta de '+a+'</h2><div class="card goal">';
    h+='<div class="row"><div class="sp"><div class="goaln">'+n+'<small>/'+m+'</small></div><div class="tiny mut">livros com data de fim em '+a+'</div></div><div class="tiny mut" style="text-align:right;font-weight:800">'+pc+'%</div></div>';
    if(pips)h+='<div class="gpips">'+pips+'</div>';
    else h+='<div class="bar" style="margin:14px 0"><i style="width:'+pc+'%"></i></div>';
    h+='<div class="tiny mut" style="margin-top:6px">'+(n>=m?'Meta batida! 🎉':'Faltam '+(m-n)+' '+(m-n===1?'livro':'livros')+' em '+a)+'</div>'+(String(new Date().getFullYear())!==a&&lidosEm(String(new Date().getFullYear()))?'<div class="tiny mut" style="margin-top:4px">Em '+new Date().getFullYear()+': '+lidosEm(String(new Date().getFullYear()))+' com data de fim</div>':'')+'</div>';
    return h;
  }
  function cover(b,cls){
    var cl='cover'+(cls?' '+cls:'');
    if(b.capa)return '<img class="'+cl+'" src="'+b.capa+'" alt="">';
    return '<div class="'+cl+' ph">'+UI.esc((b.titulo||'?').slice(0,1).toUpperCase())+'</div>';
  }
  function render(){return modo==='form'?formHtml():listaHtml()}
  function listaHtml(){
    var L=livros();
    var lidos=L.filter(function(b){return (+b.paginas>0)&&((+b.lidas||0)>=(+b.paginas||0))}).length;
    var h='<div class="phead"><span class="badge">📚</span><span class="eyebrow">Leitura</span><h1>Minha estante</h1><p class="sub">'+L.length+' livro'+(L.length===1?'':'s')+' · '+lidos+' concluído'+(lidos===1?'':'s')+'</p>'+ART+'</div>';
    h+='<div class="page">'+goalHtml();
    if(!L.length){
      h+='<div class="card empty"><div style="font-size:34px">📚</div><b>Sua estante está vazia</b><p class="tiny">Adicione o primeiro livro com capa, páginas e sua avaliação.</p><button class="btn" data-novo>+ Adicionar livro</button></div>';
      return h+'</div>';
    }
    var rank=L.filter(function(b){return (+b.nota||0)>0}).slice().sort(function(a,b){return (b.nota-a.nota)||((+b.paginas||0)-(+a.paginas||0))}).slice(0,3);
    if(rank.length){
      h+='<h2 class="sec">🏆 Ranking das melhores leituras</h2>';
      rank.forEach(function(b,i){
        h+='<div class="rk" data-ver="'+b.id+'"><span class="medal">'+['🥇','🥈','🥉'][i]+'</span>'+cover(b,'sm')+'<div class="sp"><b>'+UI.esc(b.titulo)+'</b><div class="tiny mut">'+UI.esc(b.autor||'sem autor')+'</div>'+UI.starsMini(b.nota)+'</div></div>';
      });
    }
    var aut=[];L.forEach(function(b){if(b.autor&&aut.indexOf(b.autor)<0)aut.push(b.autor)});aut.sort();
    if(aut.length>1){
      h+='<h2 class="sec">👤 Filtrar por autor</h2><div class="chips"><button class="chip'+(filtro?'':' on')+'" data-fil="">Todos</button>';
      aut.forEach(function(a){h+='<button class="chip'+(filtro===a?' on':'')+'" data-fil="'+UI.esc(a)+'">'+UI.esc(a)+'</button>'});
      h+='</div>';
    }
    h+='<h2 class="sec">Ordenar</h2><div class="seg"><button data-ord="rank" class="'+(ordem==='rank'?'on':'')+'">★ Melhor nota</button><button data-ord="rec" class="'+(ordem==='rec'?'on':'')+'">🕒 Recentes</button></div>';
    var arr=L.slice();
    if(filtro)arr=arr.filter(function(b){return b.autor===filtro});
    if(ordem==='rank')arr.sort(function(a,b){return (b.nota||0)-(a.nota||0)});
    else arr.sort(function(a,b){return (b.criado||0)-(a.criado||0)});
    arr.forEach(function(b){
      var p=prog(b);
      h+='<div class="bk" data-ver="'+b.id+'">'+cover(b);
      h+='<div class="sp"><b>'+UI.esc(b.titulo)+'</b><div class="tiny mut">'+UI.esc(b.autor||'sem autor')+'</div>';
      h+='<div class="bar" style="margin:9px 0 5px"><i style="width:'+p+'%"></i></div>';
      h+='<div class="tiny mut">'+(+b.lidas||0)+' de '+(+b.paginas||0)+' páginas · '+p+'%</div>';
      if(b.ini||b.fim)h+='<div class="tiny mut">'+[b.ini?'📖 '+fmt(b.ini):'',b.fim?'✅ '+fmt(b.fim):''].filter(Boolean).join(' · ')+'</div>';
      h+=UI.starsMini(b.nota)+'</div></div>';
    });
    h+='<button class="btn wide" data-novo style="margin-top:14px">+ Adicionar livro</button>';
    h+='</div><button class="fab" data-novo aria-label="Adicionar livro">+</button>';
    return h;
  }
  function formHtml(){
    var autos=[];livros().forEach(function(b){if(b.autor&&autos.indexOf(b.autor)<0)autos.push(b.autor)});
    var h='<div class="phead"><span class="badge">📚</span><span class="eyebrow">Leitura</span><h1>'+(f.id?'Editar livro':'Novo livro')+'</h1><p class="sub">Capa, páginas e o que achou.</p>'+ART+'</div>';
    h+='<div class="page">';
    h+='<div class="capa-sel">'+cover({capa:f.capa,titulo:f.titulo})+'<div class="col"><label class="btn line sm">🖼️ '+(f.capa?'Trocar capa':'Escolher capa')+'<input type="file" id="lfCapa" accept="image/*" hidden></label>'+(f.capa?'<button class="btn line sm" data-semcapa style="margin-top:8px">Remover capa</button>':'')+'</div></div>';
    h+='<label class="field"><span>Título</span><input class="inp" id="fTit" value="'+UI.esc(f.titulo)+'" placeholder="Nome do livro"></label>';
    h+='<label class="field"><span>Autor</span><input class="inp" id="fAut" list="autos" value="'+UI.esc(f.autor)+'" placeholder="Quem escreveu"><datalist id="autos">'+autos.map(function(a){return '<option value="'+UI.esc(a)+'"></option>'}).join('')+'</datalist></label>';
    h+='<div class="row"><label class="field sp"><span>Total de páginas</span><input class="inp" type="number" inputmode="numeric" id="fPag" value="'+UI.esc(f.paginas)+'" placeholder="300"></label><label class="field sp"><span>Páginas lidas</span><input class="inp" type="number" inputmode="numeric" id="fLid" value="'+UI.esc(f.lidas)+'" placeholder="0"></label></div>';
    h+='<div class="row"><label class="field sp"><span>Início da leitura</span><input class="inp" type="date" id="fIni" value="'+UI.esc(f.ini||'')+'"></label><label class="field sp"><span>Fim da leitura</span><input class="inp" type="date" id="fFim" value="'+UI.esc(f.fim||'')+'"></label></div>';
    h+='<p class="tiny mut" style="margin:-6px 4px 14px">A data de fim é o que conta na meta de leitura do ano.</p>';
    h+='<div class="field"><span>Avaliação</span><div class="stars">'+UI.stars(f.nota,'data-fstar')+'</div></div>';
    h+='<label class="field"><span>O que achei</span><textarea class="inp" id="fRes" placeholder="Sua opinião, personagens, final...">'+UI.esc(f.resenha)+'</textarea></label>';
    h+='<button class="btn wide" data-salvar>💾 Salvar livro</button>';
    h+='<button class="btn line wide" data-cancelar style="margin-top:10px">Cancelar</button>';
    if(f.id)h+='<button class="btn line wide" data-apagar style="margin-top:10px;color:#b91c1c">Apagar livro</button>';
    return h+'</div>';
  }
  function abrirForm(id){
    var b=id?acha(id):null;
    f=b?{id:b.id,titulo:b.titulo||'',autor:b.autor||'',paginas:b.paginas||'',lidas:b.lidas||0,nota:b.nota||0,resenha:b.resenha||'',capa:b.capa||'',ini:b.ini||'',fim:b.fim||''}:{id:null,titulo:'',autor:'',paginas:'',lidas:'',nota:0,resenha:'',capa:'',ini:'',fim:''};
    modo='form';EQ.draw();
  }
  function comprimir(file,cb){
    var fr=new FileReader();
    fr.onload=function(e){var img=new Image();img.onload=function(){
      var r=Math.min(420/img.width,630/img.height,1);
      var c=document.createElement('canvas');c.width=Math.round(img.width*r);c.height=Math.round(img.height*r);
      c.getContext('2d').drawImage(img,0,0,c.width,c.height);
      cb(c.toDataURL('image/jpeg',0.72));
    };img.src=e.target.result};
    fr.readAsDataURL(file);
  }
  function salvar(){
    var t=(f.titulo||'').trim();
    if(!t){UI.toast('Escreva o título do livro');return}
    var L=livros();
    if(f.ini&&f.fim&&f.fim<f.ini){UI.toast('A data de fim não pode ser antes do início');return}
    var obj={id:f.id||EQ.novoId(),titulo:t,autor:(f.autor||'').trim(),paginas:+f.paginas||0,lidas:+f.lidas||0,nota:+f.nota||0,resenha:f.resenha||'',capa:f.capa||'',ini:f.ini||'',fim:f.fim||''};
    if(obj.paginas&&obj.lidas>=obj.paginas&&!obj.fim)obj.fim=EQ.iso(new Date());
    if(obj.paginas&&obj.lidas>obj.paginas)obj.lidas=obj.paginas;
    if(f.id){for(var i=0;i<L.length;i++)if(L[i].id===f.id){obj.criado=L[i].criado||Date.now();L[i]=obj;break}}
    else{obj.criado=Date.now();L.push(obj)}
    EQ.save();modo='lista';f=null;EQ.draw();UI.toast('Livro salvo ✨');
  }
  function ver(id){
    var b=acha(id);if(!b)return;
    verId=id;dtNota=+b.nota||0;
    var p=prog(b);
    var h='<div class="dt">'+cover(b,'big')+'<div class="sp"><h3>'+UI.esc(b.titulo)+'</h3><div class="tiny mut">'+UI.esc(b.autor||'sem autor')+'</div><div class="stars" style="margin-top:6px">'+UI.stars(dtNota,'data-dtstar')+'</div></div></div>';
    h+='<div class="bar" style="margin:14px 0 6px"><i style="width:'+p+'%"></i></div>';
    h+='<div class="tiny mut">'+(+b.lidas||0)+' de '+(+b.paginas||0)+' páginas · '+p+'%</div>';
    h+='<div class="row" style="gap:8px;margin-top:12px"><label class="field sp" style="margin:0"><span>Início</span><input class="inp" type="date" id="dtIni" value="'+(b.ini||'')+'"></label><label class="field sp" style="margin:0"><span>Fim</span><input class="inp" type="date" id="dtFim" value="'+(b.fim||'')+'"></label></div>';
    h+='<div class="row" style="margin-top:10px"><input class="inp" type="number" inputmode="numeric" id="dtLidas" value="'+(+b.lidas||0)+'" style="width:110px"><button class="btn ghost sm" data-dtmais>+10</button><button class="btn ghost sm" data-dtfim>Concluí ✓</button></div>';
    h+='<label class="field" style="margin-top:14px"><span>O que achei</span><textarea class="inp" id="dtRes" placeholder="Escreva sua opinião...">'+UI.esc(b.resenha||'')+'</textarea></label>';
    h+='<button class="btn wide" data-dtsalva>Salvar</button>';
    h+='<div class="row" style="margin-top:10px"><button class="btn line sm" data-dtedita>Editar dados</button><span class="sp"></span><button class="btn line sm" data-dtdel style="color:#b91c1c">Apagar</button></div>';
    UI.sheet(h);
  }
  function mount(root){
    if(modo==='form'&&f){
      [['#fTit','titulo'],['#fAut','autor'],['#fPag','paginas'],['#fLid','lidas'],['#fRes','resenha'],['#fIni','ini'],['#fFim','fim']].forEach(function(p){
        var el=root.querySelector(p[0]);
        if(el)el.addEventListener('input',function(){f[p[1]]=el.value});
      });
      var fi=root.querySelector('#lfCapa');
      if(fi)fi.addEventListener('change',function(){
        var file=fi.files&&fi.files[0];if(!file)return;
        comprimir(file,function(data){f.capa=data;EQ.draw();UI.toast('Capa adicionada')});
      });
    }
    root.addEventListener('click',function(e){
      var t=e.target.closest('[data-fstar],[data-salvar],[data-cancelar],[data-apagar],[data-semcapa],[data-novo],[data-ver],[data-fil],[data-ord]');
      if(!t)return;
      if(t.hasAttribute('data-fstar')){f.nota=+t.getAttribute('data-fstar');EQ.draw();return}
      if(t.hasAttribute('data-semcapa')){f.capa='';EQ.draw();return}
      if(t.hasAttribute('data-salvar')){salvar();return}
      if(t.hasAttribute('data-cancelar')){modo='lista';f=null;EQ.draw();return}
      if(t.hasAttribute('data-apagar')){
        if(!confirm('Apagar este livro da estante?'))return;
        var id=f.id;var L=livros();
        for(var i=0;i<L.length;i++)if(L[i].id===id){L.splice(i,1);break}
        EQ.save();modo='lista';f=null;EQ.draw();UI.toast('Livro apagado');return;
      }
      if(t.hasAttribute('data-novo')){abrirForm(null);return}
      if(t.hasAttribute('data-ver')){ver(t.getAttribute('data-ver'));return}
      if(t.hasAttribute('data-fil')){filtro=t.getAttribute('data-fil');EQ.draw();return}
      if(t.hasAttribute('data-ord')){ordem=t.getAttribute('data-ord');EQ.draw();return}
    });
  }
  document.addEventListener('click',function(e){
    var t=e.target.closest&&e.target.closest('[data-dtstar],[data-dtsalva],[data-dtmais],[data-dtfim],[data-dtedita],[data-dtdel]');
    if(!t||!verId)return;
    var b=acha(verId);if(!b)return;
    var sh=document.getElementById('shIn');
    if(t.hasAttribute('data-dtstar')){
      dtNota=+t.getAttribute('data-dtstar');
      var bs=sh.querySelectorAll('[data-dtstar]');
      for(var i=0;i<bs.length;i++)bs[i].className='st'+(i<dtNota?' on':'');
      return;
    }
    if(t.hasAttribute('data-dtmais')){
      var inp=sh.querySelector('#dtLidas');
      var v=(+inp.value||0)+10;
      if(b.paginas&&v>b.paginas)v=+b.paginas;
      b.lidas=v;EQ.save();ver(verId);return;
    }
    if(t.hasAttribute('data-dtfim')){
      b.lidas=+b.paginas||b.lidas||0;if(!b.fim)b.fim=EQ.iso(new Date());EQ.save();ver(verId);UI.toast('Leitura concluída 🎉');return;
    }
    if(t.hasAttribute('data-dtsalva')){
      var res=sh.querySelector('#dtRes');
      var li=sh.querySelector('#dtLidas');
      b.resenha=res?res.value:'';
      var di=sh.querySelector('#dtIni'),df=sh.querySelector('#dtFim');
      if(di)b.ini=di.value;if(df)b.fim=df.value;
      if(b.ini&&b.fim&&b.fim<b.ini){UI.toast('A data de fim não pode ser antes do início');return}
      if(li)b.lidas=+li.value||0;
      if(b.paginas&&b.lidas>b.paginas)b.lidas=+b.paginas;
      b.nota=dtNota;EQ.save();UI.close();EQ.draw();UI.toast('Salvo ✨');return;
    }
    if(t.hasAttribute('data-dtedita')){UI.close();abrirForm(verId);return}
    if(t.hasAttribute('data-dtdel')){
      if(!confirm('Apagar este livro da estante?'))return;
      var L=livros();
      for(var j=0;j<L.length;j++)if(L[j].id===verId){L.splice(j,1);break}
      EQ.save();UI.close();EQ.draw();UI.toast('Livro apagado');return;
    }
  });
  EQ.pages.leitura={render:render,mount:mount,enter:function(){modo='lista';f=null}};
})();