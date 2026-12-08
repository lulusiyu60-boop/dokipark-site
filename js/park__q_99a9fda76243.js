// Fixed age gate + game list
(function(){
  function esc(s){ return String(s||'').replace(/[&<>"']/g, function(c){ return {'&':'&','<':'<','>':'>','"':'"',"'":'&#39;'}[c]; }); }

  function render(){
    var games = window.PARK_GAMES || [];
    var live = games.filter(function(g){ return !g.soon && !g.hidden; });
    var soon = games.filter(function(g){ return g.soon; });
    var html = live.map(function(g){
      return '<a class="card" href="' + esc(g.url) + '">' +
        '<div class="name">' + esc(g.name) + '</div>' +
        '<div class="hook">' + esc(g.hook) + '</div>' +
        (g.tags && g.tags.length ? '<div class="tags">' + g.tags.map(esc).join(' · ') + '</div>' : '') +
        '</a>';
    }).join('');
    if(soon.length){
      html += '<div style="margin-top:1.5rem;opacity:0.6"><div style="margin-bottom:0.5rem">待上线</div>' +
        soon.map(function(g){ return '<div class="card" style="opacity:0.5;pointer-events:none"><div class="name">' + esc(g.name) + '</div><div class="hook">' + esc(g.hook||'') + '</div></div>'; }).join('') +
        '</div>';
    }
    var el = document.getElementById('games');
    if(el) el.innerHTML = html;
  }

  function initGate(){
    var gate = document.getElementById('gate');
    var chk = document.getElementById('gateChk');
    var yes = document.getElementById('gateYes');
    var no = document.getElementById('gateNo');
    if(!gate || !yes) return;

    // Force show if not confirmed
    if(localStorage.getItem('dp-adult') === '1'){
      gate.style.display = 'none';
      gate.hidden = true;
      return;
    }

    gate.hidden = false;
    gate.style.display = 'flex';
    yes.disabled = true;
    yes.style.opacity = '0.4';
    yes.style.cursor = 'not-allowed';

    if(chk){
      chk.addEventListener('change', function(){
        var on = chk.checked;
        yes.disabled = !on;
        yes.style.opacity = on ? '1' : '0.4';
        yes.style.cursor = on ? 'pointer' : 'not-allowed';
      });
    }

    yes.addEventListener('click', function(e){
      e.preventDefault();
      if(chk && !chk.checked) return;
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
