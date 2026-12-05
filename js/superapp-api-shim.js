/* Super G static API shim for GitHub Pages (no backend).
   Intercepts same-origin /api/* so uncaught fetch errors do not appear.
   Does not load gx/brain.js. Graceful local answers only. */
(function(){
  if (window.__superappShim) return; window.__superappShim = 1;
  var BOTS = window.GX_STATIC_BOTS = [
    {id:'superg', name:'🐲 Super G', role:'Główny bot D7 DJ · Super G'},
    {id:'dragon-sales', name:'🤖 Dragon Sprzedawca SI', role:'Pomoc w wyborze wersji i płatności (PL/EN/DE/ES/FR/UA)'},
    {id:'ghost', name:'🐲 Ghost X G', role:'Czat AI DJ DaX (offline/online)'},
    {id:'dj777', name:'🧠 DJ 777 SI', role:'Porady DJ, BPM, miks'},
    {id:'botd', name:'😈 Bot D „Daniel”', role:'Super-bot 7D'},
    {id:'djmix', name:'🎛 DJ Mix', role:'Setlisty i przejścia'},
    {id:'radiokali', name:'📻 Radio Kali', role:'Stacje radiowe i gatunki'},
    {id:'visualizer', name:'🌌 Visualizer', role:'MilkDrop, 3D, rekin'},
    {id:'autoboty', name:'🤖 Autoboty AI SI', role:'Opis imprezy, Playlista, Post FB, Plan dnia, Tekst rap'}
  ];
  var LIVE = 'https://danieldydo-cyber.github.io/super-x-g/superapp.html';
  function J(o,s){ return new Response(JSON.stringify(o), {status:s||200, headers:{'Content-Type':'application/json'}}); }
  function localAnswer(q, bot){
    var s = String(q||'').toLowerCase();
    var a;
    if (/blik|przelew|iban|wesprzyj|płat|platn|support|donate/.test(s))
      a = 'Wesprzyj dobrowolnie: BLIK na telefon 730 377 357 (tytuł/kod D7-ZWW3) albo przelew Nest Bank IBAN PL45 1870 1045 2083 1058 7576 0001, odbiorca Daniel Dydo, BIC NESBPLPW. Aplikacje są darmowe.';
    else if (/pobierz|apk|download|aplikac|iphone|ipad|android/.test(s))
      a = 'Przycisk „Pobierz aplikację” pobiera APK Super G na Androida. Na iPhone/iPad: otwórz stronę w Safari → Udostępnij → Dodaj do ekranu początkowego. D7 DJ Studio: dloop.html (też APK w folderze downloads).';
    else if (/christmas|święt|swiat|xmas|berlin|jingle|techno/.test(s))
      a = 'DJ DaX Berlin Christmas Techno: oryginalne pętle 126–130 BPM (dzwonki, sleigh-bell, staby) w karcie poniżej i w DLoop (Style Core, Smart Ritmus, bank sampli, boty). Synteza, bez cudzych nagrań.';
    else if (/radio|stacj|kali|play/.test(s))
      a = 'Kali Radio: wybierz stację i naciśnij ▶ — startuje dokładnie 1 stacja (bez autoodtwarzania). ⛶ to pełny ekran wizualizacji, Esc zamyka.';
    else if (/bpm|miks|mix|loop|pętl|petl/.test(s))
      a = 'W DLoop (dloop.html) masz mixer, Style Core, Smart Ritmus i bank sampli. Play startuje 1 ścieżkę. Super DJ Loops: superdj.html.';
    else
      a = 'Jestem Super G w trybie statycznym (GitHub Pages — bez serwera API). Mogę podpowiedzieć: BLIK 730 377 357, pobieranie aplikacji, radio, pętle świąteczne, DLoop. Napisz, czego potrzebujesz.';
    return {ok:true, bot: bot||'superg', answer: a, source:'static-pages'};
  }
  var F = window.fetch.bind(window);
  window.fetch = function(u,o){
    var url;
    try { url = new URL(typeof u==='string'?u:u.url, location.href); }
    catch(e){ return F(u,o); }
    if (url.origin !== location.origin) return F(u,o);
    var p = url.pathname;
    var i = p.indexOf('/api/');
    if (i < 0) return F(u,o);
    p = p.slice(i);
    if (p === '/api/status') return Promise.resolve(J({ok:true, mode:'static-pages', backend:'static-pages', tunnel:LIVE, online:BOTS.map(function(b){return b.id;}), bots:BOTS.length, memoryBytes:0, messages:0}));
    if (p === '/api/bots') return Promise.resolve(J({ok:true, bots:BOTS, mode:'static-pages'}));
    if (p === '/api/brain' || p === '/api/chat' || p === '/api/bots/chat') {
      var b={}; try{ b=JSON.parse(o&&o.body||'{}'); }catch(e){}
      return Promise.resolve(J(localAnswer(b.q||b.message||b.prompt, b.bot)));
    }
    if (p === '/api/actions') return Promise.resolve(J({ok:true, actions:[
      {name:'status', desc:'Status aplikacji (statyczny)'},
      {name:'bots', desc:'Lista botów'}
    ]}));
    if (p === '/api/relay' || p === '/api/bot-mesh')
      return Promise.resolve(J({ok:true, queue:[], peers:[], bots:[], mode:'static-pages'}));
    if (p === '/api/activity')
      return Promise.resolve(J({ok:true, points:[], stats:{}, mode:'static-pages'}));
    if (p === '/api/build')
      return Promise.resolve(J({ok:false, error:'Tryb statyczny: App Builder wymaga serwera. Otwórz DLoop albo wklej pomysł i zbuduj lokalnie.', source:'static-pages'}));
    if (p.indexOf('/api/qr') === 0) {
      var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="140" height="140"><rect width="140" height="140" fill="#fff"/><text x="70" y="60" text-anchor="middle" font-size="11" fill="#111">Super G</text><text x="70" y="80" text-anchor="middle" font-size="8" fill="#444">GitHub Pages</text></svg>';
      return Promise.resolve(new Response(svg, {headers:{'Content-Type':'image/svg+xml'}}));
    }
    return Promise.resolve(J({ok:false, error:'static host – no backend for '+p, mode:'static-pages'}, 200));
  };
})();
