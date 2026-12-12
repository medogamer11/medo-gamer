/* Medo Gamer - homepage grouping + featured/logo touch-ups */
(function () {
  var GROUPS = [
    { t: 'ألعاب وشحن', n: ['شحن ببجي موبايل','شحن فري فاير','بطاقات روبلوكس','موبايل ليجند','شحن efootball','شحن لعبه براول ستار','شحن لعبه FC 2026 فيفا','بطاقات بلايستيشن','بطاقات فالورانت','بطاقات EA','بطاقات يلا لودو','بطاقات جواكر'] },
    { t: 'تطبيقات واشتراكات', n: ['حسابات نتفليكس','اشتراكات ChatGPT','اشتراكات Spotify','شحن كوينز تيك توك','توثيق المنصات','ترويج التيك توك','باقات فودافون','بطاقات أبل','بطاقات جوجل بلاي','بطاقات هواوي','بطاقات Xbox','رازر جولد'] }
  ];
  var LOGO = '<svg viewBox="0 0 320 200" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" style="display:block">'
    + '<defs><radialGradient id="mgbg" cx="50%" cy="38%" r="75%"><stop offset="0" stop-color="#10305e"/><stop offset="0.6" stop-color="#08162b"/><stop offset="1" stop-color="#040913"/></radialGradient>'
    + '<linearGradient id="mggold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3c4"/><stop offset="0.5" stop-color="#f0c35e"/><stop offset="1" stop-color="#b8862a"/></linearGradient>'
    + '<linearGradient id="mgring" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6fd0ff"/><stop offset="1" stop-color="#2f6bff"/></linearGradient>'
    + '<filter id="mgglow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>'
    + '<rect width="320" height="200" fill="url(#mgbg)"/>'
    + '<path d="M0 150 L70 150 L90 170 L320 170" fill="none" stroke="#2f8cff" stroke-width="1" opacity="0.25"/>'
    + '<path d="M320 40 L260 40 L242 22 L0 22" fill="none" stroke="#2f8cff" stroke-width="1" opacity="0.25"/>'
    + '<polygon points="160,14 202,38 202,86 160,110 118,86 118,38" fill="rgba(10,30,60,0.55)" stroke="url(#mgring)" stroke-width="3" stroke-linejoin="round" filter="url(#mgglow)"/>'
    + '<text x="160" y="77" text-anchor="middle" font-family="Cairo,system-ui,sans-serif" font-weight="900" font-size="40" fill="url(#mggold)">MG</text>'
    + '<text x="160" y="142" text-anchor="middle" font-family="Cairo,system-ui,sans-serif" font-weight="900" font-size="25" fill="#f2f8ff" letter-spacing="2" filter="url(#mgglow)">MEDO GAMER</text>'
    + '<rect x="60" y="154" width="200" height="2" rx="1" fill="url(#mgring)" opacity="0.9"/>'
    + '<text x="160" y="177" text-anchor="middle" font-family="Cairo,system-ui,sans-serif" font-weight="700" font-size="10.5" fill="#8cc3ff" letter-spacing="4">GAMING COMMUNITY</text>'
    + '</svg>';
  var css = '.mg-gh{grid-column:1/-1;display:flex;align-items:center;gap:10px;background:linear-gradient(90deg,var(--card),#0f1722);border:1px solid var(--line);border-radius:14px;padding:12px 16px;font-size:19px;font-weight:800;color:#eaf2ff;margin:8px 0 2px}.mg-gh:before{content:"";width:5px;height:22px;border-radius:3px;background:var(--blue);flex:none}.an-feat .an-art.wa{padding:0;background:#040913;border:0;box-shadow:none}.an-feat .an-art.wa:after{display:none}.an-art.wa svg{display:block;width:100%;height:100%}'
  +'.md-heroimg{object-fit:cover!important}.mg-ticker{position:relative;overflow:hidden;height:26px;display:flex;align-items:center;direction:ltr;background:linear-gradient(90deg,rgba(47,107,255,.22),rgba(111,208,255,.10) 50%,rgba(47,107,255,.22));border-top:1px solid rgba(111,208,255,.28);border-bottom:1px solid rgba(111,208,255,.16)}.mg-ticker-track{display:flex;flex:0 0 auto;white-space:nowrap;animation:mg-mq 30s linear infinite;will-change:transform}.mg-tk-half{display:inline-flex;align-items:center;gap:10px;padding-left:34px;font:800 13px/1 Cairo,system-ui,sans-serif;color:#cfe6ff;letter-spacing:.3px;text-shadow:0 0 10px rgba(111,208,255,.35)}.mg-tk-half b{color:#6fd0ff;font-weight:700;text-shadow:0 0 8px rgba(111,208,255,.6)}@keyframes mg-mq{from{transform:translateX(0)}to{transform:translateX(-50%)}}@media (prefers-reduced-motion:reduce){.mg-ticker-track{animation:none;transform:none}.mg-tk-half+.mg-tk-half{display:none}}.an-head{height:auto!important}.an-feat .an-fcard.wa{grid-column:1/-1!important;display:grid;grid-template-columns:320px 1fr;grid-template-rows:auto auto auto;align-items:center;column-gap:26px;row-gap:6px;padding:16px 22px}.an-feat .an-fcard.wa .an-art.wa{grid-column:1;grid-row:1/4;width:320px!important;height:200px!important;border-radius:14px;overflow:hidden}.an-feat .an-fcard.wa h3{grid-column:2;grid-row:1;margin:0}.an-feat .an-fcard.wa p{grid-column:2;grid-row:2;margin:0}.an-feat .an-fcard.wa .an-btn{grid-column:2;grid-row:3;justify-self:start;width:auto}@media (max-width:640px){.an-feat .an-fcard.wa{grid-template-columns:1fr;row-gap:8px;padding:12px}.an-feat .an-fcard.wa .an-art.wa{grid-column:1;grid-row:1;width:100%!important;height:auto!important;aspect-ratio:16/10}.an-feat .an-fcard.wa h3{grid-column:1;grid-row:2}.an-feat .an-fcard.wa p{grid-column:1;grid-row:3}.an-feat .an-fcard.wa .an-btn{grid-column:1;grid-row:4;width:100%}}'
  function norm(s) { return (s || '').replace(/\s+/g, ' ').trim(); }
  function cards(sel) { return [].slice.call(document.querySelectorAll(sel)); }

  function group() {
    var grid = document.querySelector('.an-grid.c');
    if (!grid || grid.getAttribute('data-mg') === '1') return;
    var list = cards('.an-grid.c .an-ccard');
    if (list.length < 10) return;
    grid.setAttribute('data-mg', '1');
    var map = {}, sell = [];
    list.forEach(function (c) { var t = norm(c.textContent); if (t.indexOf('اعرض حسابك') >= 0) sell.push(c); else map[t] = c; });
    var frag = document.createDocumentFragment();
    function head(t) { var d = document.createElement('div'); d.className = 'mg-gh'; d.textContent = t; return d; }
    GROUPS.forEach(function (g) {
      frag.appendChild(head(g.t));
      g.n.forEach(function (nm) { if (map[nm]) { frag.appendChild(map[nm]); delete map[nm]; } });
    });
    frag.appendChild(head('حسابات وخدمات'));
    sell.forEach(function (c) { frag.appendChild(c); });
    var rest = Object.keys(map);
    if (rest.length) { frag.appendChild(head('أقسام تانية')); rest.forEach(function (k) { frag.appendChild(map[k]); }); }
    grid.appendChild(frag);
    cards('h2.an-sec').forEach(function (h) { if (norm(h.textContent).indexOf('التصنيفات') === 0) h.style.display = 'none'; });
    cards('.an-ticker').forEach(function (t) { t.style.display = 'none'; });
    cards('section.an-page').forEach(function (sec) {
      var p = sec.querySelector('.an-grid.p');
      if (p && p.children.length >= 20) sec.style.display = 'none';
    });
  }

  function decorate() {
    var feat = document.querySelector('.an-feat');
    if (!feat) return;
    var ff = cards('button.an-ccard').filter(function (b) { return norm(b.textContent).indexOf('شحن فري فاير') >= 0; })[0];
    var hw = cards('.an-feat .an-fcard').filter(function (c) { return norm(c.textContent).indexOf('هواوي') >= 0; })[0];
    if (hw && ff && hw.getAttribute('data-ff') !== '1') {
      hw.setAttribute('data-ff', '1');
      var im = hw.querySelector('img'), fim = ff.querySelector('img');
      if (im && fim && fim.getAttribute('src')) { im.setAttribute('src', fim.getAttribute('src')); im.setAttribute('alt', 'Free Fire'); }
      var h3 = hw.querySelector('h3'); if (h3) h3.textContent = 'شحن فري فاير';
      var p = hw.querySelector('p'); if (p) p.textContent = 'جواهر وشدات لحسابك في دقايق';
      var b = hw.querySelector('button'); if (b) b.textContent = 'اشحن الآن ←';
      hw.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); ff.click(); }, true);
    }
    var art = feat.querySelector('.an-art.wa');
    if (art && art.getAttribute('data-logo') !== '1') { art.setAttribute('data-logo', '1'); art.innerHTML = LOGO; }
  }

  var TK = 'Medo Gamer <b>✦</b> 01557476362 <b>✦</b>';
  var HIDE_CARDS = ['شحن ببجي موبايل', 'شحن فري فاير', 'بطاقات روبلوكس'];

  function ticker() {
    var head = document.querySelector('.an-head');
    if (!head || head.querySelector('.mg-ticker')) return;
    var d = document.createElement('div');
    d.className = 'mg-ticker';
    d.setAttribute('aria-label', 'Medo Gamer 01557476362');
    d.innerHTML = '<div class="mg-ticker-track"><span class="mg-tk-half">' + TK + '</span><span class="mg-tk-half" aria-hidden="true">' + TK + '</span></div>';
    head.appendChild(d);
  }

  function home() {
    if (!document.querySelector('.an-feat')) return;
    var hs = document.querySelectorAll('h1.an-h1.hero, p.an-sub');
    for (var i = 0; i < hs.length; i++) { if (hs[i].style.display !== 'none') hs[i].style.display = 'none'; }
    var cs = document.querySelectorAll('.an-grid.c .an-ccard');
    for (var j = 0; j < cs.length; j++) {
      if (cs[j].style.display === 'none') continue;
      var t = norm(cs[j].textContent);
      for (var k = 0; k < HIDE_CARDS.length; k++) {
        if (t.indexOf(HIDE_CARDS[k]) === 0) { cs[j].style.display = 'none'; break; }
      }
    }
  }

  function hero() {
    if (!document.querySelector('.an-feat')) return;
    var im = document.querySelector('img.md-heroimg');
    if (!im || im.getAttribute('data-mg') === '1') return;
    im.setAttribute('data-mg', '1');
    im.setAttribute('src', '/medo-gamer/photos/hero-ff.jpg');
    im.setAttribute('alt', 'Medo Gamer Store');
  }

  function boot() {
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    var run = function () { group(); decorate(); ticker(); home(); hero(); };
    run();
    var t = null;
    new MutationObserver(function () {
      if (t) return;
      t = setTimeout(function () { t = null; run(); }, 150);
    }).observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
