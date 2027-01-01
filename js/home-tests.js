// Əsas səhifə: son əlavə edilmiş testlər (data/tests.json)
// Kartlar imtahanlardır (cat: "imtahan"): `meta` və `url` sahələri istifadə olunur.
(function () {
    'use strict';
    const list = document.getElementById('home-tests-list');
    if (!list) return;

    // Kartlar növbə ilə rənglənir
    const COLORS = [['#be185d', '#831843'], ['#0369a1', '#1e3a8a'], ['#047857', '#134e4a'], ['#6d28d9', '#4c1d95']];

    function buildCard(t, i) {
        const [from, to] = COLORS[i % COLORS.length];
        const a = document.createElement('a');
        a.href = (typeof t.url === 'string' && /^quizzes\.html(\?[\w=&%-]*)?$/.test(t.url)) ? t.url : 'quizzes.html';
        a.className = 'home-test';
        a.style.backgroundImage = 'linear-gradient(140deg,' + from + ',' + to + ')';

        const add = (tag, cls, text) => {
            if (!text) return;
            const el = document.createElement(tag);
            el.className = cls;
            el.textContent = text;
            a.appendChild(el);
        };
        add('span', 'home-test-meta', t.meta);
        add('h3', '', t.title);
        add('p', 'line-clamp-2', t.description);
        add('span', 'home-game-go', 'Testə başla');
        return a;
    }

    // Admin panelindən əlavə edilən imtahanlar (js/dynamic.js) statik data/tests.json kartlarının önünə düşür
    function dynamicCards() {
        if (!window.siteContent) return Promise.resolve([]);
        return window.siteContent.load('exam').then(list => list.filter(ex => ex.title).map(ex => ({
            tombstone: ex.tombstone,
            id: ex.id, title: ex.title, cat: 'imtahan', url: 'quizzes.html?exam=' + ex.id,
            meta: (ex.questions ? ex.questions.length + ' sual' : '') + (ex.time ? ' · ' + Math.round(ex.time / 60) + ' dəq' : ''),
            description: ex.desc || ''
        }))).catch(() => []);
    }

    Promise.all([
        fetch('data/tests.json?t=' + Date.now(), { cache: 'no-store' }).then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); }),
        dynamicCards(),
        window.appContent ? window.appContent.list('tests.json', 'tests') : []
    ])
        .then(([data, dyn, app]) => {
            const site = Array.isArray(data.items) ? data.items : [];
            const known = new Set(site.map(t => t.id));
            const fresh = app.filter(t => !known.has(t.id)).reverse().map(t => ({
                id: t.id, title: t.title, cat: 'imtahan', url: 'quizzes.html?exam=' + encodeURIComponent(t.id),
                meta: (t.questions || []).length + ' sual' + (t.timeSec ? ' · ' + Math.round(t.timeSec / 60) + ' dəq' : ''),
                description: t.desc || ''
            }));
            const base = fresh.concat(site);
            const seen = new Set(dyn.map(t => t.id));
            const items = dyn.filter(t => !t.tombstone).concat(base.filter(t => !seen.has(t.id))).filter(t => t && t.title && t.cat).slice(0, 4);
            if (!items.length) throw new Error('boş');
            list.replaceChildren(...items.map(buildCard));
        })
        .catch(() => {
            list.innerHTML = '';
            const p = document.createElement('p');
            p.className = 'text-xs text-slate-500';
            p.append('Testlər yüklənmədi. ');
            const a = document.createElement('a');
            a.href = 'quizzes.html';
            a.className = 'font-bold text-ocean-600 hover:underline';
            a.textContent = 'Sınaq səhifəsinə keçin';
            p.appendChild(a);
            list.appendChild(p);
        });
})();
