// The plan lives after the # in the link, so it stays in this browser.
(function () {
  var el = function (id) { return document.getElementById(id); };
  var raw = location.hash.slice(1);
  try {
    if (!raw || raw.length > 8000 || !/^[\w-]+$/.test(raw)) throw 0;
    var bytes = Uint8Array.from(atob(raw.replace(/-/g, '+').replace(/_/g, '/')), function (c) { return c.charCodeAt(0); });
    var plan = JSON.parse(new TextDecoder().decode(bytes));
    if (!Array.isArray(plan.s) || !plan.s.length || plan.s.length > 6) throw 0;
    el('name').textContent = String(plan.n || 'Bar crawl').slice(0, 80);
    el('intro').textContent = plan.s.length + ' stops, planned with Barhound.';
    plan.s.forEach(function (s, i) {
      var li = document.createElement('li'), n = document.createElement('span'), box = document.createElement('div');
      n.className = 'n'; n.textContent = i + 1;
      var b = document.createElement('b'); b.textContent = String(s.n).slice(0, 120);
      var a = document.createElement('a');
      a.href = 'https://maps.apple.com/?ll=' + Number(s.y) + ',' + Number(s.x) + '&q=' + encodeURIComponent(String(s.n).slice(0, 120));
      a.textContent = String(s.a || 'Open in Maps').slice(0, 160);
      box.append(b, document.createElement('br'), a); li.append(n, box); el('stops').append(li);
    });
    el('open').href = 'barhound://crawl#' + raw; el('open').hidden = false; el('hint').hidden = false;
  } catch (e) {
    el('name').textContent = "This crawl link doesn't work";
    el('intro').textContent = 'It may have been cut off. Ask for it to be sent again.';
  }
})();
