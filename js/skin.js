(function(){
  var EQ=window.EQ,UI=window.UI;
  var aba='manha',dia=EQ.hoje(),editando=false;
  var DECO='<svg class="deco" viewBox="0 0 200 200" aria-hidden="true"><circle cx="150" cy="40" r="62" fill="#fff" opacity=".35"/><circle cx="55" cy="150" r="44" fill="#fff" opacity=".22"/><circle cx="128" cy="118" r="20" fill="#fff" opacity=".3"/></svg>';
  function log(s){var S=EQ.state;var l=S.skin.log[s];if(!l){l={};S.skin.log[s]=l}return l}
  function render(){
    var S=EQ.state;
    if(!dia)dia=EQ.hoje();
    var d=EQ.parseIso(dia);
    var L=S.skin.log[dia]||{};
    var arr=S.skin[aba];
    var feitos=arr.filter(function(p){return L[p.id]}).length;
    var pct=arr.length?Math.round(feitos*100/arr.length):0;
    var h='<div class="hero"><span class="em">✨ Skin care</span><h1>'+(aba==='manha'?'Rotina da manhã':'Rotina da noite')+'</h1><p>'+EQ.WDL[d.getDay()]+', '+d.getDate()+' de '+EQ.MONTHS[d.getMonth()]+'</p>'+DECO+'</div>';
    h+='<div class="page">';
    h+='<div class="skhead"><button class="navb" data-dia="-1" aria-label="Dia anterior">‹</button>';
    h+='<span class="pill">'+(dia===EQ.hoje()?'Hoje':EQ.esc(dia.split('-').reverse().join('/')))+'</span>';
    h+='<button class="navb" data-dia="1" aria-label="Próximo dia">›</button></div>';
    h+='<div class="seg"><button data-aba="manha" class="'+(aba==='manha'?'on':'')+'">☀️ Manhã</button><button data-aba="noite" class="'+(aba==='noite'?'on':'')+'">🌙 Noite</button></div>';
    h+='<div class="card prog"><div class="row"><b>'+feitos+' de '+arr.length+' passos</b><span class="sp"></span><span class="mut tiny">'+pct+'%</span></div><div class="bar" style="margin-top:9px"><i style="width:'+pct+'%"></i></div></div>';
    h+='<div class="steps">';
    arr.forEach(function(p){
      h+='<div class="step'+(L[p.id]?' done':'')+'"><button class="chk" data-tog="'+p.id+'">'+(L[p.id]?'✓':'')+'</button><b>'+UI.esc(p.n)+'</b>'+(editando?'<button class="del" data-del="'+p.id+'">×</button>':'')+'</div>';
    });
    if(!arr.length)h+='<div class="empty">Nenhum passo nessa rotina ainda. Adicione abaixo 👇</div>';
    h+='</div>';
    h+='<div class="card addbox"><div class="row"><input class="inp" id="skNovo" placeholder="Novo passo (ex.: protetor solar)" maxlength="70"><button class="btn sm" data-addsk>+</button></div><div class="tiny mut" style="margin-top:9px">Toque na bolinha para marcar como feito no dia.</div></div>';
    h+='<button class="btn line sm wide" data-edit style="margin-top:12px">'+(editando?'Concluir edição':'Editar passos')+'</button>';
    h+='</div>';
    return h;
  }
  function mount(root){
    root.addEventListener('click',function(e){
      var t=e.target.closest('[data-tog],[data-aba],[data-dia],[data-addsk],[data-del],[data-edit]');
      if(!t)return;
      var S=EQ.state;
      if(t.hasAttribute('data-aba')){aba=t.getAttribute('data-aba');editando=false;EQ.draw();return}
      if(t.hasAttribute('data-dia')){dia=EQ.iso(EQ.addDays(EQ.parseIso(dia),+t.getAttribute('data-dia')));EQ.draw();return}
      if(t.hasAttribute('data-tog')){var id=t.getAttribute('data-tog');var L=log(dia);L[id]=!L[id];EQ.save();EQ.draw();return}
      if(t.hasAttribute('data-del')){
        var rid=t.getAttribute('data-del');
        S.skin[aba]=S.skin[aba].filter(function(p){return p.id!==rid});
        EQ.save();EQ.draw();return;
      }
      if(t.hasAttribute('data-edit')){editando=!editando;EQ.draw();return}
      if(t.hasAttribute('data-addsk')){
        var inp=root.querySelector('#skNovo');
        var v=(inp&&inp.value||'').trim();
        if(!v){UI.toast('Escreva o nome do passo');return}
        S.skin[aba].push({id:EQ.novoId(),n:v});
        EQ.save();EQ.draw();UI.toast('Passo adicionado');
      }
    });
  }
  EQ.pages.skin={render:render,mount:mount,enter:function(){dia=EQ.hoje();editando=false}};
})();