(function(){
  var EQ=window.EQ,UI=window.UI;
  var atual=null;
  if(!EQ.state.cap.diasNovos){EQ.state.cap.d1=1;EQ.state.cap.d2=6;EQ.state.cap.diasNovos=true;EQ.save()}
  if(!EQ.state.cap.hidQua){EQ.state.cap.d1=3;EQ.state.cap.hidQua=true;EQ.save()}
  if(EQ.state.cap.lav==null){EQ.state.cap.lav=1;EQ.save()}
  if(!EQ.state.skin.rotina2){EQ.state.skin.manha=[{"id":"m1","n":"Limpeza","d":"Lave o rosto com seu sabonete habitual."},{"id":"m2","n":"MIX-02 (gelado)","d":"1 gotinha no ossinho abaixo dos olhos para desinchar."},{"id":"m3","n":"MIX-03","d":"2 a 3 gotas no rosto todo."},{"id":"m4","n":"CM-01","d":"Uma camada fina no rosto todo para acalmar a rosácea e hidratar."},{"id":"m5","n":"Protetor solar","d":"Aplique normalmente após absorver."}];EQ.state.skin.noite=[{"id":"n1","n":"Limpeza","d":"Lave o rosto e seque bem."},{"id":"n2","n":"MIX-02","d":"1 gotinha no ossinho abaixo dos olhos para drenar durante o sono."},{"id":"n3","n":"PM-10","d":"3 a 4 gotas no rosto todo (capriche no bigode chinês, pés de galinha e canto interno dos olhos)."},{"id":"n4","n":"CM-01","d":"No rosto todo (e camada bem fininha nos olhos, se quiser) para selar e reparar a pele durante a noite."}];EQ.state.skin.rotina2=true;EQ.save()}
  var ART='<svg class="art" viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"><circle cx="60" cy="60" r="34"/><path d="M26 60h68"/><circle cx="60" cy="60" r="4"/></svg>';
  function rota(){var h=String(location.hash||'');h=h.replace('#','').replace('/','');return h||'home'}
  function topHtml(){
    return '<div class="brand">equilibrium<small>rotina que virá hábito</small></div><a class="gear" href="#/config" aria-label="Configurações">⚙</a>';
  }
  function tabsHtml(id){
    var it=[['home','🏡','Início'],['skin','✨','Skin'],['capilar','💧','Capilar'],['leitura','📚','Leitura']];
    var h='';
    it.forEach(function(x){
      h+='<a href="#/'+(x[0]==='home'?'':x[0])+'" class="'+(id===x[0]?'on':'')+'"><span class="ti">'+x[1]+'</span><span class="lb">'+x[2]+'</span></a>';
    });
    return h;
  }
  function proximoCap(){
    var hj=new Date();var base=new Date(hj.getFullYear(),hj.getMonth(),hj.getDate());
    var s0=EQ.iso(base);var t0=EQ.tipoDoDia(base);
    if(t0&&!EQ.state.cap.feito[s0])return {d:base,t:t0,hoje:true};
    for(var i=1;i<=60;i++){var d=EQ.addDays(base,i);var t=EQ.tipoDoDia(d);if(t)return {d:d,t:t,em:i}}
    return null;
  }
  function semanaSkin(){
    var S=EQ.state,hj=new Date(),hoje=EQ.iso(hj);
    var mon=EQ.addDays(hj,-((hj.getDay()+6)%7));
    var dmon=EQ.iso(mon);var dcria=S.criado?EQ.iso(new Date(S.criado)):dmon;var lg=S.skin.log||{};for(var k in lg){var Lk=lg[k];if(!Lk)continue;for(var idk in Lk){if(Lk[idk]){if(k<dcria)dcria=k;break}}}var start=dcria>dmon?dcria:dmon;
    var dias=[],comp=0,parc=0,vaz=0,passados=0,total=0;
    var tot=S.skin.manha.length+S.skin.noite.length;
    for(var i=0;i<7;i++){
      var d=EQ.addDays(mon,i),s=EQ.iso(d),L=S.skin.log[s]||{};
      var fm=S.skin.manha.filter(function(p){return L[p.id]}).length;
      var fn=S.skin.noite.filter(function(p){return L[p.id]}).length;
      var cls='';
      if(s<start)cls='fora';
      else if(s>hoje)cls='fut';
      else{
        passados++;
        if(tot&&(fm+fn)>=tot)cls='full';
        else if(fm+fn>0)cls='part';
        else cls='none';
      }
      if(s===hoje)cls=cls+' today';
      if(cls.indexOf('full')>=0)comp++;else if(cls.indexOf('part')>=0){if(s<hoje)parc++}else if(cls.indexOf('none')>=0){if(s<hoje)vaz++}
      if(cls.indexOf('fora')<0)total++;
      dias.push({w:EQ.WDS[d.getDay()],cls:cls});
    }
    return {dias:dias,comp:comp,parc:parc,vaz:vaz,passados:passados,total:total};
  }
  function corner(a){var t='';a.forEach(function(x){t+='<span>'+x+'</span>'});return '<span class="corner">'+t+'</span>'}
  function homeHtml(){
    var S=EQ.state,d=new Date(),hj=EQ.iso(d);
    var hora=d.getHours(),sd=hora<12?'Bom dia':(hora<18?'Boa tarde':'Boa noite');
    var h='<div class="greet"><span class="blob b1"></span><span class="blob b2"></span><h1>'+sd+', maravilhosa.</h1><span class="eyebrow">'+EQ.WDL[d.getDay()]+', '+d.getDate()+' de '+EQ.MONTHS[d.getMonth()]+'</span></div>';
    h+='<div class="home">';
    var nc=proximoCap(),bigCap,hintCap;
    if(nc&&nc.hoje){bigCap='Hoje é dia de '+EQ.TIPOS[nc.t].n.toLowerCase();hintCap='Marque no cronograma depois de fazer.'}
    else if(nc){bigCap='Próxima '+EQ.TIPOS[nc.t].n.toLowerCase();hintCap=EQ.WDL[nc.d.getDay()]+', '+nc.d.getDate()+' de '+EQ.MONTHS[nc.d.getMonth()]+' · '+(nc.em===1?'amanhã':'em '+nc.em+' dias')}
    else{bigCap='Sem tratamento agendado';hintCap='Escolha seus dias no cronograma.'}
    h+='<a class="impcard k-cap" href="#/capilar" style="padding-right:44px"><span class="stripe"></span><span class="ico">💧</span><span class="lbl">Cabelo</span><p class="big">'+bigCap+'</p>'+corner([hintCap])+'<span class="go">›</span></a>';
    var wk=semanaSkin();
    var dots='';
    wk.dias.forEach(function(x){dots+='<div class="dot '+x.cls+'"><i></i><span>'+x.w+'</span></div>'});
    var L=S.skin.log[hj]||{};
    var fm=S.skin.manha.filter(function(p){return L[p.id]}).length;
    var fn=S.skin.noite.filter(function(p){return L[p.id]}).length;
    var bigSkin=wk.comp+' de '+wk.total+' '+(wk.total===1?'dia completo':'dias completos');
    var extra=[];if(wk.parc)extra.push(wk.parc+(wk.parc===1?' parcial':' parciais'));if(wk.vaz)extra.push(wk.vaz+' sem rotina');
    h+='<a class="impcard k-skin" href="#/skin" style="padding-right:44px"><span class="stripe"></span><span class="ico">🧴</span><span class="lbl">Pele</span><p class="big">'+bigSkin+'</p><div class="dots">'+dots+'</div><span class="corner"><span>'+(extra.length?extra.join(' · ')+' — ':'')+'hoje: manhã '+fm+'/'+S.skin.manha.length+' · noite '+fn+'/'+S.skin.noite.length+'</span></span><span class="go">›</span></a>';
    var lv=S.ler.livros;
    var meta=+S.ler.meta||12;var dd=new Date();var anoA=String(dd.getMonth()===11?dd.getFullYear()+1:dd.getFullYear());var liA=0;lv.forEach(function(b){if(b.fim&&String(b.fim).slice(0,4)===anoA)liA++});
    var metaTxt='🎯 '+liA+' de '+meta+' livros em '+anoA;
    var lendo=lv.filter(function(b){return (+b.lidas||0)<(+b.paginas||1)});
    lendo.sort(function(a,b){return (b.criado||0)-(a.criado||0)});
    var b=lendo[0];
    if(b){
      var falta=Math.max(0,(+b.paginas||0)-(+b.lidas||0));
      var pc=(+b.paginas)?Math.round((+b.lidas||0)*100/(+b.paginas)):0;
      var cov=b.capa?'<img class="minicover" src="'+b.capa+'" alt="">':'<div class="minicover">'+UI.esc((b.titulo||'?').slice(0,1).toUpperCase())+'</div>';
      h+='<a class="impcard k-ler" href="#/leitura" style="padding-right:44px"><span class="stripe"></span><span class="ico">📖</span><span class="lbl">Leitura</span><div class="row" style="margin-top:12px">'+cov+'<div class="sp"><p class="big" style="margin:0;font-size:21px">'+UI.esc(b.titulo)+'</p></div></div>'+corner([(falta?('faltam '+falta+(falta===1?' página':' páginas')+' · '+pc+'%'):'quase no fim'),metaTxt])+'<span class="go">›</span></a>';
    } else if(lv.length){
      h+='<a class="impcard k-ler" href="#/leitura" style="padding-right:44px"><span class="stripe"></span><span class="ico">📖</span><span class="lbl">Leitura</span><p class="big">Estante em dia</p>'+corner(['Você já terminou '+lv.length+(lv.length===1?' livro':' livros')+'. Escolha o próximo.',metaTxt])+'<span class="go">›</span></a>';
    } else {
      h+='<a class="impcard k-ler" href="#/leitura" style="padding-right:44px"><span class="stripe"></span><span class="ico">📖</span><span class="lbl">Leitura</span><p class="big">Comece um livro</p>'+corner(['Adicione o que está lendo.',metaTxt])+'<span class="go">›</span></a>';
    }
    h+='</div>';
    return h;
  }
  function autosCard(){
    var a=[];try{a=EQ.autos()}catch(e){}
    var h='<div class="card" style="margin-top:12px"><b>🤖 Backup automático</b><p class="tiny mut" style="margin:8px 0 12px">O app guarda sozinho uma cópia dos seus dados todos os dias, aqui dentro. Não precisa fazer nada.</p>';
    if(!a.length)h+='<p class="tiny mut">Nenhuma cópia ainda.</p>';
    a.forEach(function(x,i){
      var d=new Date(x.em);
      var dd=d.getDate()+'/'+(d.getMonth()+1)+' às '+('0'+d.getHours()).slice(-2)+':'+('0'+d.getMinutes()).slice(-2);
      h+='<button class="btn line wide" style="margin-top:8px" data-bkauto="'+i+'">↩️ Restaurar cópia de '+dd+'</button>';
    });
    return h+'</div>';
  }
  function configHtml(){
    return '<div class="phead"><span class="badge">⚙️</span><span class="eyebrow">Configurações</span><h1>Seus dados</h1><p class="sub">Ficam salvos só nesse aparelho.</p>'+ART+'</div>'+
    '<div class="page"><div class="card"><b>Backup</b><p class="tiny mut" style="margin:8px 0 14px">Baixe um arquivo com tudo: skin care, cronograma capilar e leitura. Se trocar de celular ou reinstalar, restaure esse arquivo.</p>'+
    '<button class="btn wide" data-bk-dl>⬇️ Baixar backup</button>'+
    '<label class="btn line wide" style="margin-top:10px">⬆️ Restaurar backup<input type="file" id="bkFile" hidden></label></div>'+autosCard()+'
    '<div class="card" style="margin-top:12px"><b>🎯 Meta de leitura</b><p class="tiny mut" style="margin:8px 0 12px">Quantos livros você quer ler por ano. A meta aparece na página de leitura.</p><div class="row"><input class="inp" type="number" inputmode="numeric" id="cfgMeta" value="'+(+EQ.state.ler.meta||12)+'" style="width:110px"><span class="tiny mut">livros por ano</span></div></div>'+
    '<div class="card" style="margin-top:12px"><b>Equilibrium · versão 020</b><p class="tiny mut" style="margin:8px 0 0">App leve, funciona offline e fica na sua tela de início.</p></div></div>';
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
    var ab=root.querySelectorAll('[data-bkauto]');
    for(var i=0;i<ab.length;i++)ab[i].addEventListener('click',function(ev){
      var idx=+ev.currentTarget.getAttribute('data-bkauto');
      if(!confirm('Restaurar esta cópia automática? Os dados atuais serão substituídos por ela.'))return;
      if(EQ.restoreAuto(idx)){UI.toast('Cópia restaurada');setTimeout(function(){location.reload()},700)}
      else UI.toast('Não consegui restaurar');
    });
    var cm=root.querySelector('#cfgMeta');
    if(cm)cm.addEventListener('change',function(){var v=+cm.value||12;if(v<1)v=1;EQ.state.ler.meta=v;EQ.save();EQ.draw();UI.toast('Meta atualizada 🎯')});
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
  if('serviceWorker' in navigator&&location.protocol.indexOf('https')===0){navigator.serviceWorker.register('sw.js').catch(function(){})}
  draw();
})();