(function(){
  function esc(s){
    return String(s||'').replace(/[&<>"']/g, function(c){
      return {'&':'&','<':'<','>':'>','"':'"',"'":'&#39;'}[c];
    });
  }
  function render(){
    var games = window.PARK_GAMES || [];
    var live = games.filter(function(g){ return !g.soon; });
    var soon = games.filter(function(g){ return g.soon; });
    var html = live.map(function(g){
      var href = g.url || ('games/' + g.id + '.html');
      return '<a class="card" href="' + esc(href) + '">' +
        '<div class="name">' + esc(g.name) + '</div>' +
        '<div class="hook">' + esc(g.hook || '') + '</div>' +
        (g.tags ? '<div class="tags">' + g.tags.map(esc).join(' · ') + '</div>' : '') +
        '</a>';
    }).join('');
    if(soon.length){
      html += '<div style="margin-top:1.5rem;opacity:0.6"><div style="margin-bottom:0.5rem">待上线</div>' +
        soon.map(function(g){
          return '<div class="card" style="opacity:0.5;pointer-events:none"><div class="name">' + esc(g.name) + '</div><div class="hook">' + esc(g.hook||'') + '</div></div>';
        }).join('') + '</div>';
    }
    var el = document.getElementById('games');
    if(el) el.innerHTML = html;
  }
  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', render);
  } else {
    render();
  }
})();
