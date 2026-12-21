// Oyunlar səhifəsi (tools.html): kartlar data/games.json-dan oxunur
(function () {
    'use strict';
    const grid = document.getElementById('games-grid');
    if (!grid) return;
    const filters = document.getElementById('game-filters');

    const GROUPS = { all: 'Hamısı', xerite: 'Xəritə tapmacaları', quiz: 'Quiz oyunları', tesadufi: 'Təsadüfi' };
    let items = [];

    function render(group) {
        const list = group === 'all' ? items : items.filter(g => g.group === group);
        if (!list.length) {
            const p = document.createElement('p');
            p.className = 'text-sm text-slate-500 text-center py-8 sm:col-span-2 lg:col-span-3';
            p.textContent = 'Bu kateqoriyada oyun yoxdur.';
            grid.replaceChildren(p);
            return;
        }
        grid.replaceChildren(...list.map(g => window.gameCard(g, true)));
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
