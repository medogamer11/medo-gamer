/* Medo Gamer - homepage grouping (games / apps / accounts) */
(function () {
  var GROUPS = [
    { t: 'ألعاب وشحن', n: ['شحن ببجي موبايل','شحن فري فاير','بطاقات روبلوكس','موبايل ليجند','شحن efootball','شحن لعبه براول ستار','شحن لعبه FC 2026 فيفا','بطاقات بلايستيشن','بطاقات فالورانت','بطاقات EA','بطاقات يلا لودو','بطاقات جواكر'] },
    { t: 'تطبيقات واشتراكات', n: ['حسابات نتفليكس','اشتراكات ChatGPT','اشتراكات Spotify','شحن كوينز تيك توك','توثيق المنصات','ترويج التيك توك','باقات فودافون','بطاقات أبل','بطاقات جوجل بلاي','بطاقات هواوي','بطاقات Xbox','رازر جولد'] }
  ];
  var css = '.mg-gh{grid-column:1/-1;display:flex;align-items:center;gap:10px;background:linear-gradient(90deg,var(--card),#0f1722);border:1px solid var(--line);border-radius:14px;padding:12px 16px;font-size:19px;font-weight:800;color:#eaf2ff;margin:8px 0 2px}.mg-gh:before{content:"";width:5px;height:22px;border-radius:3px;background:var(--blue);flex:none}';
  function norm(s) { return (s || '').replace(/\s+/g, ' ').trim(); }
  function apply() {
    var grid = document.querySelector('.an-grid.c');
    if (!grid || grid.getAttribute('data-mg') === '1') return;
    var cards = [].slice.call(grid.querySelectorAll('.an-ccard'));
    if (cards.length < 10) return;
    grid.setAttribute('data-mg', '1');
    var map = {}, sell = [];
    cards.forEach(function (c) { var t = norm(c.textContent); if (t.indexOf('اعرض حسابك') >= 0) sell.push(c); else map[t] = c; });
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
    [].slice.call(document.querySelectorAll('h2.an-sec')).forEach(function (h) {
      if (norm(h.textContent).indexOf('التصنيفات') === 0) h.style.display = 'none';
    });
    [].slice.call(document.querySelectorAll('.an-ticker')).forEach(function (t) { t.style.display = 'none'; });
    [].slice.call(document.querySelectorAll('section.an-page')).forEach(function (sec) {
      var p = sec.querySelector('.an-grid.p');
      if (p && p.children.length >= 20) sec.style.display = 'none';
    });
  }
  function boot() {
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    apply();
    var t = null;
    new MutationObserver(function () {
      if (t) return;
      t = setTimeout(function () { t = null; apply(); }, 120);
    }).observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
