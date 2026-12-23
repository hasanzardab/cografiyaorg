// Başlıqdakı bildiriş zəngi: son testlər, oyunlar, məqalə və dərslər.
// Siyahı data/*.json fayllarından və admin panelindən əlavə edilənlərdən avtomatik yığılır.
(function () {
    'use strict';
    const toggle = document.getElementById('mobile-menu-btn');
    if (!toggle || document.getElementById('notify')) return;

    const SEEN = 'cografiya-seen-updates';
    const API = 'https://rhdfijmephdocxksfsix.supabase.co/rest/v1/site_content';
    const KEY = 'sb_publishable_GLEkQjz6m-XjYBF4u6lySA_feJMRsU8';
    const PER_GROUP = 4;

    const el = (tag, cls, text) => {
        const node = document.createElement(tag);
        if (cls) node.className = cls;
        if (text) node.textContent = text;
        return node;
    };

    const wrap = el('div', 'notify ml-auto xl:ml-0 shrink-0');
    wrap.id = 'notify';
    const btn = el('button', 'notify-btn');
    btn.type = 'button';
    btn.setAttribute('aria-label', 'Yeniliklər');
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-controls', 'notify-panel');
    btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>';
    const badge = el('span', 'notify-badge');
    badge.hidden = true;
    btn.appendChild(badge);
    const panel = el('div', 'notify-panel');
    panel.id = 'notify-panel';
    panel.hidden = true;
    panel.appendChild(el('p', 'notify-title', 'Yeniliklər'));
    panel.appendChild(el('p', 'notify-empty', 'Yüklənir…'));
    wrap.append(btn, panel);
    toggle.parentElement.before(wrap);

    let ids = [];
    function seen() {
        try { return JSON.parse(localStorage.getItem(SEEN)) || []; } catch (e) { return []; }
    }
    function markSeen() {
        badge.hidden = true;
        try { localStorage.setItem(SEEN, JSON.stringify(ids)); } catch (e) { /* yaddaş bağlıdır */ }
    }

    function open(state) {
        panel.hidden = !state;
        btn.setAttribute('aria-expanded', String(state));
        if (state && ids.length) markSeen();
    }
    btn.addEventListener('click', () => open(panel.hidden));
    document.addEventListener('click', e => { if (!wrap.contains(e.target)) open(false); });
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && !panel.hidden) { open(false); btn.focus(); }
    });

    const json = url => fetch(url, { cache: 'no-store' }).then(r => r.ok ? r.json() : {}).catch(() => ({}));
    const items = d => Array.isArray(d && d.items) ? d.items : [];
    const admin = fetch(API + '?kind=in.(exam,article,lesson)&published=eq.true&select=kind,id,data,created_at&order=created_at.desc&limit=30',
        { headers: { apikey: KEY, Authorization: 'Bearer ' + KEY }, cache: 'no-store' })
        .then(r => r.ok ? r.json() : []).catch(() => []);

    const day = v => /^\d{4}-\d{2}-\d{2}/.test(v || '') ? v.slice(0, 10) : '';
    const newestFirst = (a, b) => b.date.localeCompare(a.date);
    function unique(list) {
        const got = new Set();
        return list.filter(x => x.title && !got.has(x.id) && got.add(x.id)).slice(0, PER_GROUP);
    }

    Promise.all([json('/data/tests.json'), json('/data/games.json'), json('/data/articles.json'), json('/data/lessons.json'), admin])
        .then(([tests, games, articles, lessons, rows]) => {
            const mine = kind => (Array.isArray(rows) ? rows : []).filter(r => r.kind === kind && r.data);
            const read = (kind, x, id, date) => ({
                id: kind + ':' + (id || x.id || x.youtube || x.title),
                title: x.title,
                date: day(date || x.date),
                url: kind === 'exam' ? '/quizzes.html?exam=' + encodeURIComponent(id || x.id)
                    : kind === 'article' ? '/articles.html' : '/articles.html#dersler'
            });
            const groups = [
                ['Təqvim', '📅', [{ id: 'page:istehsalat-teqvimi-2027', title: '2027-ci il istehsalat təqvimi', date: '2026-12-23', url: '/istehsalat-teqvimi.html' }]],
                ['Testlər', '📝', unique(mine('exam').map(r => read('exam', r.data, r.id, r.created_at))
                    .concat(items(tests).map(x => read('exam', x))))],
                // games.json: siyahının sonundakı oyun ən yenidir
                ['Oyunlar', '🎮', unique(items(games).slice().reverse().map(g => ({
                    id: 'game:' + g.id, title: g.title, date: '',
                    url: /^[\w\-./]+\.html(#.*)?$/.test(g.url || '') ? '/' + g.url : '/tools.html'
                })))],
                ['Məqalə və dərslər', '📚', unique(mine('article').map(r => read('article', r.data, r.id, r.data.date || r.created_at))
                    .concat(mine('lesson').map(r => read('lesson', r.data, r.id, r.data.date || r.created_at)),
                        items(articles).map(x => read('article', x)),
                        items(lessons).map(x => read('lesson', x)))
                    .sort(newestFirst))]
            ].filter(g => g[2].length);

            panel.replaceChildren(el('p', 'notify-title', 'Yeniliklər'));
            if (!groups.length) {
                panel.appendChild(el('p', 'notify-empty', 'Yeniliklər yüklənmədi. Səhifəni yeniləyin.'));
                return;
            }
            const old = new Set(seen());
            groups.forEach(([name, icon, list]) => {
                panel.appendChild(el('p', 'notify-group', icon + ' ' + name));
                list.forEach(x => {
                    const a = el('a', 'notify-item' + (old.has(x.id) ? '' : ' is-new'));
                    a.href = x.url;
                    a.appendChild(el('span', '', x.title));
                    if (x.date) a.appendChild(el('small', '', x.date.split('-').reverse().join('.')));
                    panel.appendChild(a);
                    ids.push(x.id);
                });
            });
            const fresh = ids.filter(id => !old.has(id)).length;
            badge.textContent = fresh > 9 ? '9+' : String(fresh);
            badge.hidden = !fresh;
            btn.setAttribute('aria-label', fresh ? 'Yeniliklər: ' + fresh + ' yeni' : 'Yeniliklər');
            if (!panel.hidden) markSeen();
        });
})();
