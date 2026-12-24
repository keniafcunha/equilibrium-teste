(function(){
  var EQ=window.EQ,UI=window.UI;
  var modo='semana',ref=new Date(),diaSheet=null;
  var ART='<svg class="art" viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"><path d="M28 16c10 17-10 30 0 47s-10 30 0 45"/><path d="M46 12c10 18-10 32 0 50s-10 32 0 47"/><path d="M64 16c10 17-10 30 0 47s-10 30 0 45"/><path d="M82 13c10 18-10 32 0 50s-10 32 0 46"/><path d="M100 18c8 15-8 27 0 42"/></svg>';
  function lav(d){var l=EQ.state.cap.lav;if(l==null)l=1;return (+l)>=0&&d.getDay()===+l}
  function render(){
    var h='<div class="phead"><span class="badge">💧</span><span class="eyebrow">Cronograma capilar</span><h1>'+(modo==='semana'?'Sua semana':'Seu mês')+'</h1><p class="sub">Hidratar, umectar, nutrir e restaurar no dia certo.</p>'+ART+'</div>';
    h+='<div class="page">';
    h+='<div class="seg"><button data-modo="semana" class="'+(modo==='semana'?'on':'')+'">📅 Semana</button><button data-modo="mes" class="'+(modo==='mes'?'on':'')+'">🗓️ Mês</button></div>';
    h+=modo==='semana'?semanaHtml():mesHtml();
    h+=legendaHtml();
    h+=configHtml();
    h+='</div>';
    return h;
  }
  function semanaHtml(){
    var S=EQ.state;
    var mon=EQ.addDays(ref,-((ref.getDay()+6)%7));
    var fim=EQ.addDays(mon,6);
    var h='<div class="wknav"><button class="navb" data-wk="-1">‹</button><span>'+mon.getDate()+' a '+fim.getDate()+' de '+EQ.MONTHS[fim.getMonth()]+'</span><button class="navb" data-wk="1">›</button></div>';
    for(var i=0;i<7;i++){
      var d=EQ.addDays(mon,i);var t=EQ.tipoDoDia(d);var s=EQ.iso(d);var done=S.cap.feito[s];var hj=s===EQ.hoje();
      h+='<div class="wkcard'+(hj?' hj':'')+(t?' t-'+t:'')+'">';
      h+='<div class="wdl"><span>'+EQ.WDS[d.getDay()]+'</span><b>'+d.getDate()+'</b></div>';
      if(t){var T=EQ.TIPOS[t];
        h+='<div class="wdc"><b>'+T.e+' '+T.n+'</b><span class="tiny mut">'+T.d+'</span></div>';
        h+='<button class="fbtn'+(done?' on':'')+'" data-feito="'+s+'">'+(done?'✓ Feito':'marcar')+'</button>';
      } else {
        h+='<div class="wdc mut tiny">'+(lav(d)?'dia livre — só lavagem normal':'dia livre — sem lavagem')+'</div><button class="fbtn" data-dia="'+s+'">editar</button>';
      }
      h+='</div>';
    }
    return h;
  }
  function mesHtml(){
    var S=EQ.state;
    var y=ref.getFullYear(),m=ref.getMonth();
    var first=new Date(y,m,1);var last=new Date(y,m+1,0);
    var start=(first.getDay()+6)%7;
    var h='<div class="wknav"><button class="navb" data-mes="-1">‹</button><span>'+EQ.MONTHS[m].charAt(0).toUpperCase()+EQ.MONTHS[m].slice(1)+' '+y+'</span><button class="navb" data-mes="1">›</button></div>';
    h+='<div class="cal">';
    ['seg','ter','qua','qui','sex','sáb','dom'].forEach(function(w){h+='<div class="wd">'+w+'</div>'});
    for(var i=0;i<start;i++)h+='<div class="day off"></div>';
    for(var day=1;day<=last.getDate();day++){
      var d=new Date(y,m,day);var t=EQ.tipoDoDia(d);var s=EQ.iso(d);var done=S.cap.feito[s];
      h+='<button class="day'+(t?' '+t:'')+(s===EQ.hoje()?' today':'')+(done?' done':'')+'" data-dia="'+s+'"><span class="n">'+day+'</span>'+(t?'<span class="t">'+EQ.TIPOS[t].e+'</span>':'')+'</button>';
    }
    h+='</div><p class="tiny mut" style="text-align:center;margin:8px 0 0">Toque num dia para trocar o tratamento.</p>';
    return h;
  }
  function legendaHtml(){
    var h='<h2 class="sec">O que é cada tratamento</h2><div class="leg">';
    Object.keys(EQ.TIPOS).forEach(function(k){
      var T=EQ.TIPOS[k];
      h+='<div class="it"><span class="ic" style="background:'+T.bg+'">'+T.e+'</span><span><b>'+T.n+'</b><small>'+T.d+'</small></span></div>';
    });
    return h+'</div>';
  }
  function opcoesDia(sel){
    var h='';
    for(var i=0;i<7;i++){h+='<option value="'+i+'"'+(i===+sel?' selected':'')+'>'+EQ.WDL[i]+'</option>'}
    return h;
  }
  function opcoesLav(sel){
    var l=EQ.state.cap.lav;if(l==null)l=1;
    var h='<option value="-1"'+((+l)<0?' selected':'')+'>nenhum</option>';
    for(var i=0;i<7;i++){h+='<option value="'+i+'"'+(i===+l?' selected':'')+'>'+EQ.WDL[i]+'</option>'}
    return h;
  }
  function configHtml(){
    var c=EQ.state.cap;
    var h='<h2 class="sec">Dias da semana</h2><div class="card">';
    h+='<div class="cfg"><label>Dia de hidratar<select id="capD1">'+opcoesDia(c.d1)+'</select></label><label>Dia alternado<select id="capD2">'+opcoesDia(c.d2)+'</select></label></div>';
    h+='<div class="cfg"><label>Dia de lavagem normal<select id="capLav">'+opcoesLav()+'</select></label></div>';
    h+='<p class="tiny mut" style="margin:0">No dia de hidratar é sempre hidratação. No dia alternado o ciclo é: 1ª semana nutrição, 2ª restauração, 3ª nutrição, 4ª umectação. Nos outros dias é dia livre: o de lavagem normal só lava, os demais ficam sem lavagem.</p></div>';
    return h;
  }
  function openDia(s){
    diaSheet=s;
    var d=EQ.parseIso(s);var t=EQ.tipoDoDia(d);
    var h='<h3>'+d.getDate()+' de '+EQ.MONTHS[d.getMonth()]+'</h3>';
    h+='<p class="tiny mut" style="margin:-6px 0 14px">Escolha o tratamento desse dia.</p>';
    Object.keys(EQ.TIPOS).forEach(function(k){
      var T=EQ.TIPOS[k];
      h+='<button class="opt'+(t===k?' on':'')+'" data-setdia="'+k+'"><span class="ic" style="background:'+T.bg+'">'+T.e+'</span><span><b>'+T.n+'</b><small class="mut">'+T.d+'</small></span></button>';
    });
    h+='<button class="opt'+(t?'':' on')+'" data-setdia="off"><span class="ic" style="background:#efe8dd">🚫</span><span><b>Sem tratamento</b><small class="mut">'+(lav(d)?'Só lavagem normal.':'Sem lavagem.')+'</small></span></button>';
    UI.sheet(h);
  }
  function mount(root){
    root.addEventListener('click',function(e){
      var t=e.target.closest('[data-modo],[data-wk],[data-mes],[data-feito],[data-dia]');
      if(!t)return;
      if(t.hasAttribute('data-modo')){modo=t.getAttribute('data-modo');EQ.draw();return}
      if(t.hasAttribute('data-wk')){ref=EQ.addDays(ref,7*(+t.getAttribute('data-wk')));EQ.draw();return}
      if(t.hasAttribute('data-mes')){var m=ref.getMonth()+(+t.getAttribute('data-mes'));ref=new Date(ref.getFullYear(),m,1);EQ.draw();return}
      if(t.hasAttribute('data-feito')){var s=t.getAttribute('data-feito');var F=EQ.state.cap.feito;F[s]=!F[s];EQ.save();EQ.draw();return}
      if(t.hasAttribute('data-dia')){openDia(t.getAttribute('data-dia'));return}
    });
    var d1=root.querySelector('#capD1'),d2=root.querySelector('#capD2'),lv=root.querySelector('#capLav');
    function ch(){EQ.state.cap.d1=+d1.value;EQ.state.cap.d2=+d2.value;EQ.save();EQ.draw();UI.toast('Dias atualizados')}
    if(d1)d1.addEventListener('change',ch);
    if(d2)d2.addEventListener('change',ch);
    if(lv)lv.addEventListener('change',function(){EQ.state.cap.lav=+lv.value;EQ.save();EQ.draw();UI.toast('Dias atualizados')});
  }
  document.addEventListener('click',function(e){
    var t=e.target.closest&&e.target.closest('[data-setdia]');
    if(!t||!diaSheet)return;
    var k=t.getAttribute('data-setdia');
    EQ.state.cap.over[diaSheet]=k;EQ.save();UI.close();diaSheet=null;EQ.draw();
    UI.toast(k==='off'?'Dia livre':'Tratamento atualizado');
  });
  EQ.pages.capilar={render:render,mount:mount,enter:function(){ref=new Date()}};
})();