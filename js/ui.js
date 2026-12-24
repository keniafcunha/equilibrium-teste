(function(){
  var UI=window.UI={};
  UI.esc=function(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')};
  var tm=null;
  UI.toast=function(m){var el=document.getElementById('toast');if(!el)return;el.textContent=m;el.className='toast on';clearTimeout(tm);tm=setTimeout(function(){el.className='toast'},2300)};
  UI.sheet=function(html){document.getElementById('shIn').innerHTML=html;document.getElementById('sh').className='sh on';document.getElementById('ov').className='ov on'};
  UI.close=function(){document.getElementById('sh').className='sh';document.getElementById('ov').className='ov'};
  UI.stars=function(n,attr){var h='';for(var i=1;i<=5;i++){h+='<button type="button" class="st'+(i<=n?' on':'')+'"'+(attr?' '+attr+'="'+i+'"':'')+'>★</button>'}return h};
  UI.starsMini=function(n){var h='<span class="mini-st">';for(var i=1;i<=5;i++)h+='<i class="'+(i<=n?'on':'')+'">★</i>';return h+'</span>'};
  document.addEventListener('click',function(e){if(e.target&&e.target.id==='ov')UI.close()});
})();