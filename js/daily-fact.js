// Əsas səhifə: "Günün coğrafi faktı". Hər gün (yerli vaxtla gecə yarısı) avtomatik növbəti fakta keçir.
// Fakt siyahısı: data/facts.json + admin paneldən əlavə edilənlər (js/dynamic.js).
// Admin faktında tarix (YYYY-MM-DD) yazılıbsa, həmin gün məhz o fakt göstərilir; yoxdursa ümumi növbəyə qoşulur.
(function () {
    'use strict';
    var box = document.getElementById('daily-fact');
    if (!box) return;
    var textEl = box.querySelector('[data-fact-text]');
    var tagEl = box.querySelector('[data-fact-tag]');
    var dateEl = box.querySelector('[data-fact-date]');
    var MONTHS = ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avqust', 'sentyabr', 'oktyabr', 'noyabr', 'dekabr'];
    var pool = null, shownDay = '';

    function pad(n) { return (n < 10 ? '0' : '') + n; }
    function isoToday() { var d = new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
    function dayNumber() { var d = new Date(); return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); }

    function render() {
        if (!pool) return;
        var today = isoToday();
        if (today === shownDay) return;
        var pinned = pool.dyn.filter(function (f) { return f.date === today; })[0];
        var rotation = pool.base.concat(pool.dyn.filter(function (f) { return !f.date; }));
        var fact = pinned || rotation[dayNumber() % (rotation.length || 1)];
        if (!fact || !fact.text) return;
        textEl.textContent = fact.text;
        tagEl.textContent = fact.tag || 'Coğrafiya';
        var d = new Date();
        dateEl.textContent = d.getDate() + ' ' + MONTHS[d.getMonth()] + ' ' + d.getFullYear();
        box.hidden = false;
        shownDay = today;
    }

    var statics = fetch('data/facts.json?t=' + Date.now(), { cache: 'no-store' })
        .then(function (r) { if (!r.ok) throw 0; return r.json(); })
        .then(function (d) { return (Array.isArray(d.items) ? d.items : []).filter(function (f) { return f && f.text; }); })
        .catch(function () { return []; });
    var dynamic = (window.siteContent ? window.siteContent.load('fact') : Promise.resolve([]))
        .then(function (l) { return l.filter(function (f) { return f && typeof f.text === 'string' && f.text; }); })
        .catch(function () { return []; });

    Promise.all([statics, dynamic]).then(function (r) {
        pool = { base: r[0], dyn: r[1] };
        render();
    });
    // Səhifə açıq qalıbsa gecə yarısından sonra yenilə
    document.addEventListener('visibilitychange', function () { if (!document.hidden) render(); });
    setInterval(render, 10 * 60 * 1000);
})();
