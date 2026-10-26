// İnteraktiv Alətlər > Oyunlar bölməsi (tools.html): kartlar data/games.json-dan oxunur
(function () {
    'use strict';
    const grid = document.getElementById('games-grid');
    if (!grid) return;
    const filters = document.getElementById('game-filters');

    const GROUPS = { all: 'Hamısı', xerite: 'Xəritə tapmacaları', quiz: 'Quiz oyunları', tesadufi: 'Təsadüfi' };
    const LEVELS = {
        'Sürət': 'bg-rose-100 text-rose-800', 'Çətin': 'bg-rose-100 text-rose-800',
        'Təsadüfi': 'bg-amber-100 text-amber-800', 'Klassik': 'bg-ocean-100 text-ocean-800'
    };
    let items = [];

    function safeUrl(u) {
        return (typeof u === 'string' && /^[\w\-./]+\.html(#.*)?$/.test(u)) ? u : 'tools.html#oyunlar';
    }

    function card(g) {
        const a = document.createElement('a');
        a.href = safeUrl(g.url);
        a.className = 'game-card group flex flex-col bg-slate-50 border border-slate-200 rounded-2xl p-5 shadow-sm hover:border-geo-500/60 hover:shadow-md transition';
        a.dataset.group = g.group || '';

        const top = document.createElement('div');
        top.className = 'flex items-center justify-between mb-3';
        const ic = document.createElement('span');
        ic.className = 'w-11 h-11 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-xl';
        ic.setAttribute('aria-hidden', 'true');
        ic.textContent = g.icon || '🎮';
        const lv = document.createElement('span');
        lv.className = 'px-2.5 py-1 rounded-lg text-[10px] font-bold ' + (LEVELS[g.level] || 'bg-slate-100 text-slate-700');
        lv.textContent = g.level || 'Oyun';
        top.append(ic, lv);

        const code = document.createElement('div');
        code.className = 'text-[10px] font-black uppercase tracking-wider text-geo-600 mb-1';
        code.textContent = g.code || '';
        const h = document.createElement('h3');
        h.className = 'text-base font-bold text-slate-900 group-hover:text-geo-700 transition';
        h.textContent = g.title;
        const p = document.createElement('p');
        p.className = 'text-xs text-slate-600 leading-relaxed mt-2 mb-4 flex-grow';
        p.textContent = g.description || '';
        const go = document.createElement('span');
        go.className = 'text-xs font-bold text-geo-600';
        go.textContent = g.cta || 'Oyuna başla →';

        a.append(top, code, h, p, go);
        return a;
    }

    function render(group) {
        const list = group === 'all' ? items : items.filter(g => g.group === group);
        if (!list.length) {
            const p = document.createElement('p');
            p.className = 'text-sm text-slate-500 text-center py-8 sm:col-span-2 lg:col-span-3';
            p.textContent = 'Bu kateqoriyada oyun yoxdur.';
            grid.replaceChildren(p);
            return;
        }
        grid.replaceChildren(...list.map(card));
    }

    function buildFilters() {
        if (!filters) return;
        const present = new Set(items.map(g => g.group));
        const btns = Object.keys(GROUPS).filter(k => k === 'all' || present.has(k)).map(k => {
            const b = document.createElement('button');
            b.type = 'button';
            b.dataset.group = k;
            b.textContent = GROUPS[k];
            return b;
        });
        function paint(active) {
            btns.forEach(b => {
                const on = b.dataset.group === active;
                b.setAttribute('aria-pressed', String(on));
                b.className = 'px-4 py-2 text-xs font-bold rounded-xl transition ' +
                    (on ? 'bg-geo-600 text-white shadow-md' : 'bg-slate-100 text-slate-600 hover:bg-slate-200');
            });
        }
        btns.forEach(b => b.addEventListener('click', () => { paint(b.dataset.group); render(b.dataset.group); }));
        filters.replaceChildren(...btns);
        paint('all');
    }

    fetch('data/games.json?t=' + Date.now(), { cache: 'no-store' })
        .then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
        .then(data => {
            items = (Array.isArray(data.items) ? data.items : []).filter(g => g && g.title);
            if (!items.length) throw new Error('boş');
            buildFilters();
            render('all');
        })
        .catch(() => {
            const p = document.createElement('p');
            p.className = 'text-sm text-slate-500 text-center py-8 sm:col-span-2 lg:col-span-3';
            p.textContent = 'Oyunlar yüklənmədi. Səhifəni yeniləyin.';
            grid.replaceChildren(p);
        });
})();
