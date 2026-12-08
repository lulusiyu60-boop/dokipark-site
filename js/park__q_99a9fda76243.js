// Direct main page - no age gate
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

  function start(){
    render();
  }

  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
