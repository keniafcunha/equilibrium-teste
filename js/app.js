(function(){
  var EQ=window.EQ,UI=window.UI;
  var atual=null;
  var DECO='<svg class="deco" viewBox="0 0 200 200" aria-hidden="true"><circle cx="150" cy="45" r="58" fill="#fff" opacity=".28"/><circle cx="62" cy="150" r="46" fill="#fff" opacity=".18"/></svg>';
  function rota(){var h=String(location.hash||'');h=h.replace('#','').replace('/','');return h||'home'}
  function topHtml(){
    return '<div class="brand">Equilibrium<small>seu equilíbrio, todo dia</small></div><a class="gear" href="#/config" aria-label="Configurações">⚙️</a>';
  }
  function tabsHtml(id){
    var it=[['home','🏡','Início'],['skin','✨','Skin'],['capilar','💧','Capilar'],['leitura','📚','Leitura']];
    var h='';
    it.forEach(function(x){
      h+='<a href="#/'+(x[0]==='home'?'':x[0])+'" class="'+(id===x[0]?'on':'')+'"><span class="ti">'+x[1]+'</span>'+x[2]+'</a>';
    });
    return h;
  }
  function homeHtml(){
    var S=EQ.state,d=new Date(),s=EQ.iso(d),L=S.skin.log[s]||{};
    var fm=S.skin.manha.filter(function(p){return L[p.id]}).length;
    var fn=S.skin.noite.filter(function(p){return L[p.id]}).length;
    var t=EQ.tipoDoDia(d),T=t?EQ.TIPOS[t]:null;
    var lv=S.ler.livros;
    var lendo=lv.filter(function(b){return (+b.lidas||0)<(+b.paginas||1)});
    var hora=d.getHours(),sd=hora<12?'Bom dia':(hora<18?'Boa tarde':'Boa noite');
    var h='<div class="hero h-home"><span class="em">🌿 Equilibrium</span><h1>'+sd+', Kenia</h1><p>'+EQ.WDL[d.getDay()]+', '+d.getDate()+' de '+EQ.MONTHS[d.getMonth()]+'</p>'+DECO+'</div>';
    h+='<div class="page">';
    h+='<a class="hcard c-skin" href="#/skin"><div class="ic">✨</div><div class="sp"><b>Skin care</b><div class="tiny mut">Manhã '+fm+'/'+S.skin.manha.length+' · Noite '+fn+'/'+S.skin.noite.length+'</div></div><span class="arrow">›</span></a>';
    h+='<a class="hcard c-cap" href="#/capilar"><div class="ic">💧</div><div class="sp"><b>Cronograma capilar</b><div class="tiny mut">'+(T?('Hoje: '+T.e+' '+T.n):'Hoje sem tratamento')+'</div></div><span class="arrow">›</span></a>';
    var resumo=lv.length?(lendo.length?('Lendo: '+UI.esc(lendo[0].titulo)+' · '+Math.round((+lendo[0].lidas||0)*100/(+lendo[0].paginas||1))+'%'):'Todos os livros concluídos ✨'):'Nenhum livro ainda';
    h+='<a class="hcard c-ler" href="#/leitura"><div class="ic">📚</div><div class="sp"><b>Leitura</b><div class="tiny mut">'+resumo+'</div></div><span class="arrow">›</span></a>';
    h+='</div>';
    return h;
  }
  function configHtml(){
    return '<div class="hero h-cfg"><span class="em">⚙️ Configurações</span><h1>Seus dados</h1><p>Tudo fica salvo só nesse aparelho. Faça backup de vez em quando.</p></div>'+
    '<div class="page"><div class="card"><b>Backup</b><p class="tiny mut">Baixe um arquivo com tudo: skin care, cronograma capilar e leitura. Se trocar de celular ou reinstalar, restaure esse arquivo.</p>'+
    '<button class="btn wide" data-bk-dl>⬇️ Baixar backup</button>'+
    '<label class="btn line wide" style="margin-top:10px">⬆️ Restaurar backup<input type="file" id="bkFile" accept="application/json,.json" hidden></label></div>'+
    '<div class="card" style="margin-top:12px"><b>Equilibrium · versão 001</b><p class="tiny mut" style="margin:6px 0 0">App leve, funciona offline e fica na sua tela de início.</p></div></div>';
  }
  function baixar(txt,nome){
    var b=new Blob([txt],{type:'application/json'});
    var u=URL.createObjectURL(b);
    var a=document.createElement('a');
    a.href=u;a.download=nome;document.body.appendChild(a);a.click();
    setTimeout(function(){URL.revokeObjectURL(u);a.remove()},400);
  }
  function mountConfig(root){
    var dl=root.querySelector('[data-bk-dl]');
    if(dl)dl.addEventListener('click',function(){
      var nome='equilibrium-backup-'+EQ.iso(new Date()).replace(new RegExp('-','g'),'')+'.json';
      baixar(EQ.exportTxt(),nome);UI.toast('Backup baixado');
    });
    var fi=root.querySelector('#bkFile');
    if(fi)fi.addEventListener('change',function(){
      var fl=fi.files&&fi.files[0];if(!fl)return;
      var fr=new FileReader();
      fr.onload=function(){
        try{EQ.importTxt(fr.result);UI.toast('Backup restaurado');setTimeout(function(){location.reload()},700)}
        catch(err){UI.toast('Arquivo inválido')}
      };
      fr.readAsText(fl);
    });
  }
  function draw(){
    var id=rota();
    var p=EQ.pages[id];
    document.body.setAttribute('data-page',p?id:(id==='config'?'config':'home'));
    document.getElementById('top').innerHTML=topHtml();
    var view=document.getElementById('view');
    view.innerHTML='';
    var box=document.createElement('div');
    box.id='pg';
    view.appendChild(box);
    if(p){
      if(atual!==id&&p.enter)p.enter();
      box.innerHTML=p.render();
      if(p.mount)p.mount(box);
    } else if(id==='config'){
      box.innerHTML=configHtml();
      mountConfig(box);
    } else {
      box.innerHTML=homeHtml();
    }
    document.getElementById('tabs').innerHTML=tabsHtml(id);
    atual=id;
    window.scrollTo(0,0);
  }
  EQ.draw=draw;
  window.addEventListener('hashchange',draw);
  if('serviceWorker' in navigator&&location.protocol.indexOf('https')===0){
    navigator.serviceWorker.register('sw.js').catch(function(){});
  }
  draw();
})();