// Fixed age gate + game list (robust version)
(function(){
  function esc(s){
    return String(s||'').replace(/[&<>"']/g, function(c){
      return {'&':'&','<':'<','>':'>','"':'"',"'":'&#39;'}[c];
    });
  }

  function render(){
    var games = window.PARK_GAMES || [];
    var live = games.filter(function(g){ return !g.soon && !g.hidden; });
    var soon = games.filter(function(g){ return g.soon; });
    var html = live.map(function(g){
      return '<a class="card" href="' + esc(g.url || '#') + '">' +
        '<div class="name">' + esc(g.name) + '</div>' +
        '<div class="hook">' + esc(g.hook || '') + '</div>' +
        (g.tags && g.tags.length ? '<div class="tags">' + g.tags.map(esc).join(' · ') + '</div>' : '') +
        '</a>';
    }).join('');
    if(soon.length){
      html += '<div style="margin-top:1.5rem;opacity:0.6"><div style="margin-bottom:0.5rem">待上线</div>' +
        soon.map(function(g){
          return '<div class="card" style="opacity:0.5;pointer-events:none"><div class="name">' + esc(g.name) + '</div><div class="hook">' + esc(g.hook||'') + '</div></div>';
        }).join('') + '</div>';
    }
    var el = document.getElementById('games');
    if(el) el.innerHTML = html || '<p style="text-align:center;opacity:0.6">游戏列表加载中...</p>';
  }

  function initGate(){
    var gate = document.getElementById('gate');
    var chk = document.getElementById('gateChk');
    var yes = document.getElementById('gateYes');
    var no = document.getElementById('gateNo');
    if(!gate || !yes) return;

    if(localStorage.getItem('dp-adult') === '1'){
      gate.style.display = 'none';
      gate.hidden = true;
      return;
    }

    gate.hidden = false;
    gate.style.display = 'flex';
    yes.disabled = true;
    yes.classList.add('off');

    function updateBtn(){
      var on = chk && chk.checked;
      yes.disabled = !on;
      if(on) yes.classList.remove('off');
      else yes.classList.add('off');
    }

    if(chk){
      chk.addEventListener('change', updateBtn);
      chk.addEventListener('click', updateBtn);
    }

    yes.addEventListener('click', function(e){
      e.preventDefault();
      e.stopPropagation();
      if(chk && !chk.checked){
        alert('请先勾选同意条款');
        return;
      }
      localStorage.setItem('dp-adult', '1');
      gate.style.display = 'none';
      gate.hidden = true;
    });

    if(no){
      no.addEventListener('click', function(){
        location.href = 'https://www.google.com';
      });
    }
  }

  function start(){
    render();
    initGate();
  }

  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
