// Minimal offline version of park.js for game list rendering
(function(){
  var TX = { soon: '待上线', play: '开始玩' };

  function esc(s){ return String(s||'').replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }

  function render(){
    var games = window.PARK_GAMES || [];
    var live = games.filter(function(g){ return !g.soon && !g.hidden; });
    var soon = games.filter(function(g){ return g.soon; });
    var html = live.map(function(g){
      return '<a class="card" href="' + esc(g.url) + '">' +
        '<div class="name">' + esc(g.name) + '</div>' +
        '<div class="hook">' + esc(g.hook) + '</div>' +
        (g.tags ? '<div class="tags">' + g.tags.map(esc).join(' · ') + '</div>' : '') +
        '</a>';
    }).join('');
    if(soon.length){
      html += '<div style="margin-top:1.5rem;opacity:0.6"><div style="margin-bottom:0.5rem">' + esc(TX.soon) + '</div>' +
        soon.map(function(g){ return '<div class="card" style="opacity:0.5;pointer-events:none"><div class="name">' + esc(g.name) + '</div><div class="hook">' + esc(g.hook) + '</div></div>'; }).join('') +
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
    if(!gate) return;
    var ok = localStorage.getItem('dp-adult') === '1';
    if(ok) gate.hidden = true;
    else gate.hidden = false;
    if(chk && yes){
      chk.addEventListener('change', function(){ yes.disabled = !chk.checked; yes.classList.toggle('off', !chk.checked); });
    }
    if(yes) yes.addEventListener('click', function(){ localStorage.setItem('dp-adult','1'); gate.hidden = true; });
    if(no) no.addEventListener('click', function(){ location.href = 'https://www.google.com'; });
  }

  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', function(){ render(); initGate(); });
  } else {
    render(); initGate();
  }
})();
