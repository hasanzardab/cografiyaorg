
// Əsas səhifə: Günün coğrafi faktı
(function () {
    'use strict';

    var box = document.getElementById('daily-fact');
    if (!box) return;

    var textEl = box.querySelector('[data-fact-text]');
    var tagEl = box.querySelector('[data-fact-tag]');
    var dateEl = box.querySelector('[data-fact-date]');

    var MONTHS = [
        'yanvar', 'fevral', 'mart', 'aprel',
        'may', 'iyun', 'iyul', 'avqust',
        'sentyabr', 'oktyabr', 'noyabr', 'dekabr'
    ];

    var pool = null;
    var shownDay = '';

    function pad(n) {
        return (n < 10 ? '0' : '') + n;
    }

    // Azərbaycan vaxtı (UTC+4)
    function bakuDate() {
        var d = new Date(Date.now() + 4 * 60 * 60 * 1000);

        return {
            iso: d.getUTCFullYear() + '-' +
                pad(d.getUTCMonth() + 1) + '-' +
                pad(d.getUTCDate()),

            md: pad(d.getUTCMonth() + 1) + '-' +
                pad(d.getUTCDate()),

            day: Math.floor(Date.UTC(
                d.getUTCFullYear(),
                d.getUTCMonth(),
                d.getUTCDate()
            ) / 864e5),

            year: d.getUTCFullYear(),
            month: d.getUTCMonth(),
            date: d.getUTCDate()
        };
    }

    function render() {
        if (!pool) return;

        var today = bakuDate();

        if (today.iso === shownDay) return;

        var all = pool.base.concat(pool.dyn);

        // Bugünün tarixinə uyğun faktı tap
        var pinned = all.filter(function (f) {
            return f.date === today.iso ||
                   f.date === today.md;
        })[0];

        // Tarixli faktlar adi növbəyə daxil edilmir
        var rotation = all.filter(function (f) {
            return !f.date;
        });

        var fact = pinned ||
            rotation[today.day % (rotation.length || 1)];

        if (!fact || !fact.text) return;

        textEl.textContent = fact.text;
        tagEl.textContent = fact.tag || 'Coğrafiya';

        dateEl.textContent =
            today.date + ' ' +
            MONTHS[today.month] + ' ' +
            today.year;

        box.hidden = false;
        shownDay = today.iso;
    }

    var statics = fetch(
        'data/facts.json?t=' + Date.now(),
        { cache: 'no-store' }
    )
        .then(function (r) {
            if (!r.ok) throw new Error('Faktlar yüklənmədi');
            return r.json();
        })
        .then(function (d) {
            return (Array.isArray(d.items) ? d.items : [])
                .filter(function (f) {
                    return f && f.text;
                });
        })
        .catch(function () {
            return [];
        });

    var app = window.appContent ? window.appContent.list('facts.json', 'items') : Promise.resolve([]);

    var dynamic = (
        window.siteContent
            ? window.siteContent.load('fact')
            : Promise.resolve([])
    )
        .then(function (l) {
            return l.filter(function (f) {
                return f &&
                    typeof f.text === 'string' &&
                    f.text;
            });
        })
        .catch(function () {
            return [];
        });

    Promise.all([statics, dynamic, app]).then(function (r) {
        // tətbiqdəki fakt eyni id-li sayt faktını əvəz edir
        var byId = new Map();
        r[0].concat(r[2].filter(function (f) { return f.text; })).forEach(function (f) { byId.set(f.id || f.text, f); });
        pool = {
            base: Array.from(byId.values()),
            dyn: r[1]
        };
        render();
    });

    document.addEventListener('visibilitychange', function () {
        if (!document.hidden) render();
    });

    setInterval(render, 10 * 60 * 1000);

})();
